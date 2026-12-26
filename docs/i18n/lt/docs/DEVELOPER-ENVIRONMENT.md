# Developer environment notes (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Šiame puslapyje paaiškinama, kaip projekte lokaliai veikia `.env` ir kaip tvarkyti aplinkos failus bei paslaptis kuriant „OmniRoute“.

## Patikrinimo sąranka

Vykdykite šias komandas kasoje su savo priklausomybės medžiu.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Sąrankos scenarijus paruošia `root-dev` profilį, patikrina įdiegtas priklausomybes, sinchronizuoja `.env` iš `.env.example` ir įdiegia Husky. Ištraukę šablono pakeitimus, dar kartą paleiskite `npm run env:sync`. Išsaugomos esamos vertybės.

CI įdiegia su `npm ci --ignore-scripts` ir naudoja [peržiūrėtą politiką](../config/quality/npm-install-scripts.json) darbams, kuriems reikia Bun arba OpenCode. Jis vykdo savąsias vykdymo laiko patikras ir sinchronizuoja `.env` tiek naujiems diegimams, tiek atkurtoms priklausomybės talpykloms. Norėdami pamatyti, kurį kabliuką pasirenka profilis, paleiskite `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Pagrindiniai punktai:

- Saugyklos `.gitignore` jau nepaiso `.env*` failų (žr. `.gitignore` įrašą). Nepašalinkite ir nekeiskite šios taisyklės, nebent sąmoningai ketinate sukurti konkretų pavyzdinį failą ir neturite dokumentais pagrįsto proceso.
- Jei tikra paslaptis netyčia įtraukta į atpirkimo sandorį, nedelsdami rotate/revoke kredencialą ir pašalinkite jį iš saugyklos istorijos (pavyzdžiui, naudodami `git filter-repo` arba lygiavertę taisymo darbo eigą). Jei reikia pagalbos, susisiekite su security/contact savininku.
- CI ir gamybai naudokite CI paslaptis arba paslapčių tvarkyklę (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault ir kt.), o ne saugokite paslaptis failams.

## Rekomenduojama lokalaus darbo eiga

- Laikykite `.env` tik savo lokalioje darbo aplinkoje. Naudokite `.env.example` (jis jau sekamas versijų valdymo sistemoje), kad dokumentuotumėte privalomus kintamuosius ir tinkamas pavyzdines reikšmes.
- Lokaliai vykdydami testus, kuriems reikalingos į paslaptis panašios reikšmės, vietoje tikrų prisijungimo duomenų naudokite sintetines pakaitines reikšmes arba vykdymo metu sugeneruotus trumpalaikius raktus.
- Testuose, kuriuose naudojamos pakaitinės reikšmės, pridėkite trumpą komentarą, kad peržiūrintys asmenys suprastų, jog testiniai duomenys yra sintetiniai.

## Pastabos apie skaitytuvus

- Kai kuriuose sukompiliuotuose arba dvejetainiuose ištekliuose (pvz., įterptuose „base64“ formato WASM duomenų blokuose) gali būti ASCII poilučių, kurios atrodo kaip prisijungimo duomenys ir gali suaktyvinti tekstinius paslapčių skaitytuvus. Jei šie ištekliai yra teisėti, įtraukite juos į skaitytuvo leidžiamųjų sąrašą arba neįtraukite atitinkamų katalogų į nuskaitymą skaitytuvo konfigūracijoje.

## Jei aptikote nutekėjimą

1. Nedelsdami pakeiskite arba atšaukite raktą.
2. Pašalinkite paslaptį iš istorijos ir, jei reikia, priverstinai nusiųskite išvalytą šaką.
3. Informuokite prižiūrėtojus ir vadovaukitės savo organizacijos reagavimo į incidentus kontroliniu sąrašu.

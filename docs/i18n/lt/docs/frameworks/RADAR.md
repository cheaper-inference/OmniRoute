# Radar Free-Model Catalog (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Pagrindinis šaltinis:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Talpinamos paslaugos įrodymų riba:** čia aprašytos serverio pusės taisyklės buvo patikrintos
> 2026-09-01 pagal sąmoningai privatų Radar serverį, esantį tikslioje revizijoje
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Šis įgyvendinimas nėra platinamas
> šiame OSS repozitoriume; talpinamos paslaugos prieinamumas lieka atskira operacinė būsena.

Radar yra **pasirenkamas priedas**, kuris ant leidimo bazinio katalogo (`FREE_MODEL_BUDGETS` faile
`open-sse/config/freeModelCatalog.data.ts`) uždeda pasirašytą, nuolat atnaujinamą nemokamų modelių
katalogą. Jis reikalingas todėl, kad nemokamos pakopos aplinka keičiasi greičiau nei išleidžiamos
naujos versijos — teikėjai tarp leidimų gali pridėti, sumažinti arba nutraukti nemokamas kvotas,
o bazinį katalogą galima atnaujinti tik išleidus naują versiją.

Leidimo katalogas pasiekiamas be „GitHub“ žvaigždutės. Radar atnaujina limitus ir būseną skaitymo
metu bei gali pridėti naujai atrastus modelius tarp leidimų. Operatoriai gali vietoje paslėpti ir
atkurti modelius. Žr. [Skaitymo metu taikomos perdangos suliejimo taisyklės](#read-time-overlay-merge-rules).

---

## Pristatymo būsena

| Sritis                 | Kliento elgsena                                                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pasirašytas katalogas  | `RADAR_ENABLED` įgalina Radar. Pasirinkus šią parinktį, serverio pusėje pradedami atsisiuntimai su Ed25519 patikra, vietiniu kaupimu ir modelio perrašymais skaitymo metu.  |
| Rekomendacijų nuorodos | Atskirai pasirašytas sklaidos kanalas teikia nekintamas nuorodas ir kampanijas pagal atskirą atnaujinimo tvarkaraštį.                                                       |
| Akcijos                | Pasirašytas sklaidos kanalas teikia akcijų puslapį. Kortelėse rodomos sumos, sąlygos, datos ir patikros būsena.                                                             |
| Informacija            | Atskirai pasirašytas sklaidos kanalas teikia reitingus, katalogo naujumą ir katalogo pokyčius. Radar puslapyje pateikiama nuoroda į „Intel“, kai pasiekiama podėlio kopija. |
| CLI                    | Komandos `omniroute radar status` ir `omniroute radar sync` naudoja vietinę API.                                                                                            |

---

## Viešų pranešimų skaitytuvas

Bendrasis pranešimų skaitytuvas yra atskiras nuo „Radar“ funkcijos vėliavėlės. Pagrindinio skydelio pradinis puslapis ir pakeitimų žurnalo peržiūros programa gauna viešą saugyklos `news.json` per paprastą
`GET` į `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Jie nesiunčia jokio „Radar“ nustatymo, raginimo, teikėjo konfigūracijos, naudojimo įrašo ar vietinio atmetimo būsenos.

`news.json` naudoja uždarą v2 schemą, įgyvendintą naudojant `parseNewsPayload()`:

- `schemaVersion: 2` ir apribotą `items[]` kolekciją;
- stabilius, unikalius pranešimų `id` reikšmių identifikatorius;
- aiškiai nurodytus `active` ir ISO formato `publishedAt` laukus;
- privalomą tekstą anglų kalba su pasirenkamu lokalizuotu tekstu;
- pasirenkamas nuorodas į HTTPS išteklius, kurioms nereikia kredencialų, ir piktogramą iš leidžiamų piktogramų sąrašo;
- naujausio aktyvaus pranešimo pasirinkimą pirmiausia, lokalės grįžtinį pasirinkimą į anglų kalbą ir vietinį atmetimą pagal kiekvieną ID.

Skaitytuvas laikinai priima ankstesnę vieno objekto `{ active, title, message, ... }` formą, kad senesnės šakos galėtų būti perkeltos nesugadinant pakeitimų žurnalo rodinio. Netinkami sklaidos kanalai neveikia. „Radar“ paleidimo įrašas pateikiamas su `active: false`; jo pakeitimas į `true` yra atskiras po sujungimo ir po diegimo atliekamas leidimo veiksmas, kuris nekeičia `RADAR_ENABLED` arba nepriklausomo pasirinkimo gauti sklaidos kanalo naujinius.

### Svarba ir galiojimo pabaiga (v3, pasirenkama)

Įjungus `ANNOUNCEMENT_SEVERITY_ENABLED` funkcijos vėliavėlę (pagal numatytuosius nustatymus išjungta), skaitytuvas taip pat supranta v3 to paties kanalo atvaizdavimą, skelbiamą adresu
`public/announcements/v3.json`
(`NEWS_V3_JSON_URL` faile `src/shared/utils/releaseNotes.ts`). Kai vėliavėlė išjungta, skydelis skaito tik `news.json`, tiksliai kaip aprašyta pirmiau, ir niekada neprašo v3 failo.

`parseSeverityNewsPayload()` patikrina uždarą v3 schemą:

- `schemaVersion: 3`, tie patys elemento laukai kaip v2, taip pat privalomas `severity`, kurio reikšmė yra `info`, `warning` arba `critical`, ir pasirenkamas `expiresAt` (ISO datos ir laiko formatas, vėlesnis už `publishedAt`);
- `critical` įrašas privalo turėti `expiresAt`; blokuojančio modalinio lango nėra, kritinis įrašas yra paryškinta, atmetama juosta;
- tie patys apribojimai kaip v2: unikalūs ID, HTTPS nuorodos, kurioms nereikia kredencialų, piktograma iš leidžiamų piktogramų sąrašo, privalomas tekstas anglų kalba.

Skaitymo taisyklės (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3 užklausa yra kredencialų nenaudojantis `GET` su baitų limitu (64 KiB) ir laiko limitu (5 s);
- galiojantis v3 sklaidos kanalas yra autoritetingas, įskaitant ir tuščią sklaidos kanalą, todėl v3 paskelbtas atšaukimas negrąžina v2 įrašo; nepasiekiamas, per didelis arba netinkamas v3 failas grąžina į `news.json`;
- v2 ir ankstesnė vieno objekto forma išlaiko savo veikimą ir laikomos `info`;
- įrašas matomas, kai `publishedAt <= now < expiresAt`; skydelis iš naujo įvertina būseną kitu paskelbimo arba galiojimo pabaigos momentu (`nextNewsTransitionMs()`), todėl riboto laiko pranešimas atidarytame puslapyje dingsta be perkrovimo ar naujos užklausos;
- Pradinis puslapis rodo vieną pranešimą, surikiuotą pagal svarbą, o tada pagal datą, praleidžiant atmestus ID (atmetimas išlieka susietas su ID); pakeitimų žurnalo naujienų kortelėje išlaikoma chronologinė tvarka ir nurodoma kiekvieno įrašo svarba.

V3 failas turi išlaikyti tuos pačius ID ir aktyvinimo būseną kaip `news.json` („Radar“ įrašai lieka `active: false`); tai užfiksuota faile `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Vėliavėlė: `RADAR_ENABLED` (ekranai įjungti pagal numatytuosius nustatymus; sinchronizavimas įjungiamas pasirinktinai)

Funkcijų vėliavėlė `RADAR_ENABLED` pagal numatytuosius nustatymus rodo Radaro ekranus
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategorija `policies`,
`defaultValue: "true"`). Sklaidos kanalo atsisiuntimams reikalingas atskiras sutikimas.

**Kai vėliavėlė aiškiai išjungta:**

- Radaro API skaitymo ir rašymo užklausos grąžina `404` prieš autentifikavimą, įskaitant
  vietinės modelio būsenos galinius taškus.
- Radaro katalogo, derinių, pasiūlymų ir „Intel“ puslapiai pateikia `notFound()`.
  Vadovaujamojo sąrankos proceso metu rodomas pranešimas apie išjungtą vėliavėlę, kai bandoma
  įkelti teikėją.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) grąžina nepakeistą bazinį rinkinį —
  toks pats įrašų skaičius, tos pačios reikšmės, kiekvienas įrašas pažymėtas
  `origin: "baseline"` — ir niekada neskaito sklaidos kanalo podėlio.
- Kiekvienas sinchronizavimo modulis grąžina `{ status: "disabled" }` prieš susisiekdamas su
  sklaidos kanalo paslauga.

---

## Duomenų sinchronizavimas yra ATSKIRAI pasirenkamas — privatumo pažadas

Sinchronizavimo pasirinkimas saugomas `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migracijoje `136_radar_cache_settings.sql`). `syncRadar()` prieš susisiekdama su informacijos kanalo paslauga patikrina vėliavėlę ir sutikimą:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Prieš pasirenkant sinchronizavimą planuoklė lieka neaktyvi, katalogas pateikia leidimo bazinį rinkinį, o informacijos kanalų skaitytuvai nesuteikia prieigos prie podėlyje saugomų duomenų ir metaduomenų.

Kai vėliavėlė ir pasirinkimas įjungti, sinchronizavimas serverio pusėje per HTTPS atsisiunčia paskelbtus „Radar“ informacijos kanalus. Katalogo užklausoje naudojama `x-omniroute-radar-schema: 2`. Savarankiškai talpinantys naudotojai gali skelbti atskirai pasirašytą v1 artefaktą klientams, kurie nepateikia schemos antraštės.

Informacijos kanalų paslauga mato šaltinio IP adresą. Jei suteikiate teisę naudoti [„Star“ atrakinimą](#star-unlock), „OmniRoute“ siunčia „GitHub“ prieigos raktą į „Radar“ tik žvaigždutei patikrinti. Su kiekvienu katalogo, reklamų, pasiūlymų ar „Intel“ sinchronizavimu ji siunčia išsaugotą leidimą, kuriame yra jūsų „GitHub“ naudotojo ID ir prisijungimo vardas. Būsenos ir rekomendacijų užklausose leidimas nesiunčiamas.

„Radar“ sinchronizavimas niekada nesiunčia raginimų, atsakymų, pokalbių, teikėjų kredencialų, modelio srauto duomenų, veikimo laiko, delsos ar vietinės teikėjo konfigūracijos. „OmniRoute“ prieš podėlyje išsaugodama duomenis patikrina kiekvieną informacijos kanalo atsakymą. Žr. [Saugos modelis](#security-model).

Planuoklė maždaug kartą per dieną patikrina katalogą, senuosius pasiūlymus ir „Intel“. Šių informacijos kanalų atveju sutampanti versija gali atnaujinti `fetchedAt` nepakeisdama podėlyje saugomų duomenų. Rekomendacijoms ir reklamoms taikomi šešių valandų aktualumo laikotarpiai. Rekomendacijos taip pat gali būti atnaujinamos jas nuskaitant. Išjungus sinchronizavimą išvalomos pasirašytų informacijos kanalų podėlio talpyklos, žvaigždės leidimas ir „GitHub“ prieigos raktas. Vietiniai modelių perrašymai išsaugomi.

---

## Prieš pasirenkant rodomos prieigos ir saugos taisyklės

Neaktyvioje valdymo skydelyje prieš pasirenkant mygtuką rodomos sinchronizavimo prieigos ir privatumo taisyklės. Žr. [Žvaigždutės atrakinimas](#star-unlock), kur pateiktos sklaidos kanalo serverio prieigos taisyklės.  
Akcijos, kurioms nustatyta pabaigos data, baigiasi sklaidos kanale nurodytu laiku.

## Aktyvinimas nuo pradžios iki pabaigos ir nuoseklus sąrankos vedlys

1. Atidarykite `/dashboard/radar` ir pasirinkite **Nuolat atnaujinti katalogą** arba priimkite
   tiesioginius atnaujinimus puslapyje `/dashboard/free-tiers`. Abu veiksmai išsaugo sutikimą naudodami
   `POST /api/radar/settings` ir `{ optIn: true }`.
2. Leiskite puslapiui sinchronizuoti katalogą arba pasirinkite **Sinchronizuoti dabar**, tada patvirtinkite
   rodomą versiją ir gavimo laiką. Autentifikuota `GET /api/radar/status` užklausa rodo pasirinkimą gauti atnaujinimus
   ir kiekvieno informacijos santraukos šaltinio podėlio būseną. `POST /api/radar/sync-all` gali atnaujinti visus informacijos santraukos šaltinius.
3. Atidarykite `/dashboard/radar/setup?provider=<provider>` ir vadovaukitės teikėjo
   sąrankos vadovu. Išsaugokite ryšį teikėjų skydelyje, grįžkite į „Radar“ ir pasirinkite
   **Tikrinti ryšį**.
4. Atidarykite `/dashboard/radar/combos`, kai aktyvūs suderinami teikėjų ryšiai.
   Peržiūrėkite siūlomą šeimą ir sukurkite derinį.
5. Iš naujo įkelkite „Radar“ ir sąrankos puslapį, kad patvirtintumėte, jog pasirinkimas gauti atnaujinimus,
   podėlyje saugomas katalogas ir teikėjo ryšys išliko.

## Privati administravimo skydelio nuoroda

`RADAR_ADMIN_URL` pasirinktinai prideda **Radar administravimas ↗** iškart po naudotojui matomo
„Radar“ elemento šoninės juostos išlaidų skiltyje. Ji sąmoningai neturi numatytosios reikšmės: kai kintamasis
nenustatytas arba yra negaliojantis, statinėje šoninėje juostoje, komandų paletėje ir šoninės juostos
tinkinimo ekrane nėra nei administravimo elemento, nei privačiojo URL.

Reikšmė nustatoma serverio pusėje ir perduodama per valdymo autentifikaciją naudojančios
`GET /api/settings` atsaką tik autentifikuotai skydelio sesijai arba patikimam
grįžtamojo ryšio sąsajos savininkui vietinio paleidimo be prisijungimo metu. CLI, vidinių paslaugų ir
„manage“ aprėpties API rakto autentifikacija šios reikšmės negauna. Naršyklė prieš sukurdama išorinę nuorodą
atsaką patikrina dar kartą; nuoroda atidaroma su `noopener noreferrer`.

Naudokite HTTPS tunelio arba tailnet URL, kuriam nereikia kredencialų. Paprastas HTTP priimamas tik vietiniam
SSH persiuntimui, pavyzdžiui, `http://127.0.0.1:9351`; kitos schemos, įterpti kredencialai, netaisyklingi URL ir
nuotolinės HTTP paskirties vietos atmetami saugiai, todėl navigacija lieka neaktyvi.

---

## Saugos modelis

### Ed25519 parašas virš tikslių baitų

Srauto naudingoji apkrova pasirašyta naudojant Ed25519. `verifyFeedBytes()`
(`src/lib/radar/verify.ts`) tikrina parašą pagal **tiksliai gautus atsako baitus**,
gautus per tinklą — prieš tikrinimą naudingoji apkrova niekada neserializuojama iš naujo, todėl
pakartotinis kodavimas baitas po baito negali nepastebimai padaryti parašo tikrinimo negaliojančio
arba jo apeiti. Tikrinimo klaida (`invalid_signature`) nutraukia sinchronizavimą prieš
naudingoji apkrova apskritai išanalizuojama ar išsaugoma talpykloje.

### Pririštas viešasis raktas + rotacija

Tikrinimui naudojami viešieji raktai yra pririšti faile `src/lib/radar/pinnedKeys.ts`
(`PINNED_FEED_PUBLIC_KEYS`). Šiandien pasirašantis raktas pateikiamas pirmas, o neprisijungus
naudojamas atsarginis raktas jau yra pririštas po jo, todėl rotacijai nereikia laukti kliento
leidimo. Srautas patikrinamas, kai jo parašą priima bet kuris pririštas raktas. Rotacijos metu
naujasis pasirašantis raktas perkeliamas į pradžią, o senasis paliekamas, kol visi talpykloje esantys
srautai pakartotinai pasirašomi. `RADAR_FEED_PUBKEY` pakeičia visą masyvą, todėl forkas nepaveldi
atsarginio rakto.

### Forkams pritaikyti aplinkos kintamųjų perrašymai

Du aplinkos kintamieji leidžia forkų kūrėjams ir savarankiškai prieglobą naudojantiems operatoriams
nurodyti klientui savo srautą vietoj numatytosios „OmniRoute“ paslaugos — žr.
[Kaip savarankiškai priglobti srautą](#how-to-self-host-a-feed) toliau:

| Kintamasis          | Paskirtis                                                                                                   |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Pakeičia srauto bazinį URL (numatytasis `https://radar.omniroute.online`).                                  |
| `RADAR_FEED_PUBKEY` | Pakeičia pririštą viešąjį raktą (base64-DER SPKI arba PEM), pakeisdamas įtaisytąjį masyvą šiuo vienu raktu. |

### Versijos apatinė riba

`syncRadar()` atmeta atsisiųstą srautą, kurio `version` nėra griežtai naujesnė už
šiuo metu talpykloje esančią versiją (`compareVersions()`, taškinis
`YYYY.MM.DD.n` palyginimas) — `{ status: "stale" }`. Taip neleidžiama pažeistam arba netinkamai
sukonfigūruotam srauto galiniam taškui grąžinti klientą į senesnę, kitaip pasirašytą naudingąją
apkrovą.

### Dvi datos ir kodėl saugomos abi

Talpykloje esantis srautas turi dvi skirtingas datas, o jų supainiojimas yra pagrindinė priežastis,
kodėl saugomos abi:

| Laukas        | Gaunamas iš               | Į ką atsako                                           |
| ------------- | ------------------------- | ----------------------------------------------------- |
| `generatedAt` | pasirašyto srauto turinio | kiek seni yra **duomenys**                            |
| `fetchedAt`   | šio diegimo laikrodžio    | kada šis diegimas paskutinį kartą patvirtino talpyklą |

Prieš kelias minutes gautame sraute gali būti kelių savaičių senumo rodikliai, todėl vien
`fetchedAt` negali operatoriui parodyti, ar perdanga yra naujesnė už bazinę liniją, ant kurios ji
pateikiama. Abi reikšmės išsaugomos `radar_feed_cache`, grąžinamos per
`getRadarCatalog().meta` ir atskirai pateikiamos `GET /api/radar/status`. Eilutė, išsaugota prieš
atsirandant `generated_at` stulpeliui (migracija 163), grąžinama kaip `null` — nežinoma reikšmė
lieka nežinoma, užuot pasiskolinusi gavimo laiką. `radar_referrals_cache` savo
`generated_at` išsaugojo nuo migracijos 142.

Aukščiau nurodyta versijos apatinė riba lygina `version`, o ne kurią nors datą.

Valdymo skydelyje rodoma `Last fetched`. Pasiūlymų ir „Intel“ talpyklose saugomas tik
`fetchedAt`, todėl jų įrašuose, pateikiamuose per `GET /api/radar/status`, `generatedAt`
nenurodomas.

### Schemos tikrinimas

Atsisiųsti baitai analizuojami ir tikrinami pagal `RadarFeedSchema`
(`src/lib/radar/feedSchema.ts`, „Zod“ schema) **po** parašo patikrinimo. Schemos neatitikties atveju
grąžinama `{ status: "invalid_schema" }`, o talpykla nepakeičiama. Talpykloje esanti naudingoji
apkrova papildomai patikrinama iš naujo kiekvieno skaitymo metu
(`getRadarCatalog()`) — sugadinta arba rankiniu būdu pakeista talpyklos eilutė grąžinama į bazinę
liniją, o ne pateikiama.

### Atsako dydžio riba (10 MB)

`syncRadar()` srauto atsako turiniui taiko **10 MB griežtą ribą** — pasirašytas
srautas yra KB masto JSON dokumentas, todėl bet kas, viršijantis šią ribą, reiškia netinkamai
sukonfigūruotą arba kenkėjišką `RADAR_FEED_URL` (arba šiukšles teikiantį ankstesnį serverį), o ne
teisėtą katalogą. Tikrinimas atliekamas dviem lygmenimis:

1. Pirminio `Content-Length` patikrinimo metu turinio skaitymas visiškai praleidžiamas, kai
   antraštėje jau nurodyta didesnė už ribą reikšmė.
2. Skaitant turinį tikrinama einamoji bendra suma, todėl riba taikoma net tada, kai
   `Content-Length` nėra arba nurodo mažesnį nei tikrasis dydį — vien antrašte niekada
   nepasitikima. Sukauptų dalių sujungimas išsaugo tikslius baitus, kurių vėliau reikia Ed25519
   parašui patikrinti.

Viršijus ribą grąžinama `{ status: "too_large" }`, o talpykla nepakeičiama,
laikantis tokio pat negriaunančio modelio kaip ir visų kitų sinchronizavimo klaidų atveju
(`invalid_signature`, `invalid_schema`, `stale`).

## Lygiai: `community` ir `live`

Katalogo schema priima `community` ir `live`. Senesni sklaidos kanalai vis dar gali teikti
`community` momentinę kopiją. Kai žvaigždutės reikalavimas yra aktyvus, užklausai į tiesioginį
sklaidos kanalą reikia galiojančio leidimo. Jei paslauga atmeta užklausą dėl galiojančio leidimo
trūkumo, sinchronizavimas gali grąžinti `star_required` ir išlaikyti esamą podėlį.

### Kaip OmniRoute nuskaito teikiamą lygį

`syncRadar()` iš `x-omniroute-feed-tier`
atsakymo antraštės priima `community` arba `live`. Jei antraštės nėra arba ji netinkama, naudojamas pasirašyto turinio
`tier` laukas. OmniRoute podėliuoja nustatytą reikšmę ir rodo ją valdymo skydelyje.

## Žvaigždutės atrakinimas

Sklaidos kanalo `GET /health` ataskaitoje pateikiamas `starGate` su `mode` (`off` arba `enforce`) ir
`enforceAfter` (laiko žyma arba `null`). Šiuo metu vartai yra `off`. Prieiga
pasikeičia tik tada, kai sklaidos kanalo serveris nustato `mode` į `enforce` ir
pasiekiama bet kuri `enforceAfter` laiko žyma. Kai `enforceAfter` nustatyta į
`null`, reikalavimas pradedamas taikyti iš karto.

Pradėjus taikyti reikalavimą, tiesioginiams katalogo atnaujinimams, akcijoms, pasiūlymams ir „Intel“
reikalinga žvaigždutė [„OmniRoute“ GitHub saugykloje](https://github.com/cheaper-inference/OmniRoute).
Viešieji puslapiai, katalogo bendrosios reikšmės ir metodika, rekomendacijos bei
sklaidos kanalo būklė pasiekiami be žvaigždutės. Leidinių katalogas taip pat
lieka pasiekiamas. Maršrutizavimas, `/v1/models` ir `auto` naudoja leidinių katalogą.

### Įgaliojimas ir patikra

1. Kai pasirodo atrakinimo kortelė, „Radar“ arba „Free Tiers“ valdymo skydelyje pasirinkite **Atrakinti naudojant GitHub**. Terminale paleiskite `omniroute radar star`.
2. Įveskite rodomą kodą adresu [github.com/login/device](https://github.com/login/device)
   ir įgaliokite įrenginį. „GitHub“ įrenginio srautui nereikia jokių OAuth apimčių.
3. „OmniRoute“ siunčia prieigos raktą į „Radar“ sklaidos kanalo serverį. „Radar“
   patikrina, ar esate pažymėję saugyklą žvaigždute, ir grąžina pasirašytą leidimą. Valdymo skydelis
   pakartoja sinchronizavimą, kai patikra sėkminga ir sinchronizavimas įjungtas. Jei
   „Radar“ neranda žvaigždutės, pažymėkite saugyklą žvaigždute ir pasirinkite **Tikrinti dar kartą**
   arba naudokite `--recheck`, kad pakartotinai panaudotumėte išsaugotą prieigos raktą.

„OmniRoute“ iškviečia `POST https://github.com/login/device/code`, kad paprašytų kodo, ir
`POST https://github.com/login/oauth/access_token`, kad gautų prieigos raktą. „Radar“
savo sklaidos kanalo serveryje atlieka saugyklos pažymėjimo žvaigždute patikrą. Sinchronizavimo metu
„OmniRoute“ bando atnaujinti leidimą, kai artėja jo galiojimo pabaiga arba kai sklaidos kanalas praneša, kad jis nebegalioja.

### Saugojimas ir pašalinimas

„OmniRoute“ saugo leidimą, „GitHub“ prieigos raktą, prisijungimo vardą ir leidimo galiojimo pabaigą vietinėje
SQLite `radar_settings` lentelėje. Kai sukonfigūruotas
`STORAGE_ENCRYPTION_KEY`, ji ramybės būsenoje užšifruoja leidimą ir prieigos raktą.
Be šio rakto jie saugomi kaip paprastasis tekstas. Sklaidos kanalo serveris neišsaugo prieigos rakto ar leidimo.

Norėdami pašalinti įgaliojimą, paleiskite `omniroute radar star --forget` arba nusiųskite
autentifikuotą `DELETE /api/radar/star` į valdymo skydelį. Abu būdai išvalo išsaugotą
leidimą ir prieigos raktą, taip pat prisijungimo vardą ir leidimo galiojimo pabaigą. Išjungus „Radar“ sinchronizavimą
jie taip pat išvalomi.

### CLI parinktys

| Parinktis   | Veikimas                                                            |
| ----------- | ------------------------------------------------------------------- |
| `--status`  | Rodyti dabartinę atrakinimo būseną.                                 |
| `--forget`  | Išvalyti vietinį įgaliojimą.                                        |
| `--recheck` | Dar kartą patikrinti žvaigždutę naudojant išsaugotą prieigos raktą. |
| `--json`    | Įrašyti rezultatą kaip JSON. Įrenginio raginimą siųsti į stderr.    |

Per vieną iškvietimą naudokite vieną iš `--status`, `--forget` arba `--recheck`. `--json` galima
derinti su bet kuria iš jų.

### Vietinio valdymo skydelio maršrutai

Šiems maršrutams reikalingas autentifikavimas ir įjungta `RADAR_ENABLED` vėliavėlė.

| Metodas  | Maršrutas                 | Veikimas                                                  |
| -------- | ------------------------- | --------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Pradėti įrenginio įgaliojimą ir grąžinti naudotojo kodą.  |
| `POST`   | `/api/radar/star/poll`    | Laukti įgaliojimo ir patikrinti žvaigždutę.               |
| `POST`   | `/api/radar/star/recheck` | Patikrinti žvaigždutę naudojant išsaugotą prieigos raktą. |
| `DELETE` | `/api/radar/star`         | Išvalyti išsaugotą įgaliojimą.                            |

---

## Taisyklės, taikomos sujungiant perdangą skaitymo metu

`applyFeed()` (`src/lib/radar/applyFeed.ts`) sujungia podėlyje esančius sklaidos duomenis **virš**
statinio bazinio rinkinio **skaitymo metu**, funkcijos `getRadarCatalog()` viduje. Bazinis masyvas
(`FREE_MODEL_BUDGETS`) niekada nekeičiamas — kiekvieno iškvietimo metu apskaičiuojamas naujas
`MergedEntry[]`.

Keturios taisyklės prioriteto tvarka:

1. **Sklaidos duomenys niekada neperrašo vietinio perrašo.** Kiekvienam laukui: jei operatorius pritaikė pasirinktinę lauko reikšmę įrašui (`localOverrides` žemėlapis, kurio raktas yra `provider:modelId`), konkretaus lauko sklaidos reikšmė praleidžiama — pirmenybė teikiama operatoriaus reikšmei.
2. **`enabled: false` išjungia įrašą ir nurodo kilmę.** Sklaidos įrašas, kuris išjungia įrašą, sujungtame rezultate nustato `enabled: false` ir `disabledBy: "radar"`, kad UI galėtų paaiškinti, _kodėl_ įrašas iš pasiekiamo tapo išjungtu.
3. **Naudotojo pridėtas įrašas, kurio nėra sklaidoje, išlieka nepakeistas.** Įrašai, egzistuojantys tik baziniame rinkinyje (arba pridėti vietoje) ir neturintys atitinkamo sklaidos įrašo, perduodami nepakeisti.
4. **Įrašas, kuriam pritaikytas ištrynimo žymuo, niekada neatkuriamas.** Jei operatorius aiškiai ištrynė įrašą (`tombstones` rinkinys), vėlesnėje versijoje sklaidai vėl pridėjus tą `provider:modelId`, jis negrąžinamas.

Redaguojami laukai ir ištrynimo žymenys išsaugomi
`radar_local_model_state` (migracija `153_radar_local_model_state.sql`). Viešasis DB
adapteris (`src/lib/db/radar.ts`) paverčia šias eilutes į `localOverrides` žemėlapį ir
`tombstones` rinkinį, kuriuos naudoja `applyFeed()`; produkcinė `getRadarCatalog()` įkelia šią būseną
sėkmingai praėjus požymio, podėlio ir schemos patikroms. Operatorius gali redaguoti tik `displayName` ir
`enabled`. Teikėjo / modelio tapatybės, sklaidos kilmės, kvotos, galimybių, naudojimo sąlygų ir
sąrankos duomenų per šią sąsają įrašyti negalima.

Valdymo skydas pateikia keturis vietinius veiksmus:

- **Redaguoti** pakeičia vietinį rodomą pavadinimą ir įjungimo būseną.
- **Atkurti vietinius pakeitimus** išvalo abu redaguojamus laukus, nekeisdamas ištrynimo žymens.
- **Slėpti** sukuria ištrynimo žymenį, todėl vėlesni sklaidos atnaujinimai nebegali atkurti eilutės.
- **Atkurti** pašalina ištrynimo žymenį; bet koks atskirai išsaugotas perrašas lieka taikomas.

Sklaidos `enabled: false` išlieka saugumo išimtimi: jis turi pirmenybę prieš pasenusį vietinį
`enabled: true`, išlaiko sujungtą įrašą išjungtą ir įrašo `disabledBy: "radar"`.

Katalogo publikacijose naudojama `schemaVersion: 2`. `contextWindow` ir kiekvienas iš `tools`, `vision` bei
`thinking` nepriklausomai gali būti `number | null` / `boolean | null`: `null` reiškia nežinoma, o
`false` reiškia, kad D16 patvirtintas oficialus teikėjo šaltinis aiškiai nurodo, jog galimybės nėra.
Vidiniai „OmniRoute“ registro / modelio specifikacijos požymiai niekada tiesiogiai neperkeliami į
sklaidos faktus. Klientas vis dar priima v1 momentines kopijas; kadangi senasis kūrimo įrankis naudojo
`false` kaip nebuvimo vietos žymeklį, v1 `false` normalizuojamas į nežinomą reikšmę, o v1 `true` lieka
faktine reikšme. Nežinomos schemos versijos apdorojamos saugiai jų nepriimant, o paskutinis galiojantis
podėlis lieka pasiekiamas. Kiekvienas v2 modelis, kurio kontekstas / galimybė nėra `null`, privalo turėti
kredencialų nereikalaujantį HTTPS `metadataEvidenceUrls[]`; priešingu atveju schemos patikra nepraeina,
o podėlis nepakeičiamas. Katalogo lentelėje visos trys būsenos pateikiamos kaip `✓`, `✕` ir `?`.

### Valdomi deriniai ir MCP prieiga

Patvirtintos `familyId` reikšmės išlieka po perdangos taikymo skaitymo metu ir valdo grynąjį
`buildRadarComboSuggestions()` modulį (`src/lib/radar/comboSuggestions.ts`). Šeima siūloma
tik tada, kai bent du skirtingi teikėjai turi aktyvius ryšius ir pateikia tikslų kuruojamą modelio
ID. Išjungti modeliai, neaktyvūs teikėjai, trūkstami modelių ID, vienanarės šeimos ir dviprasmiškos
pseudonimų / prefiksų atitikties saugiai atmetamos. Pasiūlymuose naudojama esama `priority` strategija,
pirmiausia rikiuojant pagal didžiausią pasikartojantį mėnesio biudžetą; UI juos kuria tik per
`POST /api/combos`.

Valdomo UI adresas yra `/dashboard/radar/combos`. Jis skaito tik vietinius
`GET /api/radar/catalog` ir `GET /api/combos/builder/options` galinius taškus. Jis niekada neinicijuoja
Radar sinchronizavimo, neskaito teikėjų kredencialų ir tiesiogiai neįrašo į derinių duomenų bazę.

MCP klientai gali perskaityti tą pačią vietinę projekciją naudodami `omniroute_radar_catalog` (`read:radar`). Pasirinktiniai `provider`, `familyId` ir `enabledOnly` filtrai įvertinami po vieno vietinio
`GET /api/radar/catalog` skaitymo. Jo uždarame išvesties rinkinyje pateikiami katalogo metaduomenys,
teikėjas / modelis, rodomas pavadinimas, `familyId`, kvota, galimybės, įjungimo būsena, kilmė ir
`disabledBy`; sąrankos URL, veiksmai, ryšiai, el. pašto adresai, raktai ir nukreipimo duomenys niekada
negrąžinami. Šis įrankis skirtas tik skaityti ir niekada nekviečia `/api/radar/sync`.
Kai podėlyje esanti sklaida yra senesnė už įdiegtą katalogą, `meta.olderThanRelease` yra `true`, o
įrankis grąžina modelius iš įdiegto katalogo, pritaikęs vietinius perrašus ir ištrynimo žymenis.

### Kilmės žymekliai

Kiekvienas sujungtas įrašas turi `origin` lauką, kurį UI pateikia kaip ženklelį:

- `"baseline"` — nepakeistas iš statinio leidimo katalogo.
- `"radar"` — vienas ar daugiau laukų atnaujinti sklaidos duomenimis.
- `"local"` — operatorius turi bent vieną vietinį šio įrašo perrašą (vietiniai
  perrašai visada turi pirmenybę prieš sklaidą pagal 1 taisyklę, nepaisant to, ką nurodo sklaida).

---

## Vietinės sąsajos — niekada nėra sklaidos tarpinis serveris

Toliau pateiktos vietinių Radar maršrutų šeimos palaiko naudotojo sąsają, esančią `src/app/api/radar/`:

| Maršrutas                             | Metodas | Paskirtis                                                                                                                                          |
| ------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET     | Grąžina sujungtą katalogą (`getRadarCatalog()`) iš vietinės podėlio.                                                                               |
| `/api/radar/sync`                     | POST    | Serverio pusėje paleidžia `syncRadar()`; grąžina gautą būseną.                                                                                     |
| `/api/radar/settings`                 | GET     | Grąžina `{ optIn }`.                                                                                                                               |
| `/api/radar/settings`                 | POST    | Nustato įtraukimo pasirinkimą iš `{ optIn: boolean }`.                                                                                             |
| `/api/radar/referrals`                | GET     | Grąžina `{ fixed, campaigns, tier }` iš vietinio podėlio — žr. toliau pateiktą skiltį [Rekomendavimo nuorodos](#referral-links-free-credits).      |
| `/api/radar/promotions`               | GET     | Grąžina `{ promotions, meta }` iš vietinio reklamų podėlio.                                                                                        |
| `/api/radar/promotions/sync`          | POST    | Serverio pusėje paleidžia `syncRadarPromotions()`, kai naudotojas yra įsitraukęs.                                                                  |
| `/api/radar/promotions/{id}/feedback` | POST    | Pateikia anoniminį `works` arba `ended` balsą, kai naudotojas yra įsitraukęs į Radar sinchronizavimą.                                              |
| `/api/radar/offers`                   | GET     | Grąžina aktyvius įrašus iš pasenusio pasiūlymų podėlio.                                                                                            |
| `/api/radar/offers/sync`              | POST    | Serverio pusėje paleidžia `syncRadarOffers()`, kai naudotojas yra įsitraukęs.                                                                      |
| `/api/radar/intel`                    | GET     | Grąžina patikrintą vietinę Intel informaciją ir jos podėlio metaduomenis.                                                                          |
| `/api/radar/intel/sync`               | POST    | Serverio pusėje paleidžia `syncRadarIntel()`, kai naudotojas yra įsitraukęs.                                                                       |
| `/api/radar/status`                   | GET     | Grąžina tik skaitomą vietinių katalogo, rekomendavimų, pasiūlymų ir Intel nustatymų bei podėlio būseną be paslapčių.                               |
| `/api/radar/sync-all`                 | POST    | Serverio pusėje sinchronizuoja katalogą, rekomendavimus, pasenusius pasiūlymus, reklamas ir Intel informaciją. Grąžina kiekvienos sklaidos būseną. |
| `/api/radar/local-model-state`        | GET     | Išvardija išsaugotus pakeitimus ir panaikinimo žymes, skirtas redagavimo / atkūrimo valdikliams.                                                   |
| `/api/radar/local-model-state`        | PATCH   | Nustato arba išvalo patvirtintus `displayName`/`enabled` pakeitimo laukus.                                                                         |
| `/api/radar/local-model-state`        | PUT     | Sukuria arba pašalina panaikinimo žymę naudodama `{ provider, modelId, tombstoned }`.                                                              |
| `/api/radar/local-model-state`        | DELETE  | Išvalo redaguojamus pakeitimo laukus, išsaugodama bet kokią panaikinimo žymę.                                                                      |

Naršyklė kreipiasi į vietinį OmniRoute serverį. Sklaidos atsisiuntimai vykdomi serverio pusėje
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` ir
`intelSync.ts`.

Visi Radar galiniai taškai grąžina `404`, kai `RADAR_ENABLED` yra išjungtas (žr.
anksčiau pateiktą [vėliavą](#flag-radar_enabled-default-off)), o maršrutų klaidų atsakymai
perduodami per `buildErrorBody()`/`sanitizeErrorMessage()` pagal visame
repozitoriume taikomą klaidų sanitarizavimo taisyklę
(`docs/security/ERROR_SANITIZATION.md`).

### Autentifikavimas

Visiems Radar galiniams taškams reikalingas autentifikavimas per `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — skydelio sesijos slapukas arba valdymo sričiai priskirtas
API raktas; tai tas pats vartai, saugantys likusią `/api/settings/*` dalį. Vėliavos išjungimo
`404` patikra visada atliekama **prieš** autentifikavimo patikrą, todėl diegimas, kuriame
`RADAR_ENABLED` yra išjungtas, išlieka baitų požiūriu identiškas (nereikalaujama autentifikuotis
vien tam, kad sužinotumėte, jog sąsaja neegzistuoja); įjungus vėliavą, neautentifikuota užklausa
gauna `401` prieš atliekant bet kokį DB skaitymą ar rašymą.

`GET /api/free-tier/summary` pateikia skydelio naudojamą nemokamo lygio katalogą.
Dabartinis Radar perdangos sluoksnis prieinamas kiekvienam užklausos vykdytojui. Išleidimo
katalogas naudojamas kaip atsarginis variantas, kai dabartinė perdanga nepasiekiama.
Esami bendrieji kiekiai ir `perModel` atsižvelgia į `?excludeTosAvoid=1`. Egzemplioriaus
naudojimo duomenys ir likę žetonai prieinami tik autentifikuotiems naudotojams.

- `source` pateikia katalogo `kind` (`release` arba `radar`), `version`,
  `generatedAt` ir `servedAt` UTC laiko juostoje. Leidimo atveju `version` yra `null`, o
  `generatedAt` yra leidimo katalogo kuravimo data.
- `realTokens` suskaičiuoja tinkamus pasikartojančius žetonus, kiekvieną bendrą kvotą įskaičiuodamas vieną kartą,
  išskyrus ToS-`avoid` įrašus. `socialGatedTokens` pateikia atskirą bendrą žetonų, kuriems taikomi
  socialiniai apribojimai, skaičių. Abu rodikliai naudoja pateiktą katalogą ir taiko viešosios antraštės
  taisykles nepriklausomai nuo užklausos filtro.
- `rowSum` yra `row-sum-v1` metodas, `liveTokens`, `retiredTokens`,
  `totalTokens` ir `retiredShare`. Jis sudeda pasikartojančias kvotas po vieną eilutę, įskaitant
  tinkamus pasibaigusius pasiūlymus. `rowSumSource` nurodo informacijos santrauką arba leidimo skaičiavimą.
  Jei informacijos santraukos metodas nenurodytas arba nepalaikomas, naudojamas leidimo skaičiavimas. Klientai
  turėtų rodyti eilučių sumą šalia `realTokens` tik tada, kai `rowSumSource`
  sutampa su `source.kind`.
- `priceReference` yra `{ yearlyUsd, lifetimeUsd, checkedAt }`, kai pateiktame Radar
  informacijos sraute yra tinkama nuorodinė reikšmė. Kitu atveju ji yra `null`. `checkedAt` naudoja
  `YYYY-MM-DD`.
- Kiekvienoje `perModel` eilutėje pateikiamas `inRelease`, nurodantis, ar modelis įtrauktas į išsiųstą nemokamų modelių
  katalogą, ir `routable`, nurodantis, ar teikėjas įtrauktas į vietinį registrą.
- `activePromotions` pateikia `{ tokens, count, nextExpiry, asOf }` iš vietinės akcijų
  podėlio atmintinės. Jis yra `null`, kai Radar išjungtas arba podėlio atmintinė nepasiekiama.
  Tinkamumo taisyklės pateiktos skiltyje [Akcijos](#promotions).

### Kaip pateikti informaciją apie akciją

Naudokite [„Radar“ akcijos informacijos pateikimo formą „GitHub“](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
ir praneškite mums apie teikėjo pasiūlymą. Įrašykite teikėjo pavadinimą, pasiūlymo nuorodą jo svetainėje ir
tai, kas įeina į pasiūlymą. Jei teikėjas neturi pasiūlymo puslapio, pateikite jo pradžios puslapio nuorodą ir
išsamioje informacijoje paaiškinkite, kur pastebėjote pasiūlymą.

Jei žinote, pridėkite pabaigos datą, nurodykite, kur pastebėjote pasiūlymą, ir pateikite atskirą šaltinio nuorodą,
jei tokią turite. Pažymėkite abu patvirtinimus. Apdovanojimo žymimasis langelis yra neprivalomas.
Persiuntimo nuorodos ir persiuntimo programos sąlygų laukai taip pat yra neprivalomi ir vieši.

Prieš paskelbiant bet kokį pasiūlymą, kiekvieną informaciją patikrina žmogus.

### Akcijų klubo politika

1. Įrašas yra informacija, o ne įrodymas. Kiekvieną pasiūlymą patikriname prieš įtraukdami jį į sąrašą. Jei jį randame teikėjo svetainėje, jam suteikiama žyma „Patvirtinta“ ir nurodoma patikrinimo data. Jei ten jo rasti negalime, jis vis tiek gali būti įtrauktas į sąrašą, pažymėtas kaip nepatvirtintas.
2. Kas įtraukiama: prisiregistravimo kreditai, pasikartojantys kreditai, riboto laiko akcijos, modeliai, kurie ribotą laiką yra nemokami, teikėjo oficialios persiuntimo programos premijos ir pasiūlymai, dėl kurių susitarėme patys.
3. Kas niekada neįtraukiama: trečiųjų šalių kodai, bendrinami raktai, sutrumpintos nuorodos, nuorodos už teikėjo domeno ribų, kelių paskyrų naudojimo gudrybės, atsiskaitymo spragos, pasiūlymai „prijunkite savo piniginę“ ir bet kas, kam reikia trečiųjų šalių programinės įrangos. Tikri pasiūlymai. Be gudrybių.
4. Kai kurios nuorodos yra persiuntimo nuorodos. Dauguma jų yra mūsų. Jei pasiūlote pasiūlymą, kurį patvirtiname, ir kartu pateikiate savo persiuntimo nuorodą, 7 dienas rodome jūsų nuorodą prie to pasiūlymo, jei programos sąlygos leidžia viešai ją skelbti. Po to pasiūlymas grąžinamas prie mūsų nuorodos arba oficialaus puslapio. Prie kiekvieno persiuntimo mygtuko esanti persiuntimo nuoroda pažymėta žyma „Persiuntimo nuoroda“, o šalia jos pateikiama oficiali nuoroda. Į sąrašą įtraukiame tik tas persiuntimo programas, kurių sąlygos leidžia viešą skelbimą.
5. Akcijos nekeičia mūsų nemokamų žetonų skaičių. Kol akcija galioja, ji rodoma kaip pažymėtas priedas prie oficialaus skaičiaus ir pašalinama akcijai pasibaigus. Į šį priedą įskaičiuojamos tik tos akcijos, kurias teikėjas nurodo žetonais. Doleriais išreikšti kreditai lieka doleriais.
6. Botai tik randa pasiūlymus. Kiekvieną iš jų po vieną patvirtina žmogus. Botas pašalina pasiūlymą tik tada, kai jis baigiasi arba kai mūsų tikrintas puslapis du kartus iš eilės nepasiekiamas.
7. Pagal numatytuosius nustatymus nesaugome informaciją pateikusio asmens vardo, slapyvardžio ar teksto. Norite apdovanojimo? Pažymėkite langelį informacijos pateikimo formoje, pridėkite savo persiuntimo nuorodą arba atlikite abu veiksmus. Pirmasis asmuo, pateikęs pasiūlymą, kuris pasirodo esąs galiojantis, gauna apdovanojimą, kai pasiūlymas paskelbiamas. Jūsų pateikta persiuntimo nuoroda lieka prie pasiūlymo 7 dienas (žr. 4 punktą), o bet kokie programos mokami pinigai už per ją atliktus prisiregistravimus atitenka jums. Abu persiuntimo laukai yra vieši, kaip ir likusi problemos informacija.
8. Kiekvienas gali pažymėti pasiūlymą „Veikia“ arba „Pasibaigė“. Skaičiai rodomi kortelėje ir pradedami skaičiuoti iš naujo kiekvieną kartą, kai pasiūlymą patikriname dar kartą. Trys ar daugiau balsų „Pasibaigė“, viršijantys balsų „Veikia“ skaičių, perkelia pasiūlymą į mūsų tikrinimo eilės priekį ir prideda pastabą „Tikriname“. Balsai niekada nepašalina pasiūlymo. Nesaugome informacijos apie balsavusį asmenį. Balsas išsaugo tik pakeistą ID, o apsaugos nuo piktnaudžiavimo ribojimas 10 minučių laiko pakeistą jūsų IP adreso formą.

## Akcijos

Atidarykite **Akcijos** skiltį „Radar“, kad pamatytumėte pasiūlymus iš pasirašyto `GET /v1/promotions/latest`
srauto. Informacijos suvestinės puslapis yra `/dashboard/radar/offers`. Jame paslėpiami įrašai pasibaigus jų
galiojimo laikui ir rodomos pradžios bei pabaigos datos, jei srautas jas pateikia.

Kiekvienoje kortelėje pateikiamos sąlygos, įskaitant tokius apribojimus kaip reikalaujama kortelė arba telefono numeris.
Pasiūlymai, pasiekiami tik teikėjo įrankyje, pažymėti ženkleliu **Tik įrankyje**.
Kortelėse rodoma **Patvirtinta teikėjo puslapyje** arba **Nepatvirtinta**, atsižvelgiant į `verified`.
Patikrinimo data pateikiama atskirai po **Patikrinta teikėjo puslapyje** arba
**Patikrinta rankiniu būdu**, atsižvelgiant į patikrinimo metodą.
Doleriais nurodyti kreditai rodomi doleriais.
Kai kortelėje yra nukreipimo nuoroda, šalia **Registruotis** rodoma **Nukreipimo nuoroda**.
Nuoroda **Oficialus puslapis (be nukreipimo)** rodoma šalia jos.

Naršyklė nuskaito `GET /api/radar/promotions`, kad įkeltų vietinę podėlio kopiją. Ji gali pateikti užklausą
atnaujinti podėlį per `POST /api/radar/promotions/sync`. `syncRadarPromotions()` atsisiunčia srautą po naudotojo sutikimo ir patikrina
parašą prieš analizuodama bei podėlyje išsaugodama naudingąją apkrovą.
Valandinis planuoklis atnaujina akcijų podėlį, kai jam sukanka bent šešios valandos.
Tokia pati srauto versija atnaujina gavimo laiką. Nepavykus atnaujinti, podėlis lieka pasiekiamas.

`GET /api/free-tier/summary` atskirai suskaičiuoja aktyvias akcijas lauke `activePromotions`.
Pasiūlymas tinkamas, jei jis jau prasidėjo, turi būsimą pabaigos datą, suteikia API žetonų ir
neturi apribojimų. Suma apima dienos, mėnesio ir vienkartinius žetonų kiekius. Dienos kiekiai skaičiuojami
naudojant 30 dienų. Kiekvienam teikėjui į sumą įtraukiamas didžiausias tinkamas kiekis. Tinkami gali būti abu patvirtinimo
statusai. Pasikartojanti reikšmė, `rowSum` ir `socialGatedTokens` apskaičiuojami
pagal nemokamo plano katalogą.

---

## Radar intelektas, rėmėjo ženklelis ir CLI

Intelektas yra pasirašytas artefaktas, gaunamas naudojant `GET /v1/intel/latest`. Uždara `RadarIntelFeedSchema` schema priima tik „Radar“ priklausančius ELO reitingus, kuriuos privatus kuratorius apskaičiavo pagal patvirtintus palyginimus, ir faktinius katalogo amžiaus / įrašų skaičiaus pokyčius, apskaičiuotus pagal pasirašytas katalogo momentines kopijas. Metodika yra nekintama: pradinis reitingas yra 1000, o K=32. Tuščias reitingas galioja, kai nepatvirtintas nė vienas palyginimas; klientas jo niekada nesukuria pats.

`syncRadarIntel()` po naudotojo pasirinkimo atsisiunčia viešą sklaidos kanalą ir prieš tikrindama schemą patikrina tikslius atsakymo baitus naudodama Ed25519. Naujesnė versija pakeičia vietinę momentinę kopiją, o tokia pati versija atnaujina tik jos gavimo laiką. Tolesnės sistemos `404` grąžina `{ status: "unpublished" }` ir išvalo intelekto podėlį. Kitos HTTP klaidos išsaugo podėlį. Pagrindiniame „Radar“ puslapyje rodoma intelekto nuoroda, kai vietinė būsena nurodo, kad podėlis pasiekiamas. Tiesiogiai atidarius `/dashboard/radar/intel`, kai nėra pasiekiamos momentinės kopijos, rodoma tuščia būsena.

Ženklelis `radar-supporter` atpažįsta ankstyvuosius „Radar“ rėmėjus. Jau suteikti apdovanojimai išlieka įrašyti. „Radar“ sinchronizavimas šio ženklelio nebesuteikia.

CLI suteikia komandas `omniroute radar status` ir `omniroute radar sync`. Abi jos palaiko ryšį su vietine „OmniRoute“ API. `status` nuskaito `GET /api/radar/status`. `sync` išsiunčia vieną `POST /api/radar/sync-all` užklausą ir išveda kiekvieno sklaidos kanalo rezultatą.

---

## Nuorodų rekomendavimo nuorodos (nemokami kreditai)

„Radar“ sinchronizuoja rekomendavimo nuorodas iš atskiro `GET /v1/referrals/latest` sklaidos kanalo
pagal savo tvarkaraštį. Sklaidos kanalas pasiekiamas ir be „GitHub“ žvaigždutės.

```ts
// GET /v1/referrals/latest atsakymo turinys (pasirašytas naudojant Ed25519, tas pats prisegtas raktas kaip
// katalogo sklaidos kanale):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministinis: max(updatedAt) per rekomendavimo
                                  // nuorodas, todėl dvi identiškos užklausos sukuria visiškai
                                  // tuos pačius pasirašytus baitus / parašą
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure išplečia RadarReferral pasirenkamais atskleidimo laukais.
```

Turinyje nėra `tier` lauko. Atsakymo antraštė `x-omniroute-feed-tier` yra pateikto lygio
šaltinis
(`referralsSync.ts::syncRadarReferrals`); jei antraštės nėra arba ji neatpažįstama, taikoma
`"community"` reikšmė — mažiausiai privilegijuota prielaida. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) patikrina visą turinį. Abiejuose sąrašuose naudojama
`RadarReferralWithDisclosureSchema`, kuri išplečia `RadarReferralSchema` pasirenkamais
`officialUrl`, `userBenefit`, `projectBenefit` ir `termsUrl` laukais. Analizatorius ignoruoja
netinkamą pasirenkamą lauką ir išsaugo likusią įrašo dalį. Kiekviena rekomendavimo nuoroda turi
naudoti HTTPS.

Senas kataloge įterptas `referrals` laukas `RadarFeedSchema` (`feedSchema.ts`) išsaugomas dėl
suderinamumo su jau podėlyje esančiais katalogo sklaidos kanalais, tačiau `getRadarReferrals()`
jo daugiau neskaito — žr. toliau pateiktą [Prieigos funkciją](#accessor).

### Sinchronizavimas

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) yra VIENINTELIS modulis, kuris
rekomendavimo nuorodoms jungiasi prie tinklo, tiksliai atkartodamas `syncRadar()` sutartį: vėliavėlė
išjungta → `disabled`; atsisakymas dalyvauti → `opt_out`; atsisiunčia
`${RADAR_FEED_URL}/v1/referrals/latest`
(tie patys `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` šakos perrašymai kaip ir katalogui), patikrina
Ed25519 parašą pagal tikslius atsakymo baitus (`verifyFeedBytes`), patikrina pagal
`RadarReferralsFeedSchema` ir podėliuoja į `radar_referrals_cache` lentelę
(migracija `142_radar_referrals_cache.sql`) — visiškai atskirą lentelę nuo katalogo
`radar_feed_cache`. 10 MB atsakymo dydžio riba ir `generatedAt` apatinė riba atmeta gaunamą
sklaidos kanalą, jei jis senesnis už podėlyje esantį, taip apsaugodamos nuo senesnio pasirašyto
artefakto pakartotinio panaudojimo. Vienoda laiko žyma priimama: serveris tyčia suteikia bendruomenės
ir tiesioginėms rekomendavimo nuorodų versijoms tą patį deterministinį `generatedAt`, todėl
pasirašytas turinys ir pateikiamas lygis gali pasikeisti nepasikeitus pagrindiniam nuorodų rinkiniui.
Niekada nekelia išimčių — visada grąžina būsenos objektą; klaidose `reason` niekada nebūna
stekso.

Du trigeriai palaiko rekomendavimo nuorodų podėlį aktualų, abu nepriklausomai nuo paties katalogo
24 val. intervalo:

- **Sinchronizavimas skaitant** — po pasirinkimo dalyvauti `GET /api/radar/referrals` iškviečia `syncRadarReferrals()`
  įterptiniu būdu, kai podėlio nėra arba jis yra bent `REFERRALS_STALE_MS` senumo (6 val.,
  `shouldSyncReferralsOnRead()`), prieš pateikdamas atsakymą. Taip fiksuotos nuorodos tampa
  „visada aktualios“ jau kitą prietaisų skydelio įkėlimą, nelaukiant jokio foninio laikmačio.
- **Šoninis sinchronizavimas planuoklyje** — `radarSchedulerTick()` (`scheduler.ts`) nepriklausomai
  įvertina rekomendavimo nuorodų pasenimą tuo pačiu kas valandą vykdomu taktu, naudojamu katalogui,
  ir atėjus laikui iškviečia `syncRadarReferrals()`. Tai vykdoma neatsižvelgiant į tai, ar katalogas
  tuo taktu turėjo būti atnaujintas, ir niekada nepaveikia `RadarTickResult` struktūros (tik
  geriausiomis pastangomis atliekamas šalutinis poveikis, klaidos nuslopinamos).

### Prieigos funkcija

`src/lib/radar/index.ts` eksportuoja dvi tik skaitymo prieigos funkcijas. Jos grąžina tuščius
rezultatus, kai vėliavėlė išjungta, sinchronizavimui nesuteiktas sutikimas arba podėlio nėra ar
jis negaliojantis.

- `getRadarReferrals()` skaito fiksuotas nuorodas ir kampanijas iš `radar_referrals_cache`
  bei patikrina jas naudodama `RadarReferralsFeedSchema`. `filterLiveCampaigns()` išsaugo
  kampanijas, neturinčias pabaigos datos, ir tas, kurių `validUntil` yra ateityje. Kampanija
  pašalinama iš atsakymo jos pabaigos laiku.
- `getDefaultReferralFor(provider)` → `fixed` rekomendavimo nuoroda su `isDefault: true`, skirta
  tam teikėjui, arba `null`. Ieškoma tik `fixed` sąraše — kampanija niekada nenaudojama kaip
  teikėjo „numatytoji“ nuoroda.

Tikroji taisyklė, nustatanti, „kuri rekomendavimo nuoroda yra numatytoji teikėjui“, yra
`findDefaultReferral()` (`src/lib/radar/referrals.ts`) — maža grynoji funkcija, **neimportuojanti
DB** — ją saugu importuoti į `"use client"` komponentą. `getRadarReferrals`/
`getDefaultReferralFor` (esančios `index.ts`) įtraukia `@/lib/db/radar`, todėl lieka skirtos tik
serveriui; teikėjų prietaisų skydelis tiesiogiai importuoja `referrals.ts`, o ne `index.ts`,
kad naršyklėje nebūtų susiejamas `better-sqlite3`.

### `GET /api/radar/referrals`

Naudoja lygiai tokią pačią vartų tikrinimo tvarką kaip ir visi kiti „Radar“ maršrutai:
`RADAR_ENABLED` išjungta → `404` (tikrinama pirmiausia, baitais identiška inercija);
neautentifikuotas → `401`; kitu atveju, kai podėlis pasenęs, inicijuoja sinchronizavimą skaitant
(žr. pirmiau), tada grąžina `200` su `{ fixed, campaigns, tier }` — `tier` gaunamas tiesiai iš
(galėjo ką tik būti atnaujintos) podėlio eilutės ir yra tik informacinis. Niekada neperduoda
sklaidos kanalo tiesiogiai — paties maršruto šaltinyje nėra `fetch(` iškvietimo;
tinklas naudojamas tik `syncRadarReferrals()` viduje, taikant tą patį tik vietinio podėlio principą
kaip ir `/api/radar/catalog`.

### Prietaisų skydelio sąsaja — skirtukas „Nemokami kreditai“ `/dashboard/radar`

Pakartotinai naudoja esamą „Radar“ puslapį (`src/app/(dashboard)/dashboard/radar/page.tsx`) kaip
antrą skirtuką, o ne naują maršrutą — mažesnis maršrutų ir i18n paviršius funkcijai, kuri yra
jau puslapio gaunamų duomenų variacija. Pasirinkus dalyvauti, skirtukų juostoje pateikiami
**Katalogas** (esama lentelė) ir **Nemokami kreditai**:

- Kortelėse, kurių `requiredAction` prasideda `Referral link · Prefer no referral?`, rodoma
  **Referral nuoroda** šalia **Registruotis**, o šalia jos – **Oficialus puslapis (be rekomendacijos)**.
  Oficialioji nuoroda yra pagrindinė, kai `userBenefit` nėra arba yra `null`. Programos sąlygos,
  jei įmanoma, turi atskirą nuorodą.
- Kortelėse, kurių veiksmas prasideda `No referral ·`, rodoma tik oficialioji nuoroda. Senesnėse
  kortelėse rodomos esamos instrukcijos ir nuoroda **Gauti kreditus**.
- Kampanijose rodoma pabaigos data, jei ji nurodyta. Nuorodos atidaromos naujame skirtuke su
  `noopener noreferrer`.

### Teikėjo antraštė

Teikėjo pavadinimas yra nuoroda į oficialią svetainę. Kai galima naudoti rekomendaciją,
`ReferralDisclosure` šalia **Registruotis** rodo **Referral nuoroda**. Oficialus puslapis yra
pagrindinis veiksmas. Programos sąlygos, jei įmanoma, turi atskirą nuorodą.

`ProviderDetailPageClient` nuskaito fiksuotą sąrašą iš `GET /api/radar/referrals`.
Radar įrašas pateikia antraštės nuorodas, kai jo rūšis yra `fixo`, `isDefault` yra `true`,
`referralDisclosureOf(requiredAction)` grąžina `"referral"`, o `officialUrl` yra nurodytas.
Jo oficialus URL ir rekomendacija turi pirmenybę prieš katalogo nuorodas.

Jei nė vienas Radar įrašas neatitinka kriterijų, `resolveProviderHeaderLinks()` naudoja katalogo
`website` ir pasirenkamą `referral`. Tai apima išjungtą Radar, sinchronizavimą be sutikimo,
tuščią talpyklą ir teikėją be numatytosios rekomendacijos.
Senesnėse rėmėjo nuorodose naudojamas katalogo URL.

`ProviderSchema` tikrina pasirenkamą `referral` lauką teikėjų konstantose:

- `url` yra HTTPS rekomendacijos URL.
- `userBenefitKey` yra raktas anglų kalbos sąsajos pranešimuose arba `null`.
- `termsUrl` yra privalomas HTTPS programos sąlygų URL.

## Kaip savarankiškai talpinti sklaidos kanalą

Forkas arba savarankiškai talpinantis operatorius, norintis visiškai valdyti katalogą, gali paleisti savo sklaidos kanalo
paslaugą nekeisdamas kliento kodo:

1. Pateikite `GET /v1/catalog/latest` galinį tašką, grąžinantį JSON turinį, atitinkantį
   `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) — aukščiausio lygio `feed:
"omniroute-radar"`, `schemaVersion: 2`, `version`, `tier`, `providers`, `models`,
   `quirks` ir `totals`. Palaikykite `x-omniroute-radar-schema: 2`; su perėjimu suderinamas serveris
   užklausoms be šios antraštės pagal numatytuosius nustatymus turėtų grąžinti atskirai pasirašytą v1 artefaktą.
2. Pasirašykite tikslius atsakymo baitus Ed25519 raktų pora ir grąžinkite base64
   parašą atsakymo antraštėje `x-omniroute-feed-signature`.
3. Nustatykite `RADAR_FEED_URL` į naują bazinį URL, o `RADAR_FEED_PUBKEY` — į atitinkamą
   viešąjį raktą (base64-DER SPKI arba PEM); žr.
   [aplinkos kintamųjų nuorodą](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Įjungę Radar ekranus, pasirinkite naudoti funkciją per `POST /api/radar/settings` (`{ optIn: true }`).

Daugiau jokių kodo pakeitimų nereikia — `verifyFeedBytes()` automatiškai perima perrašymą
(`getFeedPublicKeys()` faile `src/lib/radar/pinnedKeys.ts`), o versijų palyginimas, schemos
tikrinimas ir suliejimo taisyklės savarankiškai talpinamam sklaidos kanalui taikomi taip pat.

Persiuntimo nuorodos (žr. aukščiau pateiktą skiltį [Persiuntimo nuorodos (nemokami kreditai)](#referral-links-free-credits))
yra atskiras, pasirenkamas artefaktas: forkas, teikiantis tik `/v1/catalog/latest`,
vis tiek veikia visiškai — `syncRadarReferrals()` gavus `404` iš
`/v1/referrals/latest` pereina į būseną `{ status: "error" }`, o podėlis tiesiog lieka tuščias, todėl
`GET /api/radar/referrals` ir toliau grąžina `{ fixed: [], campaigns: [], tier: null }`,
užuot nutraukęs likusios puslapio dalies veikimą. Jei taip pat norite teikti persiuntimo nuorodas, pateikite
`GET /v1/referrals/latest`, atitinkantį `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`), ir pasirašykite jį ta pačia Ed25519 raktų pora kaip
katalogo sklaidos kanalą.

Akcijoms naudojamas pasirenkamas `GET /v1/promotions/latest` artefaktas. Pateikite formą,
kurią priima `parseRadarPromotionsFeed()` faile `src/lib/radar/promotionsSchema.ts`.
Nustatykite atsakymo antraštę `x-omniroute-feed-tier` į `live` ir pasirašykite tikslius baitus
tuo pačiu raktu.

„Intel“ yra pasirenkamas tokiu pačiu būdu. Savarankiškai talpinantis operatorius gali pateikti `GET /v1/intel/latest`, naudodamas
`RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`), ir pasirašyti tikslius baitus
bendru Ed25519 raktu. Gavus `404` iš šio galinio taško, vietinė „Intel“ podėlio talpykla išvaloma.

---

## Susijusi dokumentacija

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — klaidų
  atsakymų šablonas, kurio laikosi `/api/radar/*` maršrutai.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` nuoroda.

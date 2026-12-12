# Radar Free-Model Catalog (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Patiesības avots:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Mitinātā pakalpojuma pierādījumu robeža:** servera puses noteikumi, kas aprakstīti šeit, tika pārbaudīti
> 2026-09-01 pret apzināti privāto Radar serveri ar precīzu revīziju
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Šī implementācija netiek izplatīta
> šajā OSS repozitorijā; pieejamība mitinātajā vidē joprojām ir atsevišķs operacionāls stāvoklis.

Radar ir **neobligāts papildinājums**, kas virs laidiena bāzes (`FREE_MODEL_BUDGETS` failā
`open-sse/config/freeModelCatalog.data.ts`) pārklāj parakstītu, tikko atjauninātu bezmaksas modeļu
katalogu. Tas pastāv tāpēc, ka bezmaksas līmeņa vide mainās ātrāk nekā laidienu cikls — pakalpojumu
sniedzēji starp laidieniem pievieno, samazina vai pārtrauc bezmaksas kvotas, un bāzes katalogu var
atjaunināt tikai tad, kad tiek izdota jauna versija.

Laidiena katalogs ir pieejams bez GitHub zvaigznītes. Radar atsvaidzināšanas laikā atjaunina limitus un
statusu, kā arī starp laidieniem var pievienot no jauna atklātus modeļus. Operatori var lokāli paslēpt
un atjaunot modeļus. Skatiet [Lasīšanas laikā lietotie pārklājuma sapludināšanas noteikumi](#read-time-overlay-merge-rules).

---

## Piegādes statuss

| Joma                | Klienta darbība                                                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Parakstīts katalogs | `RADAR_ENABLED` padara Radar pieejamu. Piekrišana sāk servera puses lejupielādes ar Ed25519 verifikāciju, lokālo kešatmiņu un modeļu aizstāšanu lasīšanas laikā. |
| Ieteikumu saites    | Atsevišķi parakstīta plūsma nodrošina fiksētas saites un kampaņas ar savu atjaunināšanas grafiku.                                                                |
| Akcijas             | Parakstīta plūsma nodrošina Akciju lapu. Kartītēs tiek rādīta summa, nosacījumi, datumi un verifikācijas statuss.                                                |
| Intel               | Atsevišķa parakstīta plūsma nodrošina reitingus, kataloga aktualitāti un kataloga izmaiņas. Radar lapa novirza uz Intel, ja ir pieejama kešatmiņa.               |
| CLI                 | Komandas `omniroute radar status` un `omniroute radar sync` izmanto lokālo API.                                                                                  |

---

## Publisko paziņojumu lasītājs

Vispārīgais paziņojumu lasītājs ir nošķirts no Radar funkcionalitātes karoga. Informācijas paneļa sākumlapa un
izmaiņu žurnāla skatītājs izgūst repozitorija publisko `news.json`, izmantojot vienkāršu
`GET` pieprasījumu uz `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Tie nenosūta Radar iestatījumu, uzvedni, pakalpojumu sniedzēja konfigurāciju, lietojuma ierakstu vai lokālo noraidīšanas stāvokli.

`news.json` izmanto slēgto v2 shēmu, ko ievieš `parseNewsPayload()`:

- `schemaVersion: 2` un ierobežota `items[]` kolekcija;
- stabili, unikāli paziņojumu `id` identifikatori;
- skaidri norādīti `active` un ISO formāta `publishedAt` lauki;
- obligāts teksts angļu valodā ar neobligātu lokalizētu tekstu;
- neobligātas HTTPS saites bez akreditācijas datiem un ikona no atļauto ikonu saraksta;
- jaunākā aktīvā paziņojuma izvēle vispirms, lokalizācijas atkāpšanās uz angļu valodu un katra ID lokāla noraidīšana.

Analizētājs īslaicīgi pieņem arī agrāko vienskaitļa `{ active, title, message, ... }` formu, lai vecākas atzarotās versijas varētu migrēt, neradot bojātu izmaiņu žurnāla skatu. Nederīgas plūsmas neietekmē lietojumprogrammu. Radar palaišanas ieraksts tiek piegādāts ar `active: false`; tā mainīšana uz `true` ir atsevišķa darbība pēc sapludināšanas un izvietošanas, un tā nemaina `RADAR_ENABLED` vai neatkarīgo plūsmas sinhronizācijas izvēles iestatījumu.

### Svarīgums un derīguma termiņš (v3, pēc izvēles)

Ja funkcionalitātes karogs `ANNOUNCEMENT_SEVERITY_ENABLED` ir ieslēgts (pēc noklusējuma izslēgts), lasītājs saprot arī tā paša kanāla v3 formātu, kas publicēts vietnē `public/announcements/v3.json` (`NEWS_V3_JSON_URL` failā `src/shared/utils/releaseNotes.ts`). Ja karogs ir izslēgts, informācijas panelis lasa tikai `news.json`, tieši kā iepriekš, un nekad nepieprasa v3 failu.

`parseSeverityNewsPayload()` validē slēgto v3 shēmu:

- `schemaVersion: 3`, tie paši vienuma lauki kā v2, kā arī obligāts `severity` ar vērtību `info`, `warning` vai `critical` un neobligāts `expiresAt` (ISO datuma un laika vērtība pēc `publishedAt`);
- `critical` ierakstam jābūt norādītam `expiresAt`; bloķējoša modāla loga nav — kritisks ieraksts ir izcelts, noraidāms reklāmkarogs;
- tie paši ierobežojumi kā v2: unikāli ID, HTTPS saites bez akreditācijas datiem, ikona no atļauto ikonu saraksta, obligāts teksts angļu valodā.

Lasīšanas noteikumi (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3 pieprasījums ir `GET` pieprasījums bez akreditācijas datiem ar baitu ierobežojumu (64 KiB) un laika ierobežojumu (5 s);
- derīga v3 plūsma ir noteicoša, tostarp tukša plūsma, tāpēc v3 publicēta atsaukšana neparāda v2 ierakstu atkārtoti; nepieejams, pārāk liels vai nederīgs v3 fails izmanto `news.json`;
- v2 un agrākā vienskaitļa forma saglabā savu darbību un tiek lasītas kā `info`;
- ieraksts ir redzams, kamēr `publishedAt <= now < expiresAt`; informācijas panelis pārvērtē stāvokli nākamajā publicēšanas vai derīguma termiņa beigu brīdī (`nextNewsTransitionMs()`), tāpēc paziņojums ar ierobežotu derīguma termiņu atstāj atvērtu lapu bez pārlādes vai jauna pieprasījuma;
- sākumlapa rāda vienu paziņojumu, sakārtojot tos pēc svarīguma un pēc tam pēc datuma, un izlaižot noraidītos ID (noraidīšana paliek piesaistīta ID); izmaiņu žurnāla ziņu cilne saglabā hronoloģisko secību un norāda katra ieraksta svarīguma līmeni.

V3 failam jāsaglabā tie paši ID un aktivizācijas stāvoklis kā `news.json` (Radar ieraksti paliek `active: false`); to pārbauda `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Karodziņš: `RADAR_ENABLED` (ekrāni pēc noklusējuma ieslēgti; sinhronizācija pēc izvēles)

Funkcijas karodziņš `RADAR_ENABLED` pēc noklusējuma rāda Radar ekrānus
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategorija `policies`,
`defaultValue: "true"`). Plūsmas lejupielādēm nepieciešama atsevišķa piekrišana.

**Ja karodziņš ir tieši izslēgts:**

- Radar API lasīšanas un rakstīšanas pieprasījumi pirms autentifikācijas atgriež `404`, tostarp
  vietējā modeļa stāvokļa galapunkti.
- Radar kataloga, kombināciju, piedāvājumu un Intel lapas renderē `notFound()`.
  Vadītā iestatīšana parāda ziņojumu par karodziņa atspējošanu, kad mēģina ielādēt pakalpojumu sniedzēju.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) atgriež nemainītu bāzes versiju —
  tādu pašu ierakstu skaitu, tādas pašas vērtības, un katram ierakstam pievieno tagu `origin: "baseline"` — un nekad
  nelasa plūsmas kešatmiņu.
- Katrs sinhronizācijas modulis pirms sazināšanās ar plūsmas pakalpojumu atgriež `{ status: "disabled" }`.

---

## Datu sinhronizācija ir ATSEVIŠĶI aktivizējama — privātuma solījums

Sinhronizācijas aktivizēšana tiek glabāta `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migrācija `136_radar_cache_settings.sql`). `syncRadar()` pirms sazināšanās ar plūsmu pakalpojumu pārbauda karodziņu un piekrišanu:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Pirms aktivizēšanas plānotājs paliek neaktīvs, katalogs apkalpo laidiena bāzes versiju, bet plūsmu lasītāji neizsniedz kešotos datus un metadatus.

Kad karodziņš un aktivizēšana ir ieslēgti, servera puses sinhronizācija, izmantojot HTTPS, lejupielādē publicētās Radar plūsmas. Kataloga pieprasījumā tiek izmantots `x-omniroute-radar-schema: 2`. Paši mitinātāji var publicēt atsevišķi parakstītu v1 artefaktu klientiem, kuri neiekļauj shēmas galveni.

Plūsmu pakalpojums redz avota IP adresi. Ja autorizējat [Zvaigznes atbloķēšanu](#star-unlock), OmniRoute nosūta GitHub pilnvaru Radar tikai zvaigznes pārbaudei. Ar katru kataloga, akciju, piedāvājumu vai Intel sinhronizāciju tas nosūta saglabāto caurlaidi, kurā ir jūsu GitHub lietotāja ID un pieteikšanās vārds. Veselības pārbaudes un ieteikumu pieprasījumi caurlaidi nesatur.

Radar sinhronizācija nekad nenosūta uzvednes, atbildes, sarunas, pakalpojumu sniedzēju akreditācijas datus, modeļu datplūsmu, darbspējas laiku, latentumu vai vietējā pakalpojumu sniedzēja konfigurāciju. OmniRoute pirms kešošanas pārbauda katru plūsmas atbildi. Skatiet [drošības modeli](#security-model).

Plānotājs aptuveni reizi dienā pārbauda katalogu, mantotos piedāvājumus un Intel. Šīm plūsmām atbilstoša versija var atjaunot `fetchedAt`, neaizstājot kešoto lietderīgo slodzi. Ieteikumiem un akcijām ir sešu stundu aktualitātes logi. Ieteikumi var tikt atjaunināti arī nolasīšanas laikā. Izslēdzot sinhronizāciju, tiek notīrīti parakstītie plūsmu keši, zvaigznes caurlaide un GitHub pilnvara. Vietējā modeļa aizstājējkonfigurācija tiek saglabāta.

---

## Piekļuves un drošības noteikumi, kas tiek parādīti pirms piekrišanas

Neaktīvais informācijas panelis pirms piekrišanas
pogas parāda sinhronizācijas piekļuves un konfidencialitātes noteikumus.
Skatiet [Zvaigznes atbloķēšana](#star-unlock), lai uzzinātu par plūsmas servera piekļuves noteikumiem.
Akcijas ar beigu datumu zaudē spēku plūsmā norādītajā laikā.

---

## Aktivizēšana no sākuma līdz beigām un vadīta iestatīšana

1. Atveriet `/dashboard/radar` un atlasiet **Keep the catalog updated** vai pieņemiet
   reāllaika atjauninājumus vietnē `/dashboard/free-tiers`. Abas darbības saglabā piekrišanu, izmantojot
   `POST /api/radar/settings` un `{ optIn: true }`.
2. Ļaujiet lapai sinhronizēt katalogu vai atlasiet **Sync now**, pēc tam apstipriniet
   parādīto versiju un iegūšanas laiku. Autentificēts `GET /api/radar/status` parāda piekrišanu
   un kešatmiņas stāvokli katrai plūsmai. `POST /api/radar/sync-all` var atsvaidzināt visas plūsmas.
3. Atveriet `/dashboard/radar/setup?provider=<provider>` un izpildiet pakalpojumu sniedzēja iestatīšanas
   norādījumus. Saglabājiet savienojumu Providers informācijas panelī, atgriezieties Radar sadaļā un atlasiet
   **Test connection**.
4. Atveriet `/dashboard/radar/combos`, kad ir aktīvi saderīgi pakalpojumu sniedzēju savienojumi.
   Pārskatiet ieteikto saimi un izveidojiet kombināciju.
5. Atkārtoti ielādējiet Radar un iestatīšanas lapu, lai apstiprinātu, ka piekrišana,
   kešotais katalogs un pakalpojumu sniedzēja savienojums ir saglabāti.

## Privāta administratora paneļa saite

`RADAR_ADMIN_URL` pēc izvēles pievieno **Radar Admin ↗** uzreiz aiz lietotājam redzamā
Radar vienuma Izmaksu sānjoslas sadaļā. Tam apzināti nav noklusējuma vērtības: ja mainīgais nav
iestatīts vai ir nederīgs, statiskā sānjosla, komandu palete un sānjoslas pielāgošanas ekrāns
nesatur ne administratora vienumu, ne privāto URL.

Vērtība tiek atrisināta servera pusē un ar pārvaldības autentifikāciju aizsargātās
`GET /api/settings` atbildes ietvaros tiek nodota tikai autentificētai informācijas paneļa
sesijai vai uzticamam cilpas interfeisa īpašniekam vietējās sāknēšanas bez pieteikšanās laikā.
CLI, iekšējā pakalpojuma un manage tvēruma API atslēgas autentifikācija to nesaņem. Pārlūkprogramma
pirms ārējās saites izveides vēlreiz pārbauda atbildi; saite tiek atvērta ar
`noopener noreferrer`.

Izmantojiet HTTPS tuneļa/tailnet URL, kam nav nepieciešami akreditācijas dati. Vienkāršs HTTP ir
pieņemams tikai cilpas interfeisa SSH pārsūtīšanai, piemēram, `http://127.0.0.1:9351`; citas
shēmas, iegultie akreditācijas dati, nederīgi URL un attālināti HTTP galamērķi tiek noraidīti,
un navigācija paliek neaktīva.

---

## Drošības modelis

### Ed25519 paraksts pār precīziem baitiem

Plūsmas lietderīgā slodze ir parakstīta ar Ed25519. `verifyFeedBytes()`
(`src/lib/radar/verify.ts`) verificē parakstu pār **precīziem atbildes baitiem**,
kas saņemti pa vadu — lietderīgā slodze pirms verifikācijas nekad netiek serializēta atkārtoti, tāpēc
atkārtota kodēšana pa baitiem nevar nemanāmi anulēt vai apiet paraksta pārbaudi.
Verifikācijas kļūme (`invalid_signature`) pārtrauc sinhronizāciju, pirms lietderīgā slodze jebkad
tiek parsēta vai saglabāta kešatmiņā.

### Piesprausta publiskā atslēga + rotācija

Verificējošās publiskās atslēgas ir piespraustas failā `src/lib/radar/pinnedKeys.ts`
(`PINNED_FEED_PUBLIC_KEYS`). Atslēga, ar kuru tiek parakstīts šodien, ir norādīta pirmā, bet bezsaistes rezerves atslēga
jau ir piesprausta aiz tās, tāpēc rotācijai nav jāgaida klienta laidiena iznākšana. Plūsma tiek verificēta, ja
jebkura piespraustā atslēga pieņem tās parakstu. Rotācijas laikā jaunā parakstīšanas atslēga tiek pārvietota uz
priekšpusi, bet vecā paliek, līdz visas kešotās plūsmas ir parakstītas atkārtoti. `RADAR_FEED_PUBKEY` aizstāj visu
masīvu, tāpēc atzarojums nepārmanto rezerves atslēgu.

### Atzarojumiem draudzīgi vides mainīgo ignorējumi

Divi vides mainīgie ļauj atzarojumiem un pašmitinātājiem norādīt klientam savu plūsmu noklusējuma OmniRoute pakalpojuma vietā — skatiet
[Informācija par plūsmas pašmitināšanu](#how-to-self-host-a-feed) tālāk:

| Mainīgais           | Nolūks                                                                                                          |
| ------------------- | --------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Ignorē plūsmas bāzes URL (noklusējums `https://radar.omniroute.online`).                                        |
| `RADAR_FEED_PUBKEY` | Ignorē piesprausto publisko atslēgu (base64-DER SPKI vai PEM), aizstājot iebūvēto masīvu ar šo vienīgo atslēgu. |

### Versijas apakšējā robeža

`syncRadar()` noraida lejupielādētu plūsmu, kuras `version` nav stingri jaunāka par
pašlaik kešoto versiju (`compareVersions()`, punktēts `YYYY.MM.DD.n` salīdzinājums) —
`{ status: "stale" }`. Tas neļauj kompromitētam vai nepareizi konfigurētam plūsmas galapunktam
atgriezt klientu uz vecāku, citādi parakstītu lietderīgo slodzi.

### Divi datumi un kāpēc abi tiek saglabāti

Kešotā plūsma satur divus atšķirīgus datumus, un to sajaukšana ir galvenais iemesls,
kāpēc abi tiek saglabāti:

| Lauks         | Iegūts no                        | Uz ko atbild                                           |
| ------------- | -------------------------------- | ------------------------------------------------------ |
| `generatedAt` | parakstītais plūsmas pamatteksts | cik veci ir **dati**                                   |
| `fetchedAt`   | šīs instalācijas pulkstenis      | kad šī instalācija pēdējo reizi apstiprināja kešatmiņu |

Pirms dažām minūtēm ielādēta plūsma var saturēt vairākas nedēļas vecus rādītājus, tāpēc
`fetchedAt` viens pats nevar operatoram pateikt, vai pārklājums ir svaigāks par bāzi,
uz kuras tas atrodas. Abi tiek saglabāti `radar_feed_cache`, atgriezti ar
`getRadarCatalog().meta` un atsevišķi ziņoti ar `GET /api/radar/status`. Rinda, kas kešota pirms
kolonnas `generated_at` izveides (migrācija 163), tiek nolasīta kā `null` — nezināmais paliek nezināms,
nevis tiek aizstāts ar ielādes laiku. `radar_referrals_cache` savu `generated_at` ir saglabājis
kopš migrācijas 142.

Iepriekš minētā versijas apakšējā robeža salīdzina `version`, nevis kādu no datumiem.

Informācijas panelī tiek rādīts `Last fetched`. Piedāvājumu un Intel kešatmiņas saglabā tikai
`fetchedAt`, tāpēc to ierakstos `GET /api/radar/status` nav `generatedAt`.

### Shēmas validācija

Lejupielādētie baiti tiek parsēti un validēti pret `RadarFeedSchema`
(`src/lib/radar/feedSchema.ts`, Zod shēma) **pēc** paraksta verifikācijas. Shēmas neatbilstība atgriež
`{ status: "invalid_schema" }`, un kešatmiņa paliek nemainīta. Kešotā lietderīgā slodze piesardzības nolūkā tiek
validēta atkārtoti katrā lasīšanas reizē (`getRadarCatalog()`) — bojāta vai manuāli rediģēta kešatmiņas rinda
tiek aizstāta ar bāzi, nevis nosūtīta.

### Atbildes izmēra ierobežojums (10 MB)

`syncRadar()` piemēro **10 MB stingru ierobežojumu** plūsmas atbildes pamattekstam — parakstītā
plūsma ir KB mēroga JSON dokuments, tāpēc viss, kas pārsniedz šo robežu, norāda uz nepareizi konfigurētu vai
ļaunprātīgu `RADAR_FEED_URL` (vai augšupējo serveri, kas izsniedz nederīgus datus), nevis likumīgu katalogu.
Ierobežojums tiek piemērots divos slāņos:

1. Iepriekšēja `Content-Length` pārbaude pilnībā izlaiž pamatteksta lasīšanu, ja galvene jau
   deklarē vērtību, kas pārsniedz ierobežojumu.
2. Kopsummas pārbaude lasīšanas laikā piemēro ierobežojumu arī tad, ja `Content-Length` nav norādīts vai
   nenovērtē faktisko izmēru — galvenei nekad netiek uzticēts vienai pašai. Uzkrāto daļu apvienošana saglabā
   precīzos baitus, kas pēc tam nepieciešami Ed25519 paraksta pārbaudei.

Ierobežojuma pārsniegšana atgriež `{ status: "too_large" }` un atstāj kešatmiņu nemainītu,
ievērojot tādu pašu nedestruktīvu modeli kā visas pārējās sinhronizācijas kļūmes
(`invalid_signature`, `invalid_schema`, `stale`).

## Līmeņi: `community` un `live`

Kataloga shēma pieņem `community` un `live`. Vecākas plūsmas joprojām var nodrošināt
`community` momentuzņēmumu. Ja zvaigžņu pārbaude ir aktīva, pieprasījumam uz tiešraides
plūsmu ir nepieciešama derīga caurlaide. Ja pakalpojums noraida pieprasījumu derīgas
caurlaides trūkuma dēļ, sinhronizācija var atgriezt `star_required` un saglabāt
esošo kešatmiņu.

### Kā OmniRoute nolasa nodrošināto līmeni

`syncRadar()` pieņem `community` vai `live` no `x-omniroute-feed-tier`
atbildes galvenes. Ja galvenes trūkst vai tā nav derīga, tas izmanto parakstītā
pamatteksta `tier` lauku. OmniRoute kešatmiņā saglabā noteikto vērtību un parāda to
informācijas panelī.

## Zvaigznes atbloķēšana

Plūsmas `GET /health` atgriež `starGate` ar `mode` (`off` vai `enforce`) un
`enforceAfter` (laikspiedolu vai `null`). Pašlaik vārteja ir `off`. Piekļuve
mainās tikai tad, kad plūsmas serveris iestata `mode` uz `enforce` un ir sasniegts
jebkurš `enforceAfter` laikspiedols. Ja `enforceAfter` ir iestatīts uz `null`,
izpilde sākas nekavējoties.

Kad izpilde sākas, aktuāliem kataloga atjauninājumiem, akcijām, piedāvājumiem un Intel
ir nepieciešama zvaigzne [OmniRoute GitHub repozitorijā](https://github.com/cheaper-inference/OmniRoute).
Publiskās lapas, kataloga kopsavilkuma dati un metodoloģija, ieteikumi un plūsmas
veselības stāvoklis ir pieejami bez zvaigznes. Arī laidiena katalogs joprojām ir
pieejams. Maršrutēšana, `/v1/models` un `auto` izmanto laidiena katalogu.

### Autorizēšana un pārbaude

1. Kad tiek parādīta atbloķēšanas kartīte, Radar vai Free Tiers informācijas panelī
   atlasiet **Unlock with GitHub**. Terminālī palaidiet `omniroute radar star`.
2. Ievadiet parādīto kodu vietnē [github.com/login/device](https://github.com/login/device)
   un autorizējiet ierīci. GitHub ierīces plūsma nepieprasa OAuth tvērumus.
3. OmniRoute nosūta pilnvaru Radar plūsmas serverim. Radar pārbauda jūsu zvaigzni un
   atgriež parakstītu caurlaidi. Informācijas panelis atkārto sinhronizāciju, kad
   pārbaude ir veiksmīga un sinhronizācija ir iespējota. Ja Radar nevar atrast
   zvaigzni, pievienojiet repozitorijam zvaigzni un atlasiet **Check again** vai
   izmantojiet `--recheck`, lai atkārtoti izmantotu saglabāto pilnvaru.

OmniRoute izsauc `POST https://github.com/login/device/code`, lai pieprasītu kodu, un
`POST https://github.com/login/oauth/access_token`, lai aptaujātu pilnvaru. Radar
repozitorija zvaigznes pārbaudi veic savā plūsmas serverī. Sinhronizācijas laikā
OmniRoute mēģina atjaunot caurlaidi, kad tās derīguma termiņš tuvojas beigām vai
pēc tam, kad plūsma ziņo, ka tās derīguma termiņš ir beidzies.

### Glabāšana un noņemšana

OmniRoute glabā caurlaidi, GitHub pilnvaru, pieteikšanās vārdu un caurlaides
derīguma termiņu lokālajā SQLite tabulā `radar_settings`. Tas šifrē caurlaidi un
pilnvaru glabāšanas laikā, ja ir konfigurēts `STORAGE_ENCRYPTION_KEY`. Ja šīs
atslēgas nav, tie tiek glabāti kā vienkāršs teksts. Plūsmas serveris pilnvaru vai
caurlaidi nesaglabā.

Lai noņemtu autorizāciju, palaidiet `omniroute radar star --forget` vai nosūtiet
autentificētu `DELETE /api/radar/star` pieprasījumu uz informācijas paneli. Abas
darbības notīra saglabāto caurlaidi un pilnvaru, kā arī pieteikšanās vārdu un
caurlaides derīguma termiņu. Izslēdzot Radar sinhronizāciju, arī tie tiek notīrīti.

### CLI opcijas

| Opcija      | Darbība                                                              |
| ----------- | -------------------------------------------------------------------- |
| `--status`  | Parādīt pašreizējo atbloķēšanas statusu.                             |
| `--forget`  | Notīrīt lokālo autorizāciju.                                         |
| `--recheck` | Vēlreiz pārbaudīt zvaigzni, izmantojot saglabāto pilnvaru.           |
| `--json`    | Ierakstīt rezultātu JSON formātā. Nosūtīt ierīces uzvedni uz stderr. |

Katrā izsaukumā izmantojiet vienu no `--status`, `--forget` vai `--recheck`.
`--json` var kombinēt ar jebkuru no tiem.

### Lokālā informācijas paneļa maršruti

Šiem maršrutiem nepieciešama autentifikācija un iespējots `RADAR_ENABLED` karodziņš.

| Metode   | Maršruts                  | Darbība                                               |
| -------- | ------------------------- | ----------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Sākt ierīces autorizāciju un atgriezt lietotāja kodu. |
| `POST`   | `/api/radar/star/poll`    | Aptaujāt autorizāciju un pārbaudīt zvaigzni.          |
| `POST`   | `/api/radar/star/recheck` | Pārbaudīt zvaigzni, izmantojot saglabāto pilnvaru.    |
| `DELETE` | `/api/radar/star`         | Notīrīt saglabāto autorizāciju.                       |

---

## Lasīšanas laikā veiktās pārklājuma sapludināšanas kārtulas

`applyFeed()` (`src/lib/radar/applyFeed.ts`) sapludina kešoto plūsmu **virs**
statiskā bāzes kataloga **lasīšanas laikā**, funkcijā `getRadarCatalog()`. Bāzes masīvs
(`FREE_MODEL_BUDGETS`) nekad netiek modificēts — katrā izsaukumā no jauna tiek aprēķināts
`MergedEntry[]`.

Četras kārtulas prioritātes secībā:

1. **Plūsma nekad nepārraksta lokālu pārrakstījumu.** Pa laukiem: ja operators ir pielāgojis ieraksta lauku (`localOverrides` kartē, kuras atslēga ir `provider:modelId`), plūsmas vērtība šim konkrētajam laukam tiek ignorēta — noteicošā ir operatora vērtība.
2. **`enabled: false` atspējo ierakstu, norādot izcelsmi.** Plūsmas ieraksts, kas atspējo ierakstu, sapludinātajā rezultātā iestata `enabled: false` un `disabledBy: "radar"`, lai lietotāja saskarne varētu izskaidrot, _kāpēc_ ieraksts no pieejama kļuva par atspējotu.
3. **Lietotāja pievienots ieraksts, kas nav plūsmā, tiek saglabāts nemainīts.** Ieraksti, kas pastāv tikai bāzes katalogā (vai tika pievienoti lokāli) un kuriem nav atbilstoša ieraksta plūsmā, tiek nodoti tālāk bez izmaiņām.
4. **Dzēsts ieraksts nekad netiek atjaunots.** Ja operators ierakstu ir tieši dzēsis (`tombstones` kopa), plūsma, kas vēlākā versijā atkārtoti pievieno šo `provider:modelId`, to neatjauno.

Rediģējamie lauki un dzēšanas marķieri tiek saglabāti
`radar_local_model_state` (migrācija `153_radar_local_model_state.sql`). Publiskais DB
adapteris (`src/lib/db/radar.ts`) šīs rindas pārveido par `localOverrides` karti un
`tombstones` kopu, ko izmanto `applyFeed()`; produkcijas `getRadarCatalog()` ielādē šo stāvokli
pēc tam, kad ir sekmīgi izpildīti karoga, kešatmiņas un shēmas vārtejas nosacījumi. Operators var rediģēt tikai `displayName` un `enabled`. Nodrošinātāja/ modeļa identitāti, plūsmas izcelsmi, kvotu, iespējas, pakalpojuma lietošanas noteikumus un iestatīšanas datus, izmantojot šo saskarni, ierakstīt nevar.

Informācijas panelis nodrošina četras lokālas darbības:

- **Edit** maina lokālo parādāmo nosaukumu un iespējošanas stāvokli.
- **Reset local changes** notīra abus rediģējamos laukus, nemainot dzēšanas marķieri.
- **Hide** izveido dzēšanas marķieri, tāpēc vēlākie plūsmas atjauninājumi nevar no jauna izveidot rindu.
- **Restore** noņem dzēšanas marķieri; jebkurš atsevišķi saglabātais pārrakstījums paliek spēkā.

Plūsmas `enabled: false` joprojām ir drošības izņēmums: tas prevalē pār novecojušu lokālo
`enabled: true`, saglabā sapludināto ierakstu atspējotu un reģistrē `disabledBy: "radar"`.

Kataloga publikācijās tiek izmantots `schemaVersion: 2`. `contextWindow` un katrs no `tools`, `vision` un
`thinking` neatkarīgi var būt `number | null` / `boolean | null`: `null` nozīmē nezināms, savukārt
`false` nozīmē, ka D16 apstiprināts oficiāls nodrošinātāja avots skaidri norāda, ka iespēja nepastāv.
Iekšējā OmniRoute reģistra/modeļa specifikācijas karodziņi nekad netiek tieši paaugstināti par plūsmas faktiem. Klients joprojām pieņem v1 momentuzņēmumus; tā kā vecais veidotājs izmantoja `false` kā neesamības vietturi, v1 `false` tiek normalizēts uz nezināmu, savukārt v1 `true` paliek faktisks. Nezināmas shēmas versijas tiek droši noraidītas, un pēdējais derīgais kešs paliek pieejams. Katram v2 modelim ar vērtību, kas nav null, laukā context/capability ir jābūt ar akreditācijas datiem nesaistītam HTTPS `metadataEvidenceUrls[]`; pretējā gadījumā shēmas validācija neizdodas un kešs netiek aizstāts. Kataloga tabulā visi trīs stāvokļi tiek attēloti kā `✓`, `✕` un `?`.

### Vadītās kombinācijas un MCP piekļuve

Apstiprinātās `familyId` vērtības tiek saglabātas lasīšanas laikā veiktajā pārklājuma
sapludināšanā un darbina tīro moduli `buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Ģimene tiek ieteikta tikai tad, ja vismaz diviem atšķirīgiem nodrošinātājiem ir aktīvi savienojumi un tie piedāvā precīzu atlasīto modeļa ID. Atspējoti modeļi, neaktīvi nodrošinātāji, trūkstoši modeļu ID, ģimenes ar vienu dalībnieku un neviennozīmīgas aizstājvārdu/priedēkļu atbilstības tiek droši noraidītas. Ieteikumos tiek izmantota esošā `priority` stratēģija, vispirms kārtojot lielāko periodisko mēneša budžetu; lietotāja saskarne tos izveido tikai ar `POST /api/combos`.

Vadītā lietotāja saskarne atrodas `/dashboard/radar/combos`. Tā nolasa tikai lokālos
`GET /api/radar/catalog` un `GET /api/combos/builder/options` galapunktus. Tā nekad neaktivizē Radar sinhronizāciju, nelasa nodrošinātāju akreditācijas datus un neraksta tieši kombināciju datubāzē.

MCP klienti var nolasīt to pašu lokālo projekciju, izmantojot `omniroute_radar_catalog` (`read:radar`). Neobligātie `provider`, `familyId` un `enabledOnly` filtri tiek izvērtēti pēc viena lokāla
`GET /api/radar/catalog` nolasīšanas. Tā slēgtajā izvadē tiek iekļauti kataloga metadati, kā arī nodrošinātājs/modelis, parādāmais nosaukums, `familyId`, kvota, iespējas, iespējošanas stāvoklis, izcelsme un `disabledBy`; iestatīšanas URL, darbības, savienojumi, e-pasta adreses, atslēgas un ieteikumu dati nekad netiek atgriezti. Šis rīks ir tikai lasāms un nekad neizsauc `/api/radar/sync`.
Ja kešotā plūsma ir vecāka par instalēto katalogu, `meta.olderThanRelease` ir `true`, un
rīks atgriež modeļus no instalētā kataloga, piemērojot lokālos pārrakstījumus un dzēšanas marķierus.

### Izcelsmes marķieri

Katram sapludinātajam ierakstam ir `origin` lauks, ko lietotāja saskarne attēlo kā emblēmu:

- `"baseline"` — nemainīts no statiskā laidiena kataloga.
- `"radar"` — viens vai vairāki lauki tika atjaunināti no plūsmas.
- `"local"` — operatoram šim ierakstam ir vismaz viens lokāls pārrakstījums (lokālie
  pārrakstījumi vienmēr prevalē pār plūsmu saskaņā ar 1. kārtulu neatkarīgi no tā, ko plūsma norāda).

---

## Lokālās saskarnes — nekad nav plūsmas starpniekserveris

Tālāk norādītās lokālās Radar maršrutu saimes nodrošina UI, kas atrodas zem `src/app/api/radar/`:

| Maršruts                              | Metode | Mērķis                                                                                                                                   |
| ------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Atgriež apvienoto katalogu (`getRadarCatalog()`) no lokālās kešatmiņas.                                                                  |
| `/api/radar/sync`                     | POST   | Servera pusē aktivizē `syncRadar()`; atgriež iegūto statusu.                                                                             |
| `/api/radar/settings`                 | GET    | Atgriež `{ optIn }`.                                                                                                                     |
| `/api/radar/settings`                 | POST   | Iestata dalību no `{ optIn: boolean }`.                                                                                                  |
| `/api/radar/referrals`                | GET    | Atgriež `{ fixed, campaigns, tier }` no lokālās kešatmiņas — skatiet sadaļu [Ieteikumu saites](#referral-links-free-credits) tālāk.      |
| `/api/radar/promotions`               | GET    | Atgriež `{ promotions, meta }` no lokālās akciju kešatmiņas.                                                                             |
| `/api/radar/promotions/sync`          | POST   | Servera pusē palaiž `syncRadarPromotions()`, ja ir izvēlēta dalība.                                                                      |
| `/api/radar/promotions/{id}/feedback` | POST   | Iesniedz anonīmu `works` vai `ended` balsojumu, ja ir izvēlēta dalība Radar sinhronizācijā.                                              |
| `/api/radar/offers`                   | GET    | Atgriež aktīvos ierakstus no mantotās piedāvājumu kešatmiņas.                                                                            |
| `/api/radar/offers/sync`              | POST   | Servera pusē palaiž `syncRadarOffers()`, ja ir izvēlēta dalība.                                                                          |
| `/api/radar/intel`                    | GET    | Atgriež pārbaudītu lokālo Intel informāciju un tās kešatmiņas metadatus.                                                                 |
| `/api/radar/intel/sync`               | POST   | Servera pusē aktivizē `syncRadarIntel()`, ja ir izvēlēta dalība.                                                                         |
| `/api/radar/status`                   | GET    | Atgriež tikai lasāmu lokālo iestatījumu/kešatmiņas statusu katalogam, ieteikumiem, piedāvājumiem un Intel informācijai, bez noslēpumiem. |
| `/api/radar/sync-all`                 | POST   | Servera pusē veic kataloga, ieteikumu, mantoto piedāvājumu, akciju un Intel informācijas sinhronizāciju. Atgriež statusu katrai plūsmai. |
| `/api/radar/local-model-state`        | GET    | Uzskaita saglabātos aizstājējus un tombstone ierakstus rediģēšanas/atjaunošanas vadīklām.                                                |
| `/api/radar/local-model-state`        | PATCH  | Iestata vai notīra validētos `displayName`/`enabled` aizstājējlaukus.                                                                    |
| `/api/radar/local-model-state`        | PUT    | Izveido vai noņem tombstone ierakstu ar `{ provider, modelId, tombstoned }`.                                                             |
| `/api/radar/local-model-state`        | DELETE | Notīra rediģējamos aizstājējlaukus, saglabājot jebkuru tombstone ierakstu.                                                               |

Pārlūkprogramma sazinās ar lokālo OmniRoute serveri. Plūsmu lejupielāde servera pusē notiek
failos `src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` un
`intelSync.ts`.

Visi Radar galapunkti atgriež `404`, kad `RADAR_ENABLED` ir izslēgts (skatiet
[Karodziņš](#flag-radar_enabled-default-off) iepriekš), un maršrutē kļūdu atbildes caur
`buildErrorBody()`/`sanitizeErrorMessage()` saskaņā ar visā repozitorijā izmantoto kļūdu sanitizēšanas noteikumu
(`docs/security/ERROR_SANITIZATION.md`).

### Autentifikācija

Visiem Radar galapunktiem nepieciešama autentifikācija, izmantojot `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — informācijas paneļa sesijas sīkfailu vai pārvaldības tvērumam
atbilstošu API atslēgu; tas ir tas pats vārtiņš, kas aizsargā pārējos `/api/settings/*`.
Karodziņa izslēgšanas `404` pārbaude vienmēr tiek veikta **pirms** autentifikācijas pārbaudes, tāpēc instalācija ar
izslēgtu `RADAR_ENABLED` paliek baitu līmenī identiska (nav jāparāda autentifikācijas pieprasījums tikai tādēļ,
lai uzzinātu, ka šāda saskarne nepastāv); tiklīdz karodziņš ir ieslēgts, neautentificēts pieprasījums saņem
`401` pirms jebkādas datubāzes lasīšanas vai rakstīšanas.

`GET /api/free-tier/summary` nodrošina informācijas panelī izmantoto bezmaksas līmeņa katalogu.
Pašreizējais Radar pārklājums ir pieejams ikvienam izsaucējam. Izlaiduma katalogs tiek izmantots kā
rezerves variants, ja pašreizējais pārklājums nav pieejams.
Esošie kopsummu rādītāji un `perModel` ņem vērā `?excludeTosAvoid=1`. Instances lietojums
un atlikušie marķieri ir pieejami tikai autentificētiem lietotājiem.

- `source` norāda kataloga `kind` (`release` vai `radar`), `version`,
  `generatedAt` un `servedAt` UTC laikā. Izlaiduma gadījumā `version` ir `null`, bet
  `generatedAt` ir izlaiduma kataloga apkopošanas datums.
- `realTokens` saskaita piemērotos atkārtotos tokenus, katru kopīgo kvotu ieskaitot vienreiz,
  izņemot ToS-`avoid` ierakstus. `socialGatedTokens` norāda atsevišķo kopskaitu, uz kuru
  attiecas sociālo tīklu nosacījumi. Abi izmanto apkalpoto katalogu un piemēro publiskās
  kopsavilkuma vērtības noteikumus neatkarīgi no vaicājuma filtra.
- `rowSum` ietver `row-sum-v1` metodi, `liveTokens`, `retiredTokens`,
  `totalTokens` un `retiredShare`. Tā saskaita atkārtotās kvotas pa rindām, tostarp
  piemērotos beigušos piedāvājumus. `rowSumSource` identificē plūsmu vai izlaiduma
  aprēķinu. Trūkstoša vai neatbalstīta plūsmas metode izmanto izlaiduma aprēķinu.
  Klientiem kopējā rindu summa līdzās `realTokens` jāparāda tikai tad, ja `rowSumSource`
  atbilst `source.kind`.
- `priceReference` ir `{ yearlyUsd, lifetimeUsd, checkedAt }`, ja apkalpotā Radar
  plūsma ietver derīgu atsauci. Pretējā gadījumā tā ir `null`. `checkedAt` izmanto
  `YYYY-MM-DD`.
- Katrā `perModel` rindā `inRelease` norāda dalību piegādātajā bezmaksas modeļu
  katalogā, bet `routable` norāda nodrošinātāja dalību lokālajā reģistrā.
- `activePromotions` no lokālās akciju kešatmiņas ziņo `{ tokens, count, nextExpiry, asOf }`.
  Tā ir `null`, ja Radar ir atspējots vai kešatmiņa nav pieejama.
  Atbilstības noteikumi ir uzskaitīti sadaļā [Akcijas](#promotions).

### Kā iesniegt informāciju par akciju

Izmantojiet [Radar akcijas informācijas veidlapu vietnē GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml),
lai informētu mūs par nodrošinātāja piedāvājumu. Norādiet nodrošinātāja nosaukumu, piedāvājuma
saiti tā paša vietnē un to, kas ir iekļauts piedāvājumā. Ja nodrošinātājam nav piedāvājuma
lapas, pievienojiet saiti uz tā sākumlapu un sīkāk paskaidrojiet, kur redzējāt piedāvājumu.

Ja zināt beigu datumu, norādiet arī to, kur redzējāt piedāvājumu, kā arī atsevišķu avota saiti,
ja tāda ir. Apstipriniet abus apstiprinājumus. Atalgojuma izvēles rūtiņa nav obligāta.
Gan ieteikuma saite, gan ieteikumu programmas noteikumu lauki nav obligāti un ir publiski.

Pirms jebkura piedāvājuma publicēšanas katru informāciju pārbauda cilvēks.

### Piedāvājumu kluba politika

1. Ziņa ir informācija, nevis pierādījums. Mēs pārbaudām katru piedāvājumu, pirms tas tiek iekļauts sarakstā. Ja atrodam to paša nodrošinātāja vietnē, tas saņem emblēmu "Verified" un pārbaudes datumu. Ja tur to nevaram atrast, tas joprojām var tikt iekļauts sarakstā ar atzīmi, ka tas nav verificēts.
2. Kas tiek iekļauts: reģistrēšanās kredīti, atkārtoti kredīti, akcijas ar ierobežotu termiņu, modeļi, kas ierobežotu laiku ir bezmaksas, bonusi no nodrošinātāja oficiālās ieteikumu programmas un piedāvājumi, par kuriem esam vienojušies paši.
3. Kas nekad netiek iekļauts: trešo pušu kodi, koplietojamas atslēgas, saīsinātas saites, saites ārpus nodrošinātāja domēna, vairāku kontu izmantošanas triki, norēķinu nepilnību izmantošana, piedāvājumi ar aicinājumu "savienot savu maku" un jebkas, kam nepieciešama trešās puses programmatūra. Tikai īsti piedāvājumi. Nekādu triku.
4. Dažas saites ir ieteikumu saites. Lielākā daļa ir mūsu saites. Ja iesakāt piedāvājumu, ko apstiprinām, un kopā ar to nosūtāt savu ieteikumu saiti, mēs šo saiti pie piedāvājuma rādām 7 dienas, ja vien programmas noteikumi atļauj publisku publicēšanu. Pēc tam piedāvājumam tiek atjaunota mūsu saite vai oficiālā lapa. Katrai ieteikumu saitei blakus pogai ir norāde "Referral link", un līdzās tai ir oficiālā saite. Mēs uzskaitām tikai tādas ieteikumu programmas, kuru noteikumi atļauj publisku publicēšanu.
5. Akcijas nemaina mūsu bezmaksas tokenu skaitu. Kamēr akcija ir aktīva, tā tiek parādīta kā marķēts papildinājums virs oficiālā skaita, un pazūd, kad akcija beidzas. Šajā papildinājumā tiek ieskaitītas tikai tās akcijas, kuras nodrošinātājs norāda tokenos. Dolāru kredīti paliek dolāros.
6. Boti tikai atrod piedāvājumus. Katru piedāvājumu apstiprina cilvēks, pa vienam. Bots noņem piedāvājumu tikai tad, kad tas beidzas vai kad pārbaudītā lapa nedarbojas divas reizes pēc kārtas.
7. Pēc noklusējuma mēs nesaglabājam tās personas vārdu, lietotājvārdu vai tekstu, kura iesniedza informāciju. Vēlaties saņemt atlīdzību? Atzīmējiet izvēles rūtiņu informācijas veidlapā, pievienojiet savu ieteikumu saiti vai veiciet abas darbības. Pirmā persona, kas nosūta piedāvājumu, kurš izrādās derīgs, saņem atlīdzību, tiklīdz piedāvājums kļūst aktīvs. Jūsu nosūtītā ieteikumu saite piedāvājumā paliek 7 dienas (skatiet 4. punktu), un jebkura atlīdzība, ko programma maksā par reģistrēšanos, izmantojot šo saiti, tiek jums. Abi ieteikumu lauki ir publiski, tāpat kā pārējā problēma.
8. Ikviens var atzīmēt piedāvājumu ar "Works" vai "Ended". Skaits tiek parādīts kartītē un tiek atiestatīts ikreiz, kad piedāvājumu pārbaudām vēlreiz. Trīs vai vairāk "Ended" balsis, kas pārsniedz "Works" balsu skaitu, pārvieto piedāvājumu uz mūsu pārbaužu sākumu un pievieno piezīmi "We're checking". Balsis nekad nenoņem piedāvājumu. Mēs nesaglabājam informāciju par to, kas balsoja. Balsojumā tiek saglabāts tikai sajaukts ID, bet ļaunprātīgas izmantošanas novēršanas ierobežojums 10 minūtes saglabā jūsu IP adreses sajaukto formu.

## Akcijas

Atveriet **Akcijas** Radar, lai skatītu piedāvājumus no parakstītās `GET /v1/promotions/latest`
plūsmas. Informācijas paneļa lapa ir `/dashboard/radar/offers`. Tā paslēpj ierakstus to beigu
laikā un parāda sākuma un beigu datumus, ja plūsma tos nodrošina.

Katrā kartītē ir uzskaitīti nosacījumi, tostarp ierobežojumi, piemēram, nepieciešama karte vai
tālruņa numurs. Piedāvājumiem, kas pieejami tikai nodrošinātāja rīkā, tiek rādīta emblēma
**Tikai rīkā**. Kartītēs tiek rādīts **Pārbaudīts nodrošinātāja lapā** vai **Nav pārbaudīts**
atkarībā no `verified`. Pārbaudes datums tiek rādīts atsevišķi pēc teksta **Pārbaudīts
nodrošinātāja lapā** vai **Manuāli pārbaudīts**, atkarībā no pārbaudes metodes.
Kredīti, kas norādīti dolāros, tiek attēloti dolāros.
Ja kartītē ir ieteikuma saite, blakus **Reģistrēties** tiek rādīta **Ieteikuma saite**.
Saite **Oficiālā lapa (bez ieteikuma)** atrodas tai blakus.

Pārlūkprogramma nolasa `GET /api/radar/promotions`, lai ielādētu vietējo kešatmiņu. Tā var
pieprasīt atsvaidzināšanu, izmantojot `POST /api/radar/promotions/sync`. `syncRadarPromotions()` pēc
piekrišanas lejupielādē plūsmu un pirms derīguma pārbaudes un satura parsēšanas, kā arī datu
ievietošanas kešatmiņā, pārbauda parakstu.
Stundu grafiks atsvaidzina akciju kešatmiņu, tiklīdz tā ir vismaz sešas stundas veca.
Vienāda plūsmas versija atjaunina ielādes laiku. Neveiksmīga atsvaidzināšana atstāj kešatmiņu
pieejamu.

`GET /api/free-tier/summary` atsevišķi saskaita aktīvās akcijas laukā `activePromotions`.
Piedāvājums ir piemērots, ja tas ir sācies, tam ir nākotnes beigu datums, tas nodrošina API
marķierus un tam nav ierobežojumu. Summa ietver dienas, mēneša un vienreizējo marķieru
daudzumus. Dienas daudzumiem tiek izmantotas 30 dienas. Katram nodrošinātājam summa ņem
lielāko piemēroto daudzumu. Abiem pārbaudes statusiem var būt atbilstība. Atkārtotais skaitlis,
`rowSum` un `socialGatedTokens` tiek aprēķināti no bezmaksas līmeņa kataloga.

---

## Radar Intel, atbalstītāja emblēma un CLI

Intel ir parakstīts artefakts vietnē `GET /v1/intel/latest`. Slēgtā `RadarIntelFeedSchema` shēma pieņem
tikai Radar piederošus ELO reitingus, ko privātais kurators iegūst no apstiprinātiem salīdzinājumiem, kā arī faktiskas
kataloga vecuma/skaita izmaiņas, kas iegūtas no parakstītiem kataloga momentuzņēmumiem. Metodoloģija ir fiksēta ar
sākotnējo reitingu 1000 un K=32. Tukšs reitings ir derīgs, ja neviens salīdzinājums nav apstiprināts; klients
nekad to neģenerē pats.

`syncRadarIntel()` lejupielādē publisko plūsmu pēc piekrišanas un pirms shēmas validācijas pārbauda precīzos
atbildes baitus, izmantojot Ed25519. Jaunāka versija aizstāj lokālo momentuzņēmumu, bet tādas pašas versijas gadījumā
tiek atjaunināts tikai tās izgūšanas laiks. Augšupējas sistēmas `404` atgriež `{ status: "unpublished" }` un notīra
Intel kešatmiņu. Citas HTTP kļūdas saglabā kešatmiņu. Radar galvenajā lapā tiek rādīta Intel saite, ja lokālais
statuss norāda, ka kešatmiņa ir pieejama. Tieši atverot `/dashboard/radar/intel`, ja momentuzņēmums nav pieejams,
tiek rādīts tukšais stāvoklis.

Emblēma `radar-supporter` atpazīst agrīnos Radar atbalstītājus. Esošie apbalvojumi joprojām tiek saglabāti.
Radar sinhronizācija vairs nepiešķir šo emblēmu.

CLI nodrošina `omniroute radar status` un `omniroute radar sync`. Abas komandas sazinās ar lokālo OmniRoute API.
`status` nolasa `GET /api/radar/status`. `sync` nosūta vienu `POST /api/radar/sync-all` pieprasījumu un izvada
rezultātu katrai plūsmai.

---

## Ieteikumu saites (bezmaksas kredīti)

Radar sinhronizē ieteikumu saites no atsevišķas `GET /v1/referrals/latest` plūsmas
pēc sava grafika. Plūsma ir pieejama bez GitHub zvaigznītes.

```ts
// GET /v1/referrals/latest atbildes pamatteksts (parakstīts ar Ed25519, tā pati piesaistītā atslēga kā
// kataloga plūsmai):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — determinēts: max(updatedAt) across referral
                                  // links, tādējādi divi identiski pieprasījumi rada tieši
                                  // tos pašus parakstītos baitus/parakstu
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure paplašina RadarReferral ar neobligātiem atklāšanas laukiem.
```

Pamattekstā nav `tier` lauka. Atbildes galvene `x-omniroute-feed-tier` ir
nodrošinātā līmeņa avots
(`referralsSync.ts::syncRadarReferrals`); ja galvenes nav vai tā nav atpazīta, līmenis
tiek pazemināts uz `"community"`, kas ir vismazāko privilēģiju pieņēmums.
`RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) validē visu pamattekstu. Abos sarakstos tiek izmantots
`RadarReferralWithDisclosureSchema`, kas paplašina `RadarReferralSchema` ar neobligātiem
`officialUrl`, `userBenefit`, `projectBenefit` un `termsUrl` laukiem. Parsētājs ignorē
nepareizi formatētu neobligāto lauku un saglabā pārējo ieraksta daļu. Katrai ieteikuma saitei
jāizmanto HTTPS.

Vecais katalogā iekļautais `referrals` lauks `RadarFeedSchema`
(`feedSchema.ts`) tiek saglabāts atpakaļsaderībai ar jau kešotām kataloga plūsmām,
taču `getRadarReferrals()`
to vairs nelasa — skatiet sadaļu [Piekļuve](#accessor) tālāk.

### Sinhronizācija

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) ir VIENAIS modulis, kas
piekļūst tīklam ieteikumu saišu iegūšanai, precīzi atdarinot `syncRadar()` līgumu: karodziņš izslēgts
→ `disabled`; atteikšanās no izvēles ir false → `opt_out`; lejupielādē `${RADAR_FEED_URL}/v1/referrals/latest`
(tie paši `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` atzarojuma ignorēšanas iestatījumi kā katalogam),
pārbauda Ed25519 parakstu pār precīzajiem atbildes baitiem (`verifyFeedBytes`), validē pret
`RadarReferralsFeedSchema` un kešo `radar_referrals_cache` tabulā
(migrācija `142_radar_referrals_cache.sql`) — tabulā, kas ir pilnībā nošķirta no
kataloga `radar_feed_cache`. 10 MB atbildes ierobežojums un `generatedAt` slieksnis noraida
ienākošo plūsmu, ja tā ir vecāka par kešoto plūsmu, aizsargājot pret vecāka parakstīta
artefakta atkārtotu atskaņošanu. Vienāds laika zīmogs tiek pieņemts: serveris apzināti piešķir
kopienas un aktuālajiem ieteikumu variantiem vienādu determinētu `generatedAt`, tādēļ parakstītā
lietderīgā slodze un nodrošinātais līmenis var mainīties, nemainoties pamatā esošajam saišu
kopumam. Nekad nerada izņēmumu — vienmēr atgriež statusa objektu; kļūdu `reason` laukā
nekad nav ietverta steka izsekošana.

Ieteikumu saišu kešatmiņu uztur aktuālu divi trigeri, un abi nav atkarīgi no kataloga
24 stundu periodiskuma:

- **Sinhronizācija nolasīšanas laikā** — pēc piekrišanas `GET /api/radar/referrals` izsauc `syncRadarReferrals()`
  iekļauti ikreiz, kad kešatmiņas nav vai tā ir vismaz `REFERRALS_STALE_MS` veca (6 h,
  `shouldSyncReferralsOnRead()`), pirms atbildes sniegšanas. Tas nodrošina, ka fiksētās
  saites ir “vienmēr aktuālas” jau nākamajā informācijas paneļa ielādes reizē, negaidot
  fona taimeri.
- **Plānotāja sānu sinhronizācija** — `radarSchedulerTick()` (`scheduler.ts`) neatkarīgi
  novērtē ieteikumu saišu novecošanu tajā pašā stundas ciklā, kas tiek izmantots katalogam,
  un, kad nepieciešams, izsauc `syncRadarReferrals()`. Tas darbojas neatkarīgi no tā, vai
  katalogam konkrētajā ciklā bija jāatjaunojas, un nekad neietekmē `RadarTickResult` formu
  (tikai labākās iespējas blakusefekts, kura kļūdas tiek apslāpētas).

### Piekļuves funkcija

`src/lib/radar/index.ts` eksportē divas tikai lasāmas piekļuves funkcijas. Tās atgriež tukšus rezultātus,
ja karodziņš ir izslēgts, sinhronizācijai nav piekrišanas vai kešatmiņas nav vai tā nav derīga.

- `getRadarReferrals()` nolasa fiksētās saites un kampaņas no `radar_referrals_cache`
  un validē tās ar `RadarReferralsFeedSchema`. `filterLiveCampaigns()` saglabā kampaņas bez beigu
  datuma un tās, kuru `validUntil` ir nākotnē. Kampaņa pazūd no atbildes tās beigu laikā.
- `getDefaultReferralFor(provider)` → `fixed` ieteikuma saite ar `isDefault: true` šim
  pakalpojumu sniedzējam vai `null`. Tiek skatītas tikai `fixed` saites — kampaņa nekad netiek
  izmantota kā pakalpojumu sniedzēja “noklusējuma” saite.

Faktiskais noteikums “kura ieteikuma saite ir pakalpojumu sniedzēja noklusējuma saite” atrodas
`findDefaultReferral()` (`src/lib/radar/referrals.ts`) — nelielā tīrā funkcijā ar **NEVIENU
DB importu**; to var droši importēt `"use client"` komponentē. `getRadarReferrals`/
`getDefaultReferralFor` (failā `index.ts`) ielādē `@/lib/db/radar` un tādēļ paliek
tikai servera pusē; pakalpojumu sniedzēju informācijas panelis importē `referrals.ts`
tieši, nevis `index.ts`, lai pārlūkprogrammā netiktu iekļauts `better-sqlite3`.

### `GET /api/radar/referrals`

Izmanto tieši tādu pašu vārtejas secību kā ikviens cits Radar maršruts: `RADAR_ENABLED` izslēgts →
`404` (pārbaudīts vispirms, baitu ziņā identiska inerce); nav autentifikācijas → `401`; pretējā gadījumā
aktivizē sinhronizāciju nolasīšanas laikā (skatiet iepriekš), kad kešatmiņa ir novecojusi, un pēc tam
atgriež `200` ar `{ fixed, campaigns, tier }` — `tier` tiek iegūts tieši no (iespējams, tikko
atjaunotās) kešatmiņas rindas un ir tikai informatīvs. Nekad neizmanto plūsmas serveri kā
starpniekserveri — paša maršruta pirmkodā nav `fetch(` izsaukuma;
tīkls tiek izmantots tikai `syncRadarReferrals()` iekšienē, ievērojot to pašu principu
“tikai vietējā kešatmiņa” kā `/api/radar/catalog`.

### Informācijas paneļa saskarne — cilne “Bezmaksas kredīti” vietnē `/dashboard/radar`

Tiek atkārtoti izmantota esošā Radar lapa (`src/app/(dashboard)/dashboard/radar/page.tsx`) kā
otra cilne, nevis jauns maršruts — mazāka maršrutēšanas un i18n virsma funkcijai, kas ir jau
lapā iegūto datu variācija. Pēc izvēles veikšanas ciļņu joslā tiek piedāvātas
**Katalogs** (esošā tabula) un **Bezmaksas kredīti**:

- Kartēm, kuru `requiredAction` sākas ar `Referral link · Prefer no referral?`, blakus
  **Reģistrēties** tiek rādīta **Ieteikuma saite**, bet līdzās tai — **Oficiālā lapa (bez ieteikuma)**.
  Oficiālā saite ir primārā, ja `userBenefit` nav norādīts vai tā vērtība ir `null`. Programmas noteikumiem
  ir sava saite, ja tā ir pieejama.
- Kartēm, kuru darbība sākas ar `No referral ·`, tiek rādīta tikai oficiālā saite. Mantotās
  kartes rāda savus esošos norādījumus un saiti **Saņemt kredītus**.
- Kampaņās tiek rādīts beigu datums, ja tas ir pieejams. Saites tiek atvērtas jaunā cilnē ar `noopener noreferrer`.

### Pakalpojumu sniedzēja galvene

Pakalpojumu sniedzēja nosaukums ir saite uz oficiālo vietni. Ja ir pieejama ieteikuma saite,
`ReferralDisclosure` blakus **Reģistrēties** rāda **Ieteikuma saite**. Oficiālā lapa ir
primārā darbība. Programmas noteikumiem ir sava saite, ja tā ir pieejama.

`ProviderDetailPageClient` nolasa fiksēto sarakstu no `GET /api/radar/referrals`.
Radar ieraksts nodrošina galvenes saites, ja tā `kind` ir `fixo`, `isDefault` vērtība ir `true`,
`referralDisclosureOf(requiredAction)` atgriež `"referral"` un `officialUrl` ir
norādīts. Tā oficiālajam URL un ieteikuma saitei ir priekšroka pār kataloga saitēm.

Ja neviens Radar ieraksts neatbilst kritērijiem, `resolveProviderHeaderLinks()` izmanto kataloga
`website` un neobligāto `referral`. Tas aptver atspējotu Radar, sinhronizāciju bez piekrišanas,
tukšu kešatmiņu un pakalpojumu sniedzēju bez noklusējuma ieteikuma saites.
Mantotās sponsoru saites izmanto kataloga URL.

`ProviderSchema` validē pakalpojumu sniedzēju konstantēs esošo neobligāto `referral` lauku:

- `url` ir HTTPS ieteikuma URL.
- `userBenefitKey` ir atslēga angļu valodas saskarnes ziņojumos vai `null`.
- `termsUrl` ir obligātais HTTPS URL programmas noteikumiem.

---

## Kā pašmitināt plūsmu

Atzarojums vai pašmitinātājs, kas vēlas pilnīgu kontroli pār katalogu, var palaist savu plūsmas
servisu, nemainot klienta kodu:

1. Nodrošiniet `GET /v1/catalog/latest` galapunktu, kas atgriež JSON pamattekstu, kurš atbilst
   `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) — augšējā līmeņa `feed:
"omniroute-radar"`, `schemaVersion: 2`, `version`, `tier`, `providers`, `models`,
   `quirks` un `totals`. Ievērojiet `x-omniroute-radar-schema: 2`; serverim, kas nodrošina pārejas
   saderību, pieprasījumi bez tā pēc noklusējuma jānovirza uz atsevišķi parakstītu v1 artefaktu.
2. Parakstiet precīzos atbildes baitus ar Ed25519 atslēgu pāri un atgrieziet base64
   parakstu atbildes galvenē `x-omniroute-feed-signature`.
3. Iestatiet `RADAR_FEED_URL` uz jauno pamata URL un `RADAR_FEED_PUBKEY` uz atbilstošo
   publisko atslēgu (base64-DER SPKI vai PEM) — skatiet
   [vides mainīgo atsauci](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Kad Radar ekrāni ir iespējoti, aktivizējiet šo funkciju, izmantojot
   `POST /api/radar/settings` (`{ optIn: true }`).

Citas koda izmaiņas nav nepieciešamas — `verifyFeedBytes()` automātiski izmanto šo aizstājēju
(`getFeedPublicKeys()` failā `src/lib/radar/pinnedKeys.ts`), un versiju salīdzināšana,
shēmas validācija un sapludināšanas noteikumi pašmitinātai plūsmai tiek piemēroti identiski.

Ieteikumu saites (skatiet [Ieteikumu saites (bezmaksas kredīti)](#referral-links-free-credits)
iepriekš) ir atsevišķs, neobligāts artefakts: atzarojums, kas nodrošina tikai `/v1/catalog/latest`,
joprojām darbojas pilnvērtīgi — `syncRadarReferrals()` pēc `404` saņemšanas no
`/v1/referrals/latest` pāriet uz `{ status: "error" }`, un kešatmiņa vienkārši paliek tukša, tāpēc
`GET /api/radar/referrals` turpina atgriezt `{ fixed: [], campaigns: [], tier: null }`,
nevis pārtrauc pārējās lapas darbību. Lai piedāvātu arī ieteikumu saites, nodrošiniet
`GET /v1/referrals/latest`, kas atbilst `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`), un parakstiet to ar to pašu Ed25519 atslēgu pāri, ko
kataloga plūsmai.

Akcijas izmanto neobligāto `GET /v1/promotions/latest` artefaktu. Nodrošiniet struktūru, ko pieņem
`parseRadarPromotionsFeed()` failā `src/lib/radar/promotionsSchema.ts`.
Iestatiet atbildes galveni `x-omniroute-feed-tier` uz `live` un parakstiet precīzos baitus ar to pašu
atslēgu.

Intel darbojas tāpat kā neobligāta funkcija. Pašmitinātājs var nodrošināt `GET /v1/intel/latest`,
izmantojot `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`), un parakstīt precīzos baitus ar
koplietojamo Ed25519 atslēgu. `404` no šī galapunkta notīra lokālo Intel kešatmiņu.

---

## Saistītā dokumentācija

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — kļūdu
  atbilžu modelis, ko izmanto `/api/radar/*` maršruti.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` atsauce.

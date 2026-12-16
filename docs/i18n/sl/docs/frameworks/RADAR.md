# Radar Free-Model Catalog (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Vir resnice:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Meja dokazov za gostovano storitev:** tukaj opisana strežniška pravila so bila preverjena
> 2026-09-01 glede namerno zasebnega strežnika Radar pri natančni reviziji
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Ta implementacija ni distribuirana v
> tem repozitoriju OSS; razpoložljivost gostovane storitve ostaja ločeno operativno stanje.

Radar je **izbirni dodatek**, ki na osnovo izdaje prekriva podpisan, sveže pripravljen katalog
brezplačnih modelov (`FREE_MODEL_BUDGETS` v
`open-sse/config/freeModelCatalog.data.ts`). Obstaja zato, ker se okolje brezplačnih paketov
spreminja hitreje kot pogostost izdaj — ponudniki med izdajami dodajajo, zmanjšujejo ali
ukinjajo brezplačne kvote, osnovni katalog pa je mogoče osvežiti le ob izdaji nove različice.

Katalog izdaje je na voljo brez zvezdice GitHub. Radar ob času branja osvežuje omejitve in
stanje ter lahko med izdajami doda na novo odkrite modele. Operaterji lahko modele lokalno
skrijejo in obnovijo. Oglejte si [Pravila združevanja prekrivanja ob času branja](#read-time-overlay-merge-rules).

---

## Stanje dostave

| Področje            | Vedenje odjemalca                                                                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Podpisan katalog    | `RADAR_ENABLED` omogoči Radar. Izrecna vključitev začne strežniške prenose s preverjanjem Ed25519, lokalnim predpomnjenjem in preglasitvami modela ob branju. |
| Referenčne povezave | Ločeno podpisan vir zagotavlja stalne povezave in kampanje po lastnem urniku osveževanja.                                                                     |
| Promocije           | Podpisan vir zagotavlja stran Promocije. Kartice prikazujejo znesek, pogoje, datume in stanje preverjanja.                                                    |
| Intel               | Ločeno podpisan vir zagotavlja razvrstitve, svežino kataloga in premike v katalogu. Stran Radar se poveže z Intelom, ko je predpomnilnik na voljo.            |
| CLI                 | Ukaza `omniroute radar status` in `omniroute radar sync` uporabljata lokalni API.                                                                             |

---

## Bralnik javnih obvestil

Generični bralnik obvestil je ločen od zastavice funkcije Radar. Začetna stran nadzorne plošče in
pregledovalnik dnevnika sprememb pridobita javni `news.json` repozitorija prek navadnega
`GET` na `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Ne pošiljata nobene nastavitve
Radar, poziva, konfiguracije ponudnika, zapisa uporabe ali lokalnega stanja opustitve.

`news.json` uporablja zaprto shemo v2, ki jo implementira `parseNewsPayload()`:

- `schemaVersion: 2` in omejeno zbirko `items[]`;
- stabilne, enolične vrednosti `id` za obvestila;
- izrecni polji `active` in `publishedAt` v obliki ISO;
- zahtevano angleško besedilo z neobveznim lokaliziranim besedilom;
- neobvezne povezave HTTPS brez poverilnic in ikono s seznama dovoljenih;
- izbiro najnovejšega aktivnega obvestila, krajevno nadomestno različico z angleščino in lokalno opustitev po posameznem ID-ju.

Razčlenjevalnik začasno sprejema nekdanjo posamično obliko `{ active, title, message, ... }`, da
se lahko starejše veje preselijo brez nedelujočega pogleda dnevnika sprememb. Neveljavni viri
ostanejo neaktivni. Vnos za zagon Radar je objavljen z `active: false`; sprememba v `true` je ločeno
dejanje izdaje po združitvi in objavi ter ne spremeni `RADAR_ENABLED` ali neodvisne privolitve za
sinhronizacijo vira.

### Resnost in potek veljavnosti (v3, izbirno)

Ko je zastavica funkcije `ANNOUNCEMENT_SEVERITY_ENABLED` vklopljena (privzeto je izklopljena),
bralnik razume tudi predstavitev v3 istega kanala, objavljeno na
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` v `src/shared/utils/releaseNotes.ts`). Ko je
zastavica izklopljena, nadzorna plošča bere samo `news.json`, natanko kot zgoraj, in datoteke v3
nikoli ne zahteva.

`parseSeverityNewsPayload()` preverja zaprto shemo v3:

- `schemaVersion: 3`, ista polja elementov kot pri v2 ter zahtevano polje `severity` z vrednostjo
  `info`, `warning` ali `critical` in neobvezni `expiresAt` (datum-čas ISO, poznejši od
  `publishedAt`);
- vnos `critical` mora vsebovati `expiresAt`; modalno okno, ki bi blokiralo uporabo, ne obstaja,
  kritični vnos pa je poudarjena pasica, ki jo je mogoče opustiti;
- iste omejitve kot pri v2: enolični ID-ji, povezave HTTPS brez poverilnic, ikona s seznama
  dovoljenih in zahtevano angleško besedilo.

Pravila branja (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- zahteva v3 je `GET` brez poverilnic z omejitvijo velikosti v bajtih (64 KiB) in časovno omejitvijo
  (5 s);
- veljaven vir v3 je avtoritativen, tudi če je prazen, zato preklic, objavljen v v3, ne prikaže
  znova vnosa v2; nedosegljiva, prevelika ali neveljavna datoteka v3 se nadomesti z `news.json`;
- v2 in nekdanja posamična oblika ohranita svoje vedenje in se obravnavata kot `info`;
- vnos je viden, dokler velja `publishedAt <= now < expiresAt`; nadzorna plošča ga znova ovrednoti
  ob naslednjem trenutku objave ali poteka veljavnosti (`nextNewsTransitionMs()`), zato časovno
  omejeno obvestilo zapusti odprto stran brez ponovnega nalaganja ali nove zahteve;
- začetna stran prikaže eno obvestilo, razvrščeno po resnosti in nato po datumu, pri čemer preskoči
  ID-je, ki so bili opuščeni (opustitev ostane vezana na posamezni ID); zavihek novic v dnevniku
  sprememb ohrani kronološki vrstni red in pri vsakem vnosu navede njegovo resnost.

Datoteka v3 mora ohraniti iste ID-je in stanje aktivacije kot `news.json` (vnosi Radar ostanejo
`active: false`); to preverja `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Zastavica: `RADAR_ENABLED` (zasloni so privzeto omogočeni; sinhronizacija z izrecno vključitvijo)

Zastavica funkcije `RADAR_ENABLED` privzeto prikaže zaslone Radar
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategorija `policies`,
`defaultValue: "true"`). Za prenose virov je potrebno ločeno soglasje.

**Ko je zastavica izrecno izklopljena:**

- Branja in zapisovanja Radar API-ja vrnejo `404` pred preverjanjem pristnosti, vključno z
  lokalnimi končnimi točkami stanja modela.
- Katalog Radar, kombinacije, ponudbe in strani Intel izvedejo `notFound()`.
  Vodena nastavitev prikaže sporočilo, da je zastavica onemogočena, ko poskuša naložiti ponudnika.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) vrne nespremenjeno osnovo —
  z enakim številom vnosov in enakimi vrednostmi, pri čemer je vsak vnos označen z
  `origin: "baseline"` — ter nikoli ne bere predpomnilnika vira.
- Vsak modul za sinhronizacijo vrne `{ status: "disabled" }`, preden vzpostavi stik s storitvijo vira.

---

## Sinhronizacija podatkov je LOČENA možnost — obljuba glede zasebnosti

Možnost privolitve v sinhronizacijo je shranjena v `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migracija `136_radar_cache_settings.sql`). `syncRadar()` preveri zastavico in privolitev, preden vzpostavi stik s storitvijo virov:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Pred privolitvijo razporejevalnik ostane nedejaven, katalog uporablja osnovo izdaje, bralniki virov pa ne posredujejo predpomnjenih podatkov in metapodatkov.

Ko sta zastavica in privolitev omogočeni, sinhronizacija na strani strežnika prek HTTPS prenese objavljene vire Radar. Zahteva za katalog uporablja `x-omniroute-radar-schema: 2`. Uporabniki lastnega gostovanja lahko objavijo ločeno podpisan artefakt v1 za odjemalce, ki izpustijo glavo sheme.

Storitev virov vidi izvorni IP-naslov. Če avtorizirate [odklepanje Star](#star-unlock), OmniRoute pošlje žeton GitHubu v Radar samo za preverjanje zvezdice. Ob vsaki sinhronizaciji kataloga, promocij, ponudb ali Intel pošlje shranjeno prepustnico, ki vsebuje vaš uporabniški ID in prijavno ime GitHub. Zahtevi za stanje in napotitve ne vsebujeta prepustnice.

Sinhronizacija Radar nikoli ne pošlje pozivov, odgovorov, pogovorov, poverilnic ponudnika, prometa modela, časa delovanja, zakasnitve ali lokalne konfiguracije ponudnika. OmniRoute pred predpomnjenjem vsebine preveri vsak odgovor vira. Glejte [varnostni model](#security-model).

Razporejevalnik približno enkrat na dan preveri katalog, stare ponudbe in Intel. Pri teh virih lahko ujemajoča se različica posodobi `fetchedAt`, ne da bi zamenjala predpomnjeno vsebino. Napotitve in promocije imajo šesturni rok veljavnosti. Napotitve se lahko osvežijo tudi ob branju. Izklop sinhronizacije izbriše podpisane predpomnilnike virov, prepustnico Star in žeton GitHub. Lokalni preglasi modelov se ohranijo.

---

## Pravila dostopa in varnosti, prikazana pred privolitvijo

Neaktivna nadzorna plošča prikazuje pravila dostopa do sinhronizacije in zasebnosti pred gumbom za privolitev. Za pravila dostopa strežnika vira glejte [odklepanje z zvezdico](#star-unlock).
Promocije z datumom konca potečejo ob času, navedenem v viru.

---

## Aktivacija od začetka do konca in vodena nastavitev

1. Odprite `/dashboard/radar` in izberite **Ohrani katalog posodobljen**, ali pa sprejmite
   posodobitve v živo na `/dashboard/free-tiers`. Obe dejanji shranita soglasje z
   `POST /api/radar/settings` in `{ optIn: true }`.
2. Počakajte, da stran sinhronizira katalog, ali izberite **Sinhroniziraj zdaj**, nato pa potrdite prikazano
   različico in čas pridobivanja. Overjeni `GET /api/radar/status` prikaže privolitev
   in stanje predpomnilnika za vsak vir. `POST /api/radar/sync-all` lahko osveži vse vire.
3. Odprite `/dashboard/radar/setup?provider=<provider>` in upoštevajte vodnik za nastavitev ponudnika. Povezavo shranite prek nadzorne plošče ponudnikov, vrnite se v Radar in izberite **Preizkusi povezavo**.
4. Ko so aktivne združljive povezave ponudnikov, odprite `/dashboard/radar/combos`.
   Preglejte predlagano družino in ustvarite kombinacijo.
5. Znova naložite Radar in stran z nastavitvijo ter potrdite, da se privolitev, predpomnjeni katalog in
   povezava s ponudnikom ohranijo.

## Povezava do zasebne skrbniške plošče

`RADAR_ADMIN_URL` neobvezno doda **Radar Admin ↗** neposredno za uporabniško vidnim
elementom Radar v razdelku stranske vrstice Stroški. Privzeta vrednost namerno ne obstaja:
ko spremenljivka ni nastavljena ali je neveljavna, statična stranska vrstica, ukazna paleta in
zaslon za prilagajanje stranske vrstice ne vsebujejo skrbniškega elementa ali zasebnega URL-ja.

Vrednost se razreši na strežniški strani in prek odziva
`GET /api/settings`, preverjenega z avtentikacijo za upravljanje, posreduje samo
avtenticirani seji nadzorne plošče ali zaupanja vrednemu lastniku povratne zanke med lokalnim
zagonom brez prijave. Avtentikacija CLI, notranjih storitev in ključev API z obsegom za
upravljanje te vrednosti ne prejme. Brskalnik odziv pred ustvarjanjem zunanje povezave znova
preveri; povezava se odpre z `noopener noreferrer`.

Uporabite URL tunela HTTPS ali tailneta brez poverilnic. Navadni HTTP je sprejet samo za
posredovanje SSH prek povratne zanke, kot je `http://127.0.0.1:9351`; druge sheme, vdelane
poverilnice, neveljavni URL-ji in oddaljeni cilji HTTP se varno zavrnejo, navigacija pa ostane
onemogočena.

---

## Varnostni model

### Podpis Ed25519 nad natančnimi bajti

Tovor vira je podpisan z Ed25519. `verifyFeedBytes()`
(`src/lib/radar/verify.ts`) preveri podpis nad **natančnimi bajti odgovora**,
prejetimi po omrežju — tovor se pred preverjanjem nikoli ponovno ne serializira, zato ponovno
kodiranje bajt za bajtom ne more tiho razveljaviti ali obiti preverjanja podpisa.
Neuspešno preverjanje (`invalid_signature`) prekine sinhronizacijo, še preden je tovor
razčlenjen ali predpomnjen.

### Pripeti javni ključ + rotacija

Javni ključi za preverjanje so pripeti v `src/lib/radar/pinnedKeys.ts`
(`PINNED_FEED_PUBLIC_KEYS`). Ključ, ki podpisuje danes, je na prvem mestu, za njim pa je že
pripet rezervni ključ brez povezave, zato pri rotaciji ni treba čakati na izdajo odjemalca. Vir
je preverjen, če kateri koli pripeti ključ sprejme njegov podpis. Pri rotaciji se novi podpisni
ključ premakne na začetek, stari pa ostane, dokler ni vsak predpomnjen vir znova podpisan.
`RADAR_FEED_PUBKEY` nadomesti celotno polje, zato razcep ne podeduje rezervnega ključa.

### Prilagoditve okolja, prijazne do razcepov

Dve spremenljivki okolja omogočata, da razcepi in uporabniki z lastnim gostovanjem usmerijo
odjemalca na lasten vir namesto na privzeto storitev OmniRoute — glejte
[Kako gostiti lasten vir](#how-to-self-host-a-feed) spodaj:

| Spremenljivka       | Namen                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| `RADAR_FEED_URL`    | Preglasi osnovni URL vira (privzeto `https://radar.omniroute.online`).                                 |
| `RADAR_FEED_PUBKEY` | Preglasi pripeti javni ključ (base64-DER SPKI ali PEM) in vgrajeno polje nadomesti s tem enim ključem. |

### Spodnja meja različice

`syncRadar()` zavrne preneseni vir, katerega `version` ni strogo novejši od trenutno
predpomnjene različice (`compareVersions()`, primerjava pikčasto zapisanih različic
`YYYY.MM.DD.n`) — `{ status: "stale" }`. To preprečuje, da bi ogrožena ali napačno
konfigurirana končna točka vira odjemalca povrnila na starejši, drugače podpisan tovor.

### Dva datuma in zakaj se ohranjata oba

Predpomnjen vir vsebuje dva različna datuma in prav preprečevanje njune zamenjave je glavni
razlog, da se ohranjata oba:

| Polje         | Izhaja iz           | Odgovarja na                                          |
| ------------- | ------------------- | ----------------------------------------------------- |
| `generatedAt` | podpisano telo vira | kako stari so **podatki**                             |
| `fetchedAt`   | ura te namestitve   | kdaj je ta namestitev nazadnje potrdila predpomnilnik |

Vir, prenesen pred nekaj minutami, lahko vsebuje več tednov stare podatke, zato samo
`fetchedAt` upravljavcu ne more povedati, ali je prekrivna plast svežejša od osnovne plasti,
na kateri temelji. Oba podatka sta shranjena v `radar_feed_cache`, vrnjena prek
`getRadarCatalog().meta` in ločeno poročana prek `GET /api/radar/status`. Vrstica,
predpomnjena, preden je obstajal stolpec `generated_at` (migracija 163), se prebere kot
`null` — neznano ostane neznano, namesto da bi si izposodilo čas prenosa.
`radar_referrals_cache` ima lastni `generated_at` že od migracije 142.

Zgornja spodnja meja različice primerja `version`, ne pa nobenega od datumov.

Nadzorna plošča prikazuje `Last fetched`. Predpomnilnika ponudb in Intel shranjujeta samo
`fetchedAt`, zato njuna vnosa v `GET /api/radar/status` izpuščata `generatedAt`.

### Preverjanje sheme

Preneseni bajti se razčlenijo in preverijo glede na `RadarFeedSchema`
(`src/lib/radar/feedSchema.ts`, shema Zod) **po** preverjanju podpisa. Neujemanje sheme
vrne `{ status: "invalid_schema" }`, predpomnilnik pa ostane nespremenjen. Predpomnjeni
tovor se obrambno znova preveri ob vsakem branju (`getRadarCatalog()`) — poškodovana ali
ročno urejena vrstica predpomnilnika se vrne na osnovno plast, namesto da bi bila posredovana.

### Omejitev velikosti odgovora (10 MB)

`syncRadar()` uveljavlja **trdo omejitev 10 MB** za telo odgovora vira — podpisani
vir je dokument JSON velikosti nekaj KB, zato vse, kar presega to mejo, kaže na napačno
konfiguriran ali zlonameren `RADAR_FEED_URL` (oziroma na nadrejeni strežnik, ki streže
neuporabne podatke), ne pa na veljaven katalog. Uveljavljanje poteka na dveh ravneh:

1. Predhodno preverjanje `Content-Length` preskoči branje telesa v celoti, ko glava že
   navaja vrednost nad omejitvijo.
2. Preverjanje tekočega seštevka med branjem telesa uveljavi omejitev tudi, ko
   `Content-Length` manjka ali podcenjuje dejansko velikost — glavi se nikoli ne zaupa
   samostojno. Združevanje zbranih kosov ohrani natančne bajte, ki so nato potrebni za
   preverjanje podpisa Ed25519.

Prekoračitev omejitve vrne `{ status: "too_large" }` in predpomnilnik ostane nespremenjen,
po enakem nedestruktivnem vzorcu kot pri vseh drugih napakah sinhronizacije
(`invalid_signature`, `invalid_schema`, `stale`).

---

## Ravni: `community` in `live`

Shema kataloga sprejema `community` in `live`. Starejši viri lahko še vedno
zagotavljajo posnetek `community`. Ko je uveljavljanje zvezdic aktivno, zahteva
za vir `live` potrebuje veljavno dovoljenje. Če storitev zahtevo zavrne, ker ni
veljavnega dovoljenja, lahko sinhronizacija vrne `star_required` in ohrani
obstoječi predpomnilnik.

### Kako OmniRoute bere zagotovljeno raven

`syncRadar()` sprejme `community` ali `live` iz odzivne glave
`x-omniroute-feed-tier`. Če glava manjka ali ni veljavna, uporabi polje
`tier` podpisanega telesa. OmniRoute predpomni razrešeno vrednost in jo prikaže
na nadzorni plošči.

## Odklep z zvezdico

Vir poroča `GET /health` z vrednostjo `starGate`, ki vsebuje `mode` (`off` ali `enforce`) in
`enforceAfter` (časovni žig ali `null`). Vrata so trenutno `off`. Dostop se spremeni
le, ko strežnik vira nastavi `mode` na `enforce` in je dosežen morebitni časovni žig
`enforceAfter`. Če je `enforceAfter` nastavljen na `null`, se uveljavljanje začne takoj.

Ko se uveljavljanje začne, posodobitve kataloga v živo, promocije, ponudbe in Intel
zahtevajo zvezdico na [skladišču OmniRoute na GitHubu](https://github.com/cheaper-inference/OmniRoute).
Javne strani, skupno število elementov v katalogu in metodologija, priporočila ter
zdravje vira so dostopni brez zvezdice. Katalog izdaj ostane prav tako na voljo. Usmerjanje,
`/v1/models` in `auto` uporabljajo katalog izdaj.

### Avtorizacija in preverjanje

1. Ko se prikaže kartica za odklep, na nadzorni plošči Radar ali Free Tiers izberite **Odkleni z GitHubom**. V terminalu zaženite `omniroute radar star`.
2. Vnesite prikazano kodo na [github.com/login/device](https://github.com/login/device)
   in avtorizirajte napravo. GitHubov tok za naprave ne zahteva obsegov OAuth.
3. OmniRoute pošlje žeton strežniku vira Radar. Radar preveri vašo zvezdico in vrne podpisano dovoljenje. Nadzorna plošča znova poskusi sinhronizacijo, ko je preverjanje uspešno in je sinhronizacija omogočena. Če Radar zvezdice ne najde, jo dodajte repozitoriju in izberite **Preveri znova** ali uporabite `--recheck`, da znova uporabite shranjeni žeton.

OmniRoute kliče `POST https://github.com/login/device/code`, da zahteva kodo, in
`POST https://github.com/login/oauth/access_token`, da pridobi žeton. Radar
preverjanje zvezdice repozitorija izvede na svojem strežniku vira. Med sinhronizacijo
OmniRoute poskuša obnoviti dovoljenje, ko se približuje njegova veljavnost ali ko vir
poroča, da je potekla.

### Shranjevanje in odstranitev

OmniRoute shranjuje dovoljenje, GitHubov žeton, prijavo in potek veljavnosti dovoljenja v lokalno
tabelo SQLite `radar_settings`. Ko je konfiguriran
`STORAGE_ENCRYPTION_KEY`, dovoljenje in žeton šifrira pri shranjevanju. Brez tega ključa
ju shranjuje kot nešifrirano besedilo. Strežnik vira žetona ali dovoljenja ne shranjuje trajno.

Če želite odstraniti avtorizacijo, zaženite `omniroute radar star --forget` ali pošljite
avtenticiran `DELETE /api/radar/star` na nadzorno ploščo. Oboje izbriše shranjeno
dovoljenje in žeton ter prijavo in potek veljavnosti dovoljenja. Tudi izklop sinhronizacije Radar
jih izbriše.

### Možnosti CLI

| Možnost     | Delovanje                                                 |
| ----------- | --------------------------------------------------------- |
| `--status`  | Prikaže trenutno stanje odklepa.                          |
| `--forget`  | Izbriše lokalno avtorizacijo.                             |
| `--recheck` | Znova preveri zvezdico s shranjenim žetonom.              |
| `--json`    | Zapiše rezultat kot JSON. Poziv naprave pošlje na stderr. |

Pri vsakem klicu uporabite eno od možnosti `--status`, `--forget` ali `--recheck`. `--json` lahko
kombinirate s katero koli od njih.

### Lokalne poti nadzorne plošče

Te poti zahtevajo preverjanje pristnosti in omogočeno zastavico `RADAR_ENABLED`.

| Metoda   | Pot                       | Delovanje                                            |
| -------- | ------------------------- | ---------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Začne avtorizacijo naprave in vrne uporabniško kodo. |
| `POST`   | `/api/radar/star/poll`    | Preveri avtorizacijo in zvezdico.                    |
| `POST`   | `/api/radar/star/recheck` | Preveri zvezdico z uporabo shranjenega žetona.       |
| `DELETE` | `/api/radar/star`         | Izbriše shranjeno avtorizacijo.                      |

---

## Pravila združevanja prekrivanja ob branju

`applyFeed()` (`src/lib/radar/applyFeed.ts`) združi predpomnjeni vir **čez**
statično osnovo **ob branju**, znotraj `getRadarCatalog()`. Osnovno polje
(`FREE_MODEL_BUDGETS`) se nikoli ne spremeni — ob vsakem klicu se na novo izračuna
`MergedEntry[]`.

Štiri pravila po vrstnem redu prednosti:

1. **Vir nikoli ne prepiše lokalne preglasitve.** Za posamezno polje: če je upravljavec prilagodil polje vnosa (zemljevid `localOverrides`, katerega ključ je `provider:modelId`), se vrednost vira za to določeno polje preskoči — zmaga vrednost upravljavca.
2. **`enabled: false` onemogoči vnos z navedbo izvora.** Vnos vira, ki vnos izklopi, v združenem rezultatu nastavi `enabled: false` in `disabledBy: "radar"`, tako da lahko uporabniški vmesnik pojasni, _zakaj_ je vnos prešel iz razpoložljivega v onemogočenega.
3. **Vnos, ki ga je dodal uporabnik in ga ni v viru, ostane nespremenjen.** Vnosi, ki obstajajo samo v osnovi (ali so bili dodani lokalno) in nimajo ustreznega vnosa v viru, se posredujejo naprej nespremenjeni.
4. **Vnos s tombstonom se nikoli ne oživi.** Če je upravljavec vnos izrecno izbrisal (množica `tombstones`), ga vnovična dodaja `provider:modelId` v poznejši različici ne povrne.

Urejljiva polja in tombstoni se shranjujejo v
`radar_local_model_state` (migracija `153_radar_local_model_state.sql`). Javni adapter DB
(`src/lib/db/radar.ts`) te vrstice pretvori v zemljevid `localOverrides` in množico
`tombstones`, ki ju uporablja `applyFeed()`; produkcijski `getRadarCatalog()` naloži to stanje
po uspešnem preverjanju zastavice, predpomnilnika in sheme. Upravljavec lahko ureja samo
`displayName` in `enabled`. Identitete ponudnika/modela, izvor vira, kvota, zmožnosti, pogoji uporabe,
podatki za nastavitev in drugi podatki se prek tega vmesnika ne morejo zapisovati.

Nadzorna plošča omogoča štiri lokalna dejanja:

- **Uredi** spremeni lokalno prikazno ime in stanje omogočenosti.
- **Ponastavi lokalne spremembe** počisti obe urejljivi polji, ne da bi spremenil tombston.
- **Skrij** ustvari tombston, zato poznejše posodobitve vira ne morejo znova ustvariti vrstice.
- **Obnovi** odstrani tombston; morebitna ločeno shranjena preglasitev ostane v veljavi.

Vrednost vira `enabled: false` ostaja varnostna izjema: ima prednost pred zastarelo lokalno
vrednostjo `enabled: true`, združeni vnos ostane onemogočen in zabeleži
`disabledBy: "radar"`.

Objave kataloga uporabljajo `schemaVersion: 2`. `contextWindow` in vsak od polj `tools`, `vision` in
`thinking` so neodvisno tipa `number | null` / `boolean | null`: `null` pomeni neznano, medtem ko
`false` pomeni, da uradni vir ponudnika, potrjen z D16, izrecno navaja, da zmožnost ni prisotna.
Zastavice notranjega registra OmniRoute/specifikacije modela se nikoli neposredno ne promovirajo v dejstva vira. Odjemalec
še vedno sprejema posnetke v1; ker je stari graditelj uporabljal `false` kot označbo odsotnosti,
se vrednost v1 `false` normalizira v neznano, medtem ko vrednost v1 `true` ostane dejstvo. Neznane različice sheme se obravnavajo varno z zavrnitvijo, zadnji veljavni predpomnilnik pa ostane na voljo. Vsak model v2 z nepraznim kontekstom/zmožnostjo mora vsebovati
`metadataEvidenceUrls[]` brez poverilnic in s HTTPS; sicer preverjanje sheme ne uspe in predpomnilnik
ni zamenjan. Tabela kataloga vsa tri stanja prikazuje kot `✓`, `✕` in `?`.

### Vodene kombinacije in dostop MCP

Potrjene vrednosti `familyId` se ohranijo pri prekrivanju ob branju in usmerjajo čisti modul
`buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Družina je predlagana
samo, če imata vsaj dva različna ponudnika aktivne povezave in izpostavljata točen kurirani ID modela.
Onemogočeni modeli, neaktivni ponudniki, manjkajoči ID-ji modelov, enočlanske družine in dvoumna ujemanja
vzdevkov/predpon se obravnavajo varno z zavrnitvijo. Predlogi uporabljajo obstoječo strategijo `priority`,
pri čemer je najprej razvrščen največji ponavljajoči se mesečni proračun; uporabniški vmesnik jih ustvari samo prek
`POST /api/combos`.

Vodeni uporabniški vmesnik je na `/dashboard/radar/combos`. Bere samo lokalni končni točki
`GET /api/radar/catalog` in `GET /api/combos/builder/options`. Nikoli ne sproži sinhronizacije Radar,
ne bere poverilnic ponudnikov in ne zapisuje neposredno v zbirko podatkov kombinacij.

Odjemalci MCP lahko preberejo isto lokalno projekcijo z `omniroute_radar_catalog` (`read:radar`). Izbirna filtra
`provider`, `familyId` in `enabledOnly` se ovrednotijo po enem lokalnem branju
`GET /api/radar/catalog`. Njegov zaprt izhod vključuje metapodatke kataloga ter ponudnika/model,
prikazno ime, `familyId`, kvoto, zmožnosti, stanje omogočenosti, izvor in `disabledBy`; URL-ji za nastavitev,
koraki, povezave, e-poštni naslovi, ključi in podatki o priporočilih se nikoli ne vrnejo. To orodje je
samo za branje in nikoli ne pokliče `/api/radar/sync`.
Ko je predpomnjeni vir starejši od nameščenega kataloga, je `meta.olderThanRelease` nastavljen na `true` in
orodje vrne modele iz nameščenega kataloga z upoštevanimi lokalnimi preglasitvami in tombstoni.

### Oznake izvora

Vsak združeni vnos vsebuje polje `origin`, ki ga uporabniški vmesnik prikaže kot značko:

- `"baseline"` — nespremenjeno iz statičnega kataloga izdaje.
- `"radar"` — eno ali več polj je bilo osveženih iz vira.
- `"local"` — upravljavec ima za ta vnos vsaj eno lokalno preglasitev (lokalne
  preglasitve imajo vedno prednost pred virom v skladu s 1. pravilom, ne glede na to, kaj navaja vir).

---

## Lokalne površine — nikoli posrednik za vire

Spodnje družine lokalnih poti Radar podpirajo uporabniški vmesnik v `src/app/api/radar/`:

| Route                                 | Method | Purpose                                                                                                                                |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Vrne združeni katalog (`getRadarCatalog()`) iz lokalnega predpomnilnika.                                                               |
| `/api/radar/sync`                     | POST   | Na strani strežnika sproži `syncRadar()`; vrne nastalo stanje.                                                                         |
| `/api/radar/settings`                 | GET    | Vrne `{ optIn }`.                                                                                                                      |
| `/api/radar/settings`                 | POST   | Nastavi privolitev iz `{ optIn: boolean }`.                                                                                            |
| `/api/radar/referrals`                | GET    | Vrne `{ fixed, campaigns, tier }` iz lokalnega predpomnilnika — glejte [Povezave za priporočila](#referral-links-free-credits) spodaj. |
| `/api/radar/promotions`               | GET    | Vrne `{ promotions, meta }` iz lokalnega predpomnilnika promocij.                                                                      |
| `/api/radar/promotions/sync`          | POST   | Na strani strežnika zažene `syncRadarPromotions()`, ko je uporabnik privolil.                                                          |
| `/api/radar/promotions/{id}/feedback` | POST   | Pošlje anonimni glas `works` ali `ended`, ko je uporabnik privolil v sinhronizacijo Radar.                                             |
| `/api/radar/offers`                   | GET    | Vrne aktivne vnose iz starega predpomnilnika ponudb.                                                                                   |
| `/api/radar/offers/sync`              | POST   | Na strani strežnika zažene `syncRadarOffers()`, ko je uporabnik privolil.                                                              |
| `/api/radar/intel`                    | GET    | Vrne preverjene lokalne podatke Intel in metapodatke njihovega predpomnilnika.                                                         |
| `/api/radar/intel/sync`               | POST   | Na strani strežnika sproži `syncRadarIntel()`, ko je uporabnik privolil.                                                               |
| `/api/radar/status`                   | GET    | Vrne stanje lokalnih nastavitev/predpomnilnika samo za branje za katalog, priporočila, ponudbe in Intel, brez skrivnosti.              |
| `/api/radar/sync-all`                 | POST   | Na strani strežnika izvede sinhronizacijo kataloga, priporočil, starih ponudb, promocij in Intel. Vrne stanje za vsak vir.             |
| `/api/radar/local-model-state`        | GET    | Izpiše shranjene preglasitve in oznake tombstone za kontrolnike za urejanje/obnovitev.                                                 |
| `/api/radar/local-model-state`        | PATCH  | Nastavi ali počisti preverjeni polji preglasitve `displayName`/`enabled`.                                                              |
| `/api/radar/local-model-state`        | PUT    | Ustvari ali odstrani oznako tombstone z `{ provider, modelId, tombstoned }`.                                                           |
| `/api/radar/local-model-state`        | DELETE | Počisti urejana polja preglasitve, pri tem pa ohrani morebitno oznako tombstone.                                                       |

Brskalnik komunicira z lokalnim strežnikom OmniRoute. Prenosi virov se izvajajo na strani strežnika v
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` in
`intelSync.ts`.

Vse končne točke Radar vrnejo `404`, ko je `RADAR_ENABLED` izklopljen (glejte
[Zastavica](#flag-radar_enabled-default-off) zgoraj), napake na poteh pa usmerijo prek
`buildErrorBody()`/`sanitizeErrorMessage()` v skladu s pravilom za
sanitizacijo napak za celotno skladišče
(`docs/security/ERROR_SANITIZATION.md`).

### Preverjanje pristnosti

Vse končne točke Radar zahtevajo preverjanje pristnosti prek `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — piškotek seje nadzorne plošče ali ključ API z obsegom upravljanja, enaka zaščita, ki varuje preostali del `/api/settings/*`. Preverjanje
`404`, ko je zastavica izklopljena, se vedno izvede **pred** preverjanjem pristnosti, zato namestitev z izklopljenim `RADAR_ENABLED`
ostane bajtno enaka (brez poziva za preverjanje pristnosti samo zato, da bi izvedeli, da površina ne obstaja);
ko je zastavica vklopljena, nepreverjena zahteva prejme `401` pred vsakim branjem ali zapisom v zbirko podatkov.

`GET /api/free-tier/summary` streže katalog brezplačne ravni, ki ga uporablja nadzorna plošča.
Trenutna prekrivna plast Radar je na voljo vsakemu klicatelju. Katalog izdaje služi kot
rezerva, ko trenutna prekrivna plast ni na voljo.
Obstoječa skupna števila in `perModel` upoštevajo `?excludeTosAvoid=1`. Uporaba primerka
in preostali žetoni so na voljo samo po preverjanju pristnosti.

- `source` podaja `kind` kataloga (`release` ali `radar`), `version`,
  `generatedAt` in `servedAt` v UTC. Pri izdaji je `version` `null`, `generatedAt`
  pa datum uredniškega pregleda kataloga izdaje.
- `realTokens` šteje upravičene ponavljajoče se tokene, pri čemer se vsaka skupna kvota
  šteje enkrat, vnosi ToS-`avoid` pa so izključeni. `socialGatedTokens` poroča o ločenem skupnem številu
  tokenov za družbenimi omejitvami. Obe vrednosti uporabljata streženi katalog in uporabljata javna pravila za
  naslovne podatke ne glede na filter poizvedbe.
- `rowSum` vsebuje metodo `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` in `retiredShare`. Ponavljajoče se kvote seštevajo po vrsticah,
  vključno z upravičenimi končanimi ponudbami. `rowSumSource` določa vir ali izračun izdaje.
  Če metoda vira manjka ali ni podprta, se uporabi izračun izdaje. Odjemalci
  naj vsoto vrstic prikažejo poleg `realTokens` samo, kadar se `rowSumSource`
  ujema z `source.kind`.
- `priceReference` je `{ yearlyUsd, lifetimeUsd, checkedAt }`, kadar streženi vir Radar
  vključuje veljavno referenco. Sicer je `null`. `checkedAt` uporablja obliko
  `YYYY-MM-DD`.
- Vsaka vrstica `perModel` vključuje `inRelease` za članstvo v dobavljenem katalogu brezplačnih modelov
  in `routable` za članstvo ponudnika v lokalnem registru.
- `activePromotions` poroča `{ tokens, count, nextExpiry, asOf }` iz lokalnega predpomnilnika
  promocij. Je `null`, kadar je Radar onemogočen ali predpomnilnik ni na voljo.
  Pravila upravičenosti so navedena pod [Promocije](#promotions).

### Kako poslati namig o promociji

Uporabite [obrazec za namige o promocijah Radar na GitHubu](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml),
da nas obvestite o ponudbi ponudnika. Vnesite ime ponudnika, povezavo do ponudbe na njegovem spletnem mestu in
kaj ponudba vključuje. Če ponudnik nima strani s ponudbo, navedite povezavo do njegove domače strani in v podrobnostih
pojasnite, kje ste videli ponudbo.

Če poznate datum konca, ga dodajte, prav tako pa navedite, kje ste videli ponudbo, in ločeno izvorno povezavo, če
jo imate. Izpolnite obe potrditvi. Potrditveno polje za nagrado ni obvezno.
Polji za referenčno povezavo in pogoje referenčnega programa sta neobvezni in javni.

Oseba preveri vsak namig, preden je katera koli ponudba objavljena.

### Pravila kluba ponudb

1. Objava je namig, ne dokaz. Vsako ponudbo preverimo, preden jo uvrstimo na seznam. Če jo najdemo na lastnem spletnem mestu ponudnika, dobi oznako »Preverjeno« in datum, ko smo jo preverili. Če je tam ne moremo najti, je še vedno lahko uvrščena na seznam, vendar označena kot nepreverjena.
2. Kaj je vključeno: dobroimetja ob registraciji, ponavljajoča se dobroimetja, časovno omejene promocije, modeli, ki so omejen čas brezplačni, bonusi iz uradnega referenčnega programa ponudnika in ponudbe, ki smo jih izpogajali sami.
3. Kaj ni nikoli vključeno: kode tretjih oseb, deljeni ključi, skrajšane povezave, povezave zunaj domene ponudnika, triki z več računi, obvodi obračunavanja, ponudbe »povežite svojo denarnico« in kar koli, kar zahteva programsko opremo tretjih oseb. Samo prave ponudbe. Brez trikov.
4. Nekatere povezave so referenčne povezave. Večina je naših. Če predlagate ponudbo, ki jo odobrimo, in skupaj z njo pošljete svojo referenčno povezavo, vašo povezavo prikažemo pri tej ponudbi 7 dni, če pogoji programa dovoljujejo javno objavo. Po tem se ponudba vrne na našo povezavo ali na uradno stran. Pri vsaki referenčni povezavi je poleg gumba navedeno »Referenčna povezava«, ob njej pa je tudi uradna povezava. Navajamo samo referenčne programe, katerih pogoji dovoljujejo javno objavo.
5. Promocije ne spreminjajo naših številk brezplačnih tokenov. Ko je promocija aktivna, se prikaže kot označen dodatek k uradnemu številu in izgine, ko se promocija konča. K temu dodatku se štejejo samo promocije, ki jih ponudnik navaja v tokenih. Dobropisi v dolarjih ostanejo izraženi v dolarjih.
6. Boti samo iščejo ponudbe. Vsako ponudbo odobri oseba, eno za drugo. Bot odstrani ponudbo samo, ko poteče ali ko stran, ki smo jo preverili, dvakrat zapored ni dosegljiva.
7. Privzeto ne hranimo imena, uporabniškega imena ali besedila osebe, ki je poslala namig. Želite nagrado? Označite polje v obrazcu za namig, dodajte svojo referenčno povezavo ali oboje. Prva oseba, ki pošlje ponudbo, za katero se izkaže, da je veljavna, prejme nagrado, ko ponudba začne veljati. Referenčna povezava, ki jo pošljete, ostane pri ponudbi 7 dni (glejte 4. točko), vse, kar program izplača za registracije prek nje, pa prejmete vi. Obe referenčni polji sta javni, tako kot preostanek prijave.
8. Kdor koli lahko ponudbo označi z »Deluje« ali »Končano«. Števci se prikažejo na kartici in se ponastavijo vsakič, ko ponudbo znova preverimo. Tri ali več glasov »Končano«, ki jih je več kot glasov »Deluje«, ponudbo premaknejo na začetek naših preverjanj in dodajo opombo »Preverjamo«. Glasovi nikoli ne odstranijo ponudbe. Ne shranjujemo podatkov o tem, kdo je glasoval. Glas ohrani samo zamegljeni ID, omejitev proti zlorabam pa 10 minut hrani zamegljeno obliko vašega naslova IP.

## Promocije

Odprite **Promocije** v Radaru, da si ogledate ponudbe iz podpisanega vira
`GET /v1/promotions/latest`. Stran nadzorne plošče je `/dashboard/radar/offers`. Po preteku
časa konca skrije vnose in prikaže začetne ter končne datume, kadar jih vir posreduje.

Vsaka kartica vsebuje pogoje, vključno z omejitvami, kot sta zahtevana kartica ali telefonska številka.
Ponudbe, ki so na voljo samo znotraj orodja ponudnika, imajo značko **Samo znotraj orodja**.
Kartice na podlagi vrednosti `verified` prikazujejo **Preverjeno na strani ponudnika** ali **Ni preverjeno**.
Datum preverjanja je prikazan ločeno za besedilom **Preverjeno na strani ponudnika dne** ali
**Ročno preverjeno dne**, odvisno od načina preverjanja.
Dobropisi, navedeni v dolarjih, so prikazani v dolarjih.
Ko ima kartica referenčno povezavo, je ob možnosti **Registracija** prikazana možnost **Referenčna povezava**.
Povezava **Uradna stran (brez priporočilne povezave)** je prikazana poleg nje.

Brskalnik za nalaganje lokalnega predpomnilnika bere `GET /api/radar/promotions`. Osvežitev lahko zahteva prek
`POST /api/radar/promotions/sync`. `syncRadarPromotions()` po privolitvi prenese vir ter pred razčlenjevanjem in predpomnjenjem vsebine preveri podpis.
Urnik osvežuje predpomnilnik promocij vsako uro, ko je ta star najmanj šest ur.
Različica vira, ki je enaka trenutni, posodobi čas pridobivanja. Neuspešna osvežitev pusti predpomnilnik na voljo.

`GET /api/free-tier/summary` aktivne promocije ločeno šteje v `activePromotions`.
Ponudba izpolnjuje pogoje, če se je že začela, ima prihodnji končni datum, zagotavlja žetone API-ja in nima omejitev.
Vsota vključuje dnevne, mesečne in enkratne količine žetonov. Dnevne količine uporabljajo 30 dni.
Za vsakega ponudnika vsota upošteva največjo upravičeno količino. Upravičena sta lahko oba stanja preverjanja.
Ponavljajoči se znesek, `rowSum` in `socialGatedTokens` se izračunajo iz kataloga brezplačne ravni.

---

## Radar Intel, značka podpornika in CLI

Intel je podpisan artefakt na `GET /v1/intel/latest`. Zaprta shema `RadarIntelFeedSchema` sprejema
samo lestvice ELO v lasti Radarja, ki jih zasebni kurator izpelje iz potrjenih primerjav, ter dejanske
razlike v starosti/številu kataloga, izpeljane iz podpisanih posnetkov kataloga. Metodologija je določena
z začetno oceno 1000 in K=32. Prazna lestvica je veljavna, kadar ni bila potrjena nobena primerjava;
odjemalec je nikoli ne ustvari sam.

`syncRadarIntel()` po privolitvi prenese javni vir in pred preverjanjem sheme z Ed25519 preveri natančne
bajte odgovora. Novejša različica nadomesti lokalni posnetek, enaka različica pa posodobi samo čas
pridobivanja. Nadrejena napaka `404` vrne `{ status: "unpublished" }` in izbriše predpomnilnik Intel.
Druge napake HTTP ohranijo predpomnilnik. Glavna stran Radarja prikaže povezavo Intel, ko lokalno stanje
poroča, da je predpomnilnik na voljo. Neposredno odpiranje `/dashboard/radar/intel` prikaže prazno stanje,
ko posnetek ni na voljo.

Značka `radar-supporter` prepoznava zgodnje podpornike Radarja. Obstoječe podelitve ostanejo zabeležene.
Sinhronizacija Radarja značke ne podeljuje več.

CLI ponuja `omniroute radar status` in `omniroute radar sync`. Oba komunicirata z lokalnim API-jem
OmniRoute. `status` prebere `GET /api/radar/status`. `sync` pošlje eno zahtevo
`POST /api/radar/sync-all` in izpiše rezultat za vsak vir.

---

## Referenčne povezave (brezplačni krediti)

Radar sinhronizira referenčne povezave iz samostojnega vira `GET /v1/referrals/latest`
po lastnem urniku. Vir je odprt brez zvezdice GitHub.

```ts
// Telo odgovora GET /v1/referrals/latest (podpisano z Ed25519, isti pripeti ključ kot
// pri viru kataloga):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministično: max(updatedAt) prek referenčnih
                                  // povezav, zato dve enaki zahtevi ustvarita povsem
                                  // enake podpisane bajte/podpis
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure razširja RadarReferral z neobveznimi polji razkritij.
```

Telo ne vsebuje polja `tier`. Glava odgovora `x-omniroute-feed-tier` je vir za
streženo raven
(`referralsSync.ts::syncRadarReferrals`); manjkajoča ali neprepoznana glava se
poslabša v `"community"`, kar je predpostavka z najmanjšimi privilegiji.
`RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) preveri celotno telo. Oba seznama uporabljata
`RadarReferralWithDisclosureSchema`, ki razširja `RadarReferralSchema` z neobveznimi
polji `officialUrl`, `userBenefit`, `projectBenefit` in `termsUrl`. Razčlenjevalnik
prezre neveljavno neobvezno polje in ohrani preostanek vnosa. Vsak URL referenčne
povezave mora uporabljati HTTPS.

STARO polje `referrals`, vdelano v katalog `RadarFeedSchema` (`feedSchema.ts`), se
ohranja zaradi združljivosti za nazaj z že predpomnjenimi viri kataloga, vendar ga
`getRadarReferrals()` ne bere več — glejte [Dostopnik](#accessor) spodaj.

### Sinhronizacija

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) je EDINI modul, ki za
referenčne povezave dostopa do omrežja, in natančno posnema pogodbo
`syncRadar()`: zastavica izklopljena → `disabled`; privolitev false → `opt_out`;
prenese `${RADAR_FEED_URL}/v1/referrals/latest`
(iste preglasitve razcepov `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` kot pri katalogu),
preveri podpis Ed25519 nad natančnimi bajti odgovora (`verifyFeedBytes`), preveri
veljavnost glede na `RadarReferralsFeedSchema` in predpomni v tabelo
`radar_referrals_cache` (migracija `142_radar_referrals_cache.sql`) — tabelo, ki je
povsem ločena od kataloškega `radar_feed_cache`. Omejitev odgovora na 10 MB in
spodnja meja `generatedAt` zavrneta dohodni vir, ki je starejši od predpomnjenega,
s čimer preprečita ponovitev starejšega podpisanega artefakta. Enak časovni žig je
sprejet: strežnik namerno dodeli različici referenčnih povezav skupnosti in
različici v živo enak deterministični `generatedAt`, zato se lahko podpisani
tovor in strežena raven spremenita, ne da bi se spremenil osnovni nabor povezav.
Nikoli ne sproži izjeme — vedno vrne predmet stanja; napake v polju `reason` nikoli
ne vsebujejo sledi sklada.

Dva sprožilca skrbita, da je predpomnilnik referenčnih povezav ažuren, in sta
neodvisna od lastne 24-urne kadence kataloga:

- **Sinhronizacija ob branju** — po privolitvi `GET /api/radar/referrals` pokliče
  `syncRadarReferrals()` v vrstici, kadar predpomnilnik manjka ali je star vsaj
  `REFERRALS_STALE_MS` (6 h, `shouldSyncReferralsOnRead()`), preden postreže odgovor.
  Tako so fiksne povezave »vedno aktualne« že ob naslednjem nalaganju nadzorne plošče,
  brez čakanja na časovnik v ozadju.
- **Stranska sinhronizacija razporejevalnika** — `radarSchedulerTick()`
  (`scheduler.ts`) neodvisno preverja zastarelost referenčnih povezav ob isti urni
  kljukici, ki se uporablja za katalog, in po potrebi pokliče
  `syncRadarReferrals()`. To se izvede ne glede na to, ali je bil katalog v tej
  kljukici na vrsti, in nikoli ne vpliva na obliko `RadarTickResult` (le najboljši
  stranski učinek, ob napaki se ta pogoltne).

### Dostopnik

`src/lib/radar/index.ts` izvaža dva dostopnika samo za branje. Ko je zastavica
izklopljena, sinhronizacija nima privolitve ali predpomnilnik manjka oziroma je
neveljaven, vrneta prazne rezultate.

- `getRadarReferrals()` bere fiksne povezave in kampanje iz
  `radar_referrals_cache` ter jih preveri z `RadarReferralsFeedSchema`.
  `filterLiveCampaigns()` ohrani kampanje brez končnega datuma in tiste, katerih
  `validUntil` je v prihodnosti. Kampanja se ob času svojega konca odstrani iz
  odgovora.
- `getDefaultReferralFor(provider)` → referenčna povezava `fixed` z
  `isDefault: true` za tega ponudnika ali `null`. Upošteva samo `fixed` — kampanja
  se nikoli ne uporabi kot »privzeta« povezava ponudnika.

Dejansko pravilo »katera referenčna povezava je privzeta za ponudnika« je v
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), majhni čisti funkciji
**brez uvoza DB** — varno jo je uvoziti v komponento `"use client"`.
`getRadarReferrals`/`getDefaultReferralFor` (v `index.ts`) uvažata
`@/lib/db/radar` in zato ostajata samo na strežniku; nadzorna plošča ponudnikov
uvaža `referrals.ts` neposredno namesto `index.ts` (glejte spodaj), da se prepreči
vključitev `better-sqlite3` v brskalnik.

### `GET /api/radar/referrals`

Upošteva povsem enak vrstni red preverjanja kot vse druge poti Radar:
`RADAR_ENABLED` izklopljen → `404` (preverjeno najprej, inercija, enaka po bajtih);
nepreverjen uporabnik → `401`; sicer sproži sinhronizacijo ob branju (glejte zgoraj),
ko je predpomnilnik zastarel, nato vrne `200` z
`{ fixed, campaigns, tier }` — `tier` prihaja neposredno iz (morda pravkar
osvežene) vrstice predpomnilnika in je zgolj informativen. Nikoli ne posreduje vira
neposredno iz strežnika — izvorna koda same poti ne vsebuje klica `fetch(`;
omrežni dostop se zgodi izključno znotraj `syncRadarReferrals()`, po enakem načelu
uporabe samo lokalnega predpomnilnika kot pri `/api/radar/catalog`.

### Uporabniški vmesnik nadzorne plošče — zavihek »Brezplačni krediti« na `/dashboard/radar`

Uporablja obstoječo stran Radar (`src/app/(dashboard)/dashboard/radar/page.tsx`) kot
drugi zavihek namesto nove poti — manjša površina za usmerjanje in i18n pri
funkcionalnosti, ki je različica podatkov, ki jih stran že pridobiva. Po privolitvi
vrstica zavihkov ponuja **Katalog** (obstoječo tabelo) in **Brezplačni krediti**:

- Kartice, pri katerih se `requiredAction` začne z `Referral link · Prefer no referral?`, prikazujejo
  **Napotitvena povezava** ob možnosti **Prijava**, poleg nje pa še **Uradna stran (brez napotitve)**.
  Uradna povezava je primarno dejanje, kadar `userBenefit` ni prisoten ali je `null`. Pogoji programa
  imajo svojo povezavo, kadar je na voljo.
- Kartice, pri katerih se dejanje začne z `No referral ·`, prikazujejo samo uradno povezavo. Starejše
  kartice prikazujejo obstoječa navodila in povezavo **Prevzem dobroimetja**.
- Kampanje prikazujejo končni datum, kadar je na voljo. Povezave se odprejo v novem zavihku z možnostjo `noopener noreferrer`.

### Glava ponudnika

Ime ponudnika je povezano z uradnim spletnim mestom. Kadar je na voljo napotitev,
`ReferralDisclosure` prikazuje **Napotitvena povezava** ob možnosti **Prijava**. Uradna stran
je primarno dejanje. Pogoji programa imajo svojo povezavo, kadar je na voljo.

`ProviderDetailPageClient` bere fiksni seznam iz `GET /api/radar/referrals`.
Vnos Radarja zagotavlja povezave v glavi, kadar je njegov `kind` `fixo`, je `isDefault` nastavljen na true,
`referralDisclosureOf(requiredAction)` vrne `"referral"` in je `officialUrl` prisoten.
Njegov uradni URL in napotitev imata prednost pred povezavami iz kataloga.

Če noben vnos Radarja ne izpolnjuje pogojev, `resolveProviderHeaderLinks()` uporabi katalogski
`website` in izbirni `referral`. To zajema onemogočen Radar, sinhronizacijo brez soglasja, prazen predpomnilnik
in ponudnika brez privzete napotitve. Starejše sponzorske povezave uporabljajo URL iz kataloga.

`ProviderSchema` preverja izbirno polje `referral` v konstantah ponudnikov:

- `url` je HTTPS-URL napotitve.
- `userBenefitKey` je ključ v angleških sporočilih uporabniškega vmesnika ali `null`.
- `termsUrl` je zahtevani HTTPS-URL pogojev programa.

## Kako sami gostiti vir

Razcep ali samostojni gostitelj, ki želi popoln nadzor nad katalogom, lahko zažene lastno
storitev vira, ne da bi posegal v kodo odjemalca:

1. Strežite končno točko `GET /v1/catalog/latest`, ki vrača telo JSON, skladno s
   `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) — vrhnje ravni `feed:
"omniroute-radar"`, `schemaVersion: 2`, `version`, `tier`, `providers`, `models`,
   `quirks` in `totals`. Upoštevajte `x-omniroute-radar-schema: 2`; strežnik, združljiv
   s prehodom, naj zahteve brez tega glavi privzeto usmeri na ločeno podpisan artefakt v1.
2. Podpišite natančne bajte odgovora s parom ključev Ed25519 in vrnite podpis v base64
   v glavi odgovora `x-omniroute-feed-signature`.
3. Nastavite `RADAR_FEED_URL` na novi osnovni URL in `RADAR_FEED_PUBKEY` na ustrezni
   javni ključ (base64-DER SPKI ali PEM) — glejte
   [referenco spremenljivk okolja](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Ko so zasloni Radar omogočeni, se prijavite prek `POST /api/radar/settings`
   (`{ optIn: true }`).

Druge spremembe kode niso potrebne — `verifyFeedBytes()` samodejno prevzame preglasitev
(`getFeedPublicKeys()` v `src/lib/radar/pinnedKeys.ts`), primerjava različic, preverjanje
sheme in pravila združevanja pa se za samostojno gostovani vir uporabljajo enako.

Napotitvene povezave (glejte [Napotitvene povezave (brezplačni krediti)](#referral-links-free-credits)
zgoraj) so ločen, izbirni artefakt: razcep, ki streže samo `/v1/catalog/latest`, še vedno
deluje v celoti — `syncRadarReferrals()` se ob `404` iz `/v1/referrals/latest` poslabša v
`{ status: "error" }`, predpomnilnik pa preprosto ostane prazen, zato
`GET /api/radar/referrals` še naprej vrača `{ fixed: [], campaigns: [], tier: null }`
namesto da bi povzročil napako preostalega dela strani. Če želite ponuditi tudi napotitvene
povezave, strežite `GET /v1/referrals/latest`, ki ustreza `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`), in ga podpišite z istim parom ključev Ed25519 kot
katalog vira.

Promocije uporabljajo izbirni artefakt `GET /v1/promotions/latest`. Strežite obliko, ki jo
sprejema `parseRadarPromotionsFeed()` v `src/lib/radar/promotionsSchema.ts`.
Nastavite glavo odgovora `x-omniroute-feed-tier` na `live` in podpišite natančne bajte
z istim ključem.

Intel je na enak način izbiren. Samostojni gostitelj lahko streže
`GET /v1/intel/latest` z uporabo `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`)
in podpiše natančne bajte z deljenim ključem Ed25519. `404` s te končne točke počisti
lokalni predpomnilnik Intel.

---

## Povezana dokumentacija

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — vzorec odzivov ob napakah, ki mu sledijo poti `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) — referenca za `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

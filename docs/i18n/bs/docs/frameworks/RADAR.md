# Radar Free-Model Catalog (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Izvor istine:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Granica dokaza za hostovanu uslugu:** pravila na strani servera opisana ovdje provjerena su
> 2026-09-01. protiv namjerno privatnog Radar servera na tačnoj reviziji
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Ta implementacija nije distribuirana u
> ovom OSS repozitoriju; dostupnost hostovane usluge ostaje zasebno operativno stanje.

Radar je **opcionalni dodatak** koji prekriva osnovu izdanja (`FREE_MODEL_BUDGETS` u
`open-sse/config/freeModelCatalog.data.ts`) potpisanim, svježe kuriranim katalogom
besplatnih modela. Postoji zato što se stanje na tržištu besplatnih nivoa mijenja
brže od ritma izdanja — pružaoci dodaju, smanjuju ili ukidaju besplatne kvote između
izdanja, a osnovni katalog može se osvježiti samo kada izađe nova verzija.

Katalog izdanja dostupan je bez GitHub zvjezdice. Radar osvježava ograničenja i
status u trenutku čitanja i može dodati novootkrivene modele između izdanja.
Operateri mogu lokalno sakriti i vratiti modele. Pogledajte [Pravila spajanja preklopa u trenutku čitanja](#read-time-overlay-merge-rules).

---

## Status isporuke

| Područje          | Ponašanje klijenta                                                                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Potpisani katalog | `RADAR_ENABLED` omogućava Radar. Uključivanje pokreće preuzimanja na strani servera uz Ed25519 verifikaciju, lokalno keširanje i nadjačavanja modela pri čitanju. |
| Referalni linkovi | Zasebno potpisani feed obezbjeđuje fiksne linkove i kampanje prema vlastitom rasporedu osvježavanja.                                                              |
| Promocije         | Potpisani feed obezbjeđuje stranicu Promocije. Kartice prikazuju iznos, uslove, datume i status verifikacije.                                                     |
| Intel             | Zasebni potpisani feed obezbjeđuje rangiranja, ažurnost kataloga i promjene u katalogu. Stranica Radar vodi na Intel kada je keš dostupan.                        |
| CLI               | Komande `omniroute radar status` i `omniroute radar sync` koriste lokalni API.                                                                                    |

---

## Čitač javnih objava

Generički čitač objava odvojen je od zastavice funkcije Radar. Početna stranica kontrolne table i
preglednik dnevnika promjena preuzimaju javni `news.json` repozitorija putem običnog
`GET` zahtjeva na `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Ne šalju nikakvu postavku
Radara, upit, konfiguraciju pružatelja, zapis o korištenju niti lokalno stanje odbacivanja.

`news.json` koristi zatvorenu v2 šemu koju implementira `parseNewsPayload()`:

- `schemaVersion: 2` i ograničenu kolekciju `items[]`;
- stabilne, jedinstvene vrijednosti `id` objava;
- eksplicitna polja `active` i `publishedAt` u ISO formatu;
- obavezan sadržaj na engleskom jeziku s opcionalnim lokaliziranim sadržajem;
- opcionalne HTTPS veze bez vjerodajnica i ikonu s liste dozvoljenih;
- odabir najnovije aktivne objave, povratak na engleski jezik ako lokalizacija nije dostupna i lokalno odbacivanje po ID-u.

Parser privremeno prihvata bivši oblik `{ active, title, message, ... }` kako bi stariji forkovi
mogli izvršiti migraciju bez neispravnog prikaza dnevnika promjena. Nevažeći feedovi su neaktivni.
Početna objava Radara isporučuje se sa `active: false`; promjena te vrijednosti na `true` zasebna je
radnja izdanja nakon spajanja i objave i ne mijenja `RADAR_ENABLED` niti nezavisnu opciju za
uključivanje sinhronizacije feeda.

### Ozbiljnost i istek (v3, opcionalno uključivanje)

Kada je zastavica funkcije `ANNOUNCEMENT_SEVERITY_ENABLED` uključena (podrazumijevano isključena),
čitač razumije i v3 prikaz istog kanala, objavljen na
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` u `src/shared/utils/releaseNotes.ts`). Kada je
zastavica isključena, kontrolna tabla čita samo `news.json`, tačno kao što je gore opisano, i nikada
ne zahtijeva v3 datoteku.

`parseSeverityNewsPayload()` provjerava zatvorenu v3 šemu:

- `schemaVersion: 3`, ista polja stavki kao u v2, uz obaveznu vrijednost `severity` `info`, `warning`
  ili `critical` i opcionalni `expiresAt` (datum i vrijeme u ISO formatu, nakon `publishedAt`);
- unos `critical` mora sadržavati `expiresAt`; nema modalnog prozora koji blokira rad, već je kritični
  unos istaknuta traka koju je moguće odbaciti;
- ista ograničenja kao u v2: jedinstveni ID-jevi, HTTPS veze bez vjerodajnica, ikona s liste dozvoljenih i
  obavezan sadržaj na engleskom jeziku.

Pravila čitanja (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3 zahtjev je `GET` bez vjerodajnica, uz ograničenje veličine u bajtovima (64 KiB) i vremensko
  ograničenje (5 s);
- važeći v3 feed je mjerodavan, uključujući i prazan feed, tako da povlačenje objavljeno u v3 ne
  vraća v2 unos; nedostupna, prevelika ili nevažeća v3 datoteka koristi `news.json` kao zamjenu;
- v2 i bivši singularni oblik zadržavaju svoje ponašanje i čitaju se kao `info`;
- unos je vidljiv dok važi `publishedAt <= now < expiresAt`; kontrolna tabla ponovo procjenjuje stanje u
  sljedećem trenutku objave ili isteka (`nextNewsTransitionMs()`), pa vremenski ograničena objava
  napušta otvorenu stranicu bez ponovnog učitavanja ili novog zahtjeva;
- Početna stranica prikazuje jednu objavu, rangiranu prema ozbiljnosti, a zatim prema datumu, uz
  preskakanje odbačenih ID-jeva (odbacivanje ostaje vezano za ID); kartica vijesti u dnevniku promjena
  zadržava hronološki redoslijed i navodi ozbiljnost svakog unosa.

V3 datoteka mora zadržati iste ID-jeve i stanje aktivacije kao `news.json` (unosi Radara ostaju
`active: false`); to potvrđuje `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Oznaka: `RADAR_ENABLED` (ekrani su podrazumijevano uključeni; sinhronizacija uz izričit pristanak)

Oznaka funkcije `RADAR_ENABLED` podrazumijevano prikazuje ekrane Radara
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategorija `policies`,
`defaultValue: "true"`). Preuzimanje feeda zahtijeva zaseban pristanak.

**Kada je oznaka izričito isključena:**

- Čitanja i upisi Radar API-ja vraćaju `404` prije autentifikacije, uključujući
  lokalne krajnje tačke stanja modela.
- Katalog Radara, kombinacije, ponude i stranice Intel prikazuju `notFound()`.
  Vođeno podešavanje prikazuje poruku da je oznaka onemogućena kada pokuša učitati provajdera.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) vraća neizmijenjenu osnovu —
  isti broj stavki, iste vrijednosti, pri čemu je svaka stavka označena sa
  `origin: "baseline"` — i nikada ne čita predmemoriju feeda.
- Svaki modul za sinhronizaciju vraća `{ status: "disabled" }` prije kontakta sa servisom feeda.

---

## Sinhronizacija podataka je ZASEBNA opcija uključivanja — obećanje privatnosti

Opcija uključivanja sinhronizacije pohranjuje se u `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migracija `136_radar_cache_settings.sql`). `syncRadar()` provjerava zastavicu i saglasnost prije kontakta sa servisom feeda:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Prije uključivanja, planer ostaje neaktivan, katalog poslužuje osnovnu verziju izdanja,
a čitači feedova uskraćuju keširane podatke i metapodatke.

Kada su zastavica i opcija uključivanja aktivne, sinhronizacija na strani servera preuzima objavljene Radar feedove
putem HTTPS-a. Zahtjev kataloga koristi `x-omniroute-radar-schema: 2`. Samostalni hosteri mogu objaviti zasebno potpisan v1 artefakt za klijente koji izostave zaglavlje šeme.

Servis feeda vidi izvornu IP adresu. Ako autorizujete [otključavanje zvjezdice](#star-unlock),
OmniRoute šalje GitHub token Radaru samo radi provjere zvjezdice. Uz svaku sinhronizaciju kataloga,
promocija, ponuda ili Intel-a šalje pohranjenu propusnicu, koja sadrži vaš GitHub korisnički ID i prijavu.
Zahtjevi za provjeru ispravnosti i preporuke ne sadrže propusnicu.

Radar sinhronizacija nikada ne šalje upite, odgovore, razgovore, vjerodajnice pružatelja,
saobraćaj modela, vrijeme neprekidnog rada, latenciju ni lokalnu konfiguraciju pružatelja. OmniRoute provjerava
svaki odgovor feeda prije keširanja njegovog sadržaja. Pogledajte [sigurnosni model](#security-model).

Planer provjerava katalog, naslijeđene ponude i Intel otprilike jednom dnevno. Za ove
feedove, odgovarajuća verzija može obnoviti `fetchedAt` bez zamjene keširanog sadržaja.
Preporuke i promocije imaju šestosatne prozore svježine. Preporuke se mogu osvježiti i prilikom čitanja.
Isključivanje sinhronizacije briše potpisane keširane feedove, propusnicu zvjezdice i GitHub token.
Lokalne zamjene modela se zadržavaju.

---

## Pravila pristupa i sigurnosti prikazana prije uključivanja

Neaktivna nadzorna ploča prikazuje pravila pristupa sinhronizaciji i privatnosti prije
dugmeta za uključivanje. Pogledajte [Otključavanje zvjezdicom](#star-unlock) za pravila pristupa servera feeda.
Promocije s datumom završetka ističu u vremenu navedenom u feedu.

---

## Aktivacija od početka do kraja i vođeno postavljanje

1. Otvorite `/dashboard/radar` i odaberite **Održavaj katalog ažuriranim** ili prihvatite
   ažuriranja uživo na `/dashboard/free-tiers`. Obje radnje pohranjuju saglasnost pomoću
   `POST /api/radar/settings` i `{ optIn: true }`.
2. Sačekajte da stranica sinhronizuje katalog ili odaberite **Sinhronizuj sada**, a zatim potvrdite prikazanu
   verziju i vrijeme preuzimanja. Autentifikovani `GET /api/radar/status` prikazuje saglasnost i stanje keša
   za svaki izvor. `POST /api/radar/sync-all` može osvježiti sve izvore.
3. Otvorite `/dashboard/radar/setup?provider=<provider>` i pratite vodič za postavljanje provajdera. Sačuvajte
   svoju vezu putem kontrolne table Providers, vratite se na Radar i odaberite **Testiraj vezu**.
4. Otvorite `/dashboard/radar/combos` kada aktivne veze s kompatibilnim provajderima budu dostupne.
   Pregledajte predloženu porodicu i kreirajte kombinaciju.
5. Ponovo učitajte Radar i stranicu za postavljanje kako biste potvrdili da su saglasnost, keširani katalog i
   veza s provajderom sačuvani.

## Privatna veza administratorskog panela

`RADAR_ADMIN_URL` opcionalno dodaje **Radar administrator ↗** odmah nakon stavke Radar vidljive korisniku u odjeljku bočne trake Troškovi. Namjerno nema zadanu vrijednost: kada varijabla nije postavljena ili nije važeća, statička bočna traka, paleta naredbi i ekran za prilagođavanje bočne trake ne sadrže administratorsku stavku ni privatni URL.

Vrijednost se razrješava na serveru i prosljeđuje putem odgovora `GET /api/settings`, zaštićenog autentifikacijom za upravljanje, samo autentifikovanoj sesiji nadzorne ploče ili pouzdanom vlasniku loopback veze tokom lokalnog pokretanja bez prijave. CLI, interne usluge i API ključevi s autentifikacijom opsega manage ne primaju tu vrijednost. Preglednik ponovo provjerava odgovor prije kreiranja vanjske veze, koja se otvara s `noopener noreferrer`.

Koristite HTTPS URL tunela ili tailneta bez vjerodajnica. Obični HTTP prihvata se samo za loopback SSH prosljeđivanje, kao što je `http://127.0.0.1:9351`; druge sheme, ugrađene vjerodajnice, neispravni URL-ovi i udaljena HTTP odredišta ne uspijevaju sigurno i ostavljaju navigaciju neaktivnom.

---

## Sigurnosni model

### Potpis Ed25519 preko tačnih bajtova

Korisno opterećenje feeda je potpisano sa Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) provjerava potpis preko** tačni bajtovi odgovora** primljeno preko žice — korisni teret se nikada ne serializira prije verifikacije, tako da bajt za bajt ponovno kodiranje ne može tiho poništiti ili zaobići provjeru potpisa. Neuspjeh verifikacije (`invalid_signature`) prekida sinhronizaciju prije nego što se korisni teret ikada analizira ili kešira.

### Zakačena rotacija javnog ključa +

Javni ključevi za provjeru su zakačeni u `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Ključ koji se danas potpisuje dolazi prvi, a vanmrežni rezervni ključ je već zakačen iza njega, tako da rotacija ne čeka na oslobađanje klijenta. Feed potvrđuje kada bilo koji zakačeni ključ prihvati njegov potpis. Prilikom rotacije, novi ključ za potpisivanje se pomiče naprijed, a stari ostaje sve dok svaki keširani feed ne bude ponovo potpisan. `RADAR_FEED_PUBKEY` zamjenjuje cijeli niz, tako da fork ne nasljeđuje rezervni ključ.

### Fork-friendly env nadjačava

Dva env vars-a omogućavaju viljuškama i self-hosterima da usmjere klijenta na njihov vlastiti feed umjesto na zadanu uslugu OmniRoute — pogledajte [Kako samostalno hostirati feed](#how-to-self-host-a-feed) u nastavku:

| Var                 | Svrha                                                                                                    |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Nadjačava bazu feeda URL (zadano `https://radar.omniroute.online`).                                      |
| `RADAR_FEED_PUBKEY` | Nadjačava zakačeni javni ključ (base64-DER SPKI ili PEM), zamjenjujući ugrađeni niz ovim jednim ključem. |

### Verzija kat

`syncRadar()` upoređuje potpisani `version` preuzetog kataloga sa keširanom verzijom. `compareVersions()` čita `YYYY.MM.DD.n` jednu po jednu numeričku komponentu. Viša verzija zamjenjuje keš memoriju. Starija ili jednaka verzija vraća `{ status: "stale" }` i keširani korisni teret ostaje. To sprječava kompromitovanu ili pogrešno konfiguriranu krajnju točku feeda od vraćanja klijenta na stariji korisni teret. Jednaka verzija koja se služi sa istim nivoom i dalje obnavlja `fetchedAt`.

Dva slučaja kompatibilnosti zamjenjuju predmemoriju na ili ispod poda:

- Katalog koji služi kao `community` zamjenjuje keširani `live` katalog, čak i kada je njegova verzija starija.
- Katalog sheme v2 zamjenjuje keširani katalog sheme v1 istom verzijom i serviranim slojem.

### Dva datuma, i zašto se oba čuvaju

Predmemorirani feed nosi dva različita datuma, a zbuniti ih je cijela poenta čuvanja oba:

| Polje         | Dolazi iz              | Odgovori                                                      |
| ------------- | ---------------------- | ------------------------------------------------------------- |
| `generatedAt` | potpisano tijelo hrane | koliko godina je** podaci** je                                |
| `fetchedAt`   | sat ove instalacije    | kada je ova instalacija posljednji put potvrdila keš memoriju |

Feed preuzet prije nekoliko minuta može nositi brojke stare sedmice, tako da sam `fetchedAt` ne može reći operateru da li je preklapanje svježije od osnovne linije na kojoj se nalazi. Oba se zadržavaju u `radar_feed_cache`, vraćaju ih `getRadarCatalog().meta`, a zasebno prijavljuju `GET /api/radar/status`. Red keširan prije nego što je `generated_at` stupac postojao (migracija 163) čita se kao `null` — nepoznato ostaje nepoznato umjesto da posuđuje vrijeme preuzimanja. `radar_referrals_cache` je zadržao svoj vlastiti `generated_at` od migracije 142.

Verzija iznad upoređuje `version`, a ne bilo koji datum.

Kontrolna tabla prikazuje `Last fetched`. Ponude i Intel keš memorije pohranjuju samo `fetchedAt`, tako da njihovi unosi u `GET /api/radar/status` izostavljaju `generatedAt`.

### Validacija šeme

Preuzeti bajtovi se analiziraju i provjeravaju u odnosu na `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, Zod shema)** poslije** overa potpisa. Nepodudaranje šeme vraća `{ status: "invalid_schema" }` i keš memorija ostaje netaknuta. Keširani korisni teret se ponovo odbrambeno potvrđuje pri svakom čitanju (`getRadarCatalog()`) — oštećeni ili ručno uređivani red keš memorije padne na osnovnu liniju umjesto da bude opslužen.

### Ograničenje veličine odgovora (10 MB)

`syncRadar()` sprovodi a** 10 MB tvrdi poklopac** na tijelu odgovora feeda — potpisani feed je JSON dokument skale KB, tako da sve što je iza ovoga ukazuje na pogrešno konfiguriran ili neprijateljski `RADAR_FEED_URL` (ili uzvodno servirajuće smeće), a ne na legitimni katalog. Sprovođenje je dvoslojno:

1. `Content-Length` provjera prije pregleda preskače čitanje tijela u cijelosti kada zaglavlje već deklarira vrijednost iznad ograničenja.
2. Potpuna provjera tijekom čitanja tijela nameće ograničenje čak i kada `Content-Length` nema ili podcjenjuje stvarnu veličinu — zaglavlju nikada nije vjerodostojno. Povezivanje akumuliranih komada čuva tačne bajtove potrebne za naknadnu provjeru potpisa Ed25519.

Prekoračenje ograničenja vraća `{ status: "too_large" }` i ostavlja keš memoriju netaknutom, slijedeći isti nedestruktivni obrazac kao i svaki drugi neuspjeh sinhronizacije (`invalid_signature`, `invalid_schema`, `stale`).

---

## Ugovor o hostingu i hrani

Zvanični Radar domaćin je statična stranica. Objavljuje potpisane JSON datoteke i ne donosi odluku po zahtjevu o njihovom sadržaju. OmniRoute provjerava potpis Ed25519 preko tačnih bajtova odgovora prije nego što analizira ili kešira feed. Pogledajte [Sigurnosni model](#security-model).

Domaćin feeda odgovara na ove zahtjeve. Potreban je samo katalog.

| Zahtjev                     | Šta OmniRoute čita                                                |
| --------------------------- | ----------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Potpisani katalog besplatnih modela.                              |
| `GET /v1/referrals/latest`  | Potpisani linkovi preporuke.                                      |
| `GET /v1/promotions/latest` | Potpisane promocije.                                              |
| `GET /v1/offers/latest`     | Potpisano naslijeđe nudi feed.                                    |
| `GET /v1/intel/latest`      | Potpisani Intel feed.                                             |
| `GET /health`               | Status zvjezdane kapije u `starGate`. Ovaj odgovor nije potpisan. |

Ugovor koristi tri zaglavlja.

| Zaglavlje                    | Smjer              | Ugovor                                                                              |
| ---------------------------- | ------------------ | ----------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Odgovor            | Base64 Ed25519 potpis točnih bajtova tijela, na svakom potpisanom feedu.            |
| `x-omniroute-feed-tier`      | Odgovor            | Oznaka kompatibilnosti. Pogledajte [Nivoi](#tiers-community-and-live).              |
| `x-omniroute-radar-schema`   | Zahtjev za katalog | OmniRoute šalje `2`. Zvanični domaćin služi istu šemu v2 datoteku sa ili bez njega. |

### Verzije i ritam objavljivanja

Zvanični izdavač katalog `version` izvodi iz UTC minuta objavljivanja. Format je `YYYY.MM.DD.n`, gdje je `n` 100 plus minute protekle od ponoći UTC. Kasniji minut daje višu verziju, tako da svaka publikacija prolazi [nivo verzije](#version-floor) čak i kada se kataloški podaci nisu promijenili. Zvanični domaćin objavljuje najmanje jednom dnevno.

Nakon opt-in, OmniRoute provjerava starost svojih keša svaki sat. On preuzima katalog, stare ponude i Intel ponovo nakon 24 sata. Preporuke i promocije imaju rok od šest sati.

### Dodatna kataloška polja

`totals.rowSum`, `totals.socialGatedTokensPerMonth` i `priceReference` su izborni dodaci katalogu. Ako jedan od njih ne prođe validaciju, klijent ga tretira kao odsutan i i dalje prihvata feed. `priceReference` je objekat sa dva pozitivna broja, `yearlyUsd` i `lifetimeUsd`, i `checkedAt` datumom u `YYYY-MM-DD` formatu.

### Redovi sa kapijama

Zvanični izdavač daje kataloški red koji navodi `gates` a `budget.kind` od `rate_only`, koji ne nosi mjesečnu alokaciju. Kada je zatvorena kvota poznata, red je nosi zasebno u `gatedTokensPerMonth`, sa opcionim `gatedPoolId`. OmniRoute koristi taj iznos samo kada red ima kapiju koja nije `new-accounts-only`.

---

## Nivoi: `community` i `live`

Statički host objavljuje jednu potpisanu datoteku po feedu. Svaki klijent koji može preuzeti feed prima isti sadržaj. Nivo je oznaka kompatibilnosti. Domaćin šalje `community` sa katalogom i preporukama, a `live` sa promocijama, naslijeđenim ponudama i Intelom. Šema kataloga i dalje prihvaća obje vrijednosti.

Sa aktivnom provođenjem zvjezdica, zahtjev za zvjezdani feed treba važeću propusnicu. Ako usluga odbije zahtjev zbog nedostatka važeće propusnice, sinhronizacija može vratiti `star_required` i zadržati postojeću keš memoriju.

### Kako OmniRoute čita servirani nivo

Servisirani nivo dolazi iz `x-omniroute-feed-tier` zaglavlja odgovora. Na službenom hostu, potpisano tijelo kataloga kaže `live`, a zaglavlje kaže `community`. OmniRoute vjeruje zaglavlju.

Za katalog i preporuke, `parseServedTierHeader()` prihvata `community` ili `live`. Ako zaglavlje nedostaje ili je nevažeće, čitač kataloga koristi `tier` polje potpisanog tijela, a čitač referala koristi `community`. OmniRoute kešira riješenu vrijednost i prikazuje je na kontrolnoj tabli.

Promocije zahtijevaju `live` u zaglavlju i vraćaju `wrong_tier` za bilo koju drugu vrijednost. Naslijeđene ponude i Intel ne čitaju zaglavlje. Oni pohranjuju `live` kada prihvate potpisani feed.

---

## Otključavanje zvjezdicom

Feed `GET /health` prijavljuje `starGate` s vrijednostima `mode` (`off` ili `enforce`) i
`enforceAfter` (vremenska oznaka ili `null`). Kapija je trenutno `off`. Pristup se mijenja
samo kada feed server postavi `mode` na `enforce` i kada se dosegne vremenska oznaka
`enforceAfter`. Kada je `enforceAfter` postavljen na `null`, provođenje počinje odmah.

Kada provođenje počne, ažuriranja kataloga uživo, promocije, ponude i Intel
zahtijevaju zvjezdicu na [OmniRoute GitHub repozitoriju](https://github.com/cheaper-inference/OmniRoute).
Javne stranice, ukupni iznosi kataloga i metodologija, preporuke i stanje feeda
dostupni su bez zvjezdice. Katalog izdanja također ostaje dostupan. Usmjeravanje,
`/v1/models` i `auto` koriste katalog izdanja.

### Autorizacija i provjera

1. Odaberite **Otključaj putem GitHuba** na nadzornoj ploči Radar ili Free Tiers kada se
   pojavi kartica za otključavanje. U terminalu pokrenite `omniroute radar star`.
2. Unesite prikazani kod na [github.com/login/device](https://github.com/login/device)
   i autorizujte uređaj. GitHub tok uređaja ne zahtijeva OAuth opsege.
3. OmniRoute šalje token serveru Radar feeda. Radar provjerava vašu zvjezdicu i vraća
   potpisanu propusnicu. Nadzorna ploča ponovo pokušava sinhronizaciju kada provjera
   uspije i sinhronizacija je omogućena. Ako Radar ne može pronaći zvjezdicu, označite
   repozitorij zvjezdicom i odaberite **Provjeri ponovo** ili upotrijebite
   `--recheck` za ponovnu upotrebu pohranjenog tokena.

OmniRoute poziva `POST https://github.com/login/device/code` kako bi zatražio kod i
`POST https://github.com/login/oauth/access_token` za provjeru tokena. Radar
provjeru zvjezdice repozitorija obavlja na svom feed serveru. Tokom sinhronizacije,
OmniRoute pokušava obnoviti propusnicu kada se približi njen istek ili nakon što feed
prijavi da je istekla.

### Pohrana i uklanjanje

OmniRoute pohranjuje propusnicu, GitHub token, prijavu i istek propusnice u lokalnu
SQLite tabelu `radar_settings`. Šifrira propusnicu i token pri pohrani kada je
konfigurisan `STORAGE_ENCRYPTION_KEY`. Bez tog ključa pohranjuje ih kao običan tekst.
Feed server ne pohranjuje token ni propusnicu.

Za uklanjanje autorizacije pokrenite `omniroute radar star --forget` ili pošaljite
autentifikovani `DELETE /api/radar/star` nadzornoj ploči. Obje radnje brišu pohranjenu
propusnicu i token, zajedno s prijavom i istekom propusnice. Isključivanje Radar
sinhronizacije također ih briše.

### CLI opcije

| Opcija      | Ponašanje                                                 |
| ----------- | --------------------------------------------------------- |
| `--status`  | Prikaži trenutni status otključavanja.                    |
| `--forget`  | Obriši lokalnu autorizaciju.                              |
| `--recheck` | Ponovo provjeri zvjezdicu pomoću pohranjenog tokena.      |
| `--json`    | Zapiši rezultat kao JSON. Pošalji upit uređaja na stderr. |

Koristite jednu od opcija `--status`, `--forget` ili `--recheck` po pozivu.
`--json` se može kombinovati s bilo kojom od njih.

### Lokalne rute nadzorne ploče

Ove rute zahtijevaju autentifikaciju i omogućenu zastavicu `RADAR_ENABLED`.

| Metoda   | Ruta                      | Ponašanje                                            |
| -------- | ------------------------- | ---------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Pokreni autorizaciju uređaja i vrati korisnički kod. |
| `POST`   | `/api/radar/star/poll`    | Provjeri autorizaciju i verifikuj zvjezdicu.         |
| `POST`   | `/api/radar/star/recheck` | Verifikuj zvjezdicu pomoću sačuvanog tokena.         |
| `DELETE` | `/api/radar/star`         | Obriši sačuvanu autorizaciju.                        |

---

## Pravila spajanja preklopa pri čitanju

`applyFeed()` (`src/lib/radar/applyFeed.ts`) spaja keširani feed **preko**
statičke osnovne konfiguracije **u trenutku čitanja**, unutar `getRadarCatalog()`. Osnovni niz
(`FREE_MODEL_BUDGETS`) se nikada ne mijenja — `MergedEntry[]` se izračunava iznova pri svakom pozivu.

Četiri pravila, prema redoslijedu prioriteta:

1. **Feed nikada ne prepisuje lokalnu prilagodbu.** Po polju: ako je operator prilagodio polje na unosu (`localOverrides` mapa, indeksirana ključem `provider:modelId`), vrijednost iz feeda za to konkretno polje se preskače — prednost ima vrijednost operatora.
2. **`enabled: false` onemogućava unos, uz podatak o porijeklu.** Unos iz feeda koji isključuje unos postavlja `enabled: false` i `disabledBy: "radar"` na spojenom rezultatu, kako bi UI mogao objasniti _zašto_ je unos prešao iz dostupnog u onemogućeno stanje.
3. **Unos koji je dodao korisnik, a nije prisutan u feedu, ostaje nepromijenjen.** Unosi koji postoje samo u osnovnoj konfiguraciji (ili su lokalno dodani) i nemaju odgovarajući unos u feedu prolaze nepromijenjeni.
4. **Unos označen za brisanje nikada se ne vraća.** Ako je operator izričito obrisao unos (`tombstones` skup), feed koji ponovo doda taj `provider:modelId` u kasnijoj verziji neće ga vratiti.

Polja koja se mogu uređivati i oznake brisanja pohranjuju se u
`radar_local_model_state` (migracija `153_radar_local_model_state.sql`). Javni DB
adapter (`src/lib/db/radar.ts`) pretvara te redove u mapu `localOverrides` i skup `tombstones` koji koristi `applyFeed()`; produkcijski `getRadarCatalog()` učitava to stanje nakon što prođu provjere zastavice, keša i šeme. Samo su `displayName` i `enabled` dostupni za uređivanje operatoru. Identitet pružaoca/modela, porijeklo feeda, kvota, mogućnosti, uslovi korištenja i podaci za postavljanje ne mogu se upisivati putem ovog interfejsa.

Kontrolna tabla izlaže četiri lokalne radnje:

- **Edit** mijenja lokalni naziv za prikaz i stanje omogućenosti.
- **Reset local changes** briše oba polja koja se mogu uređivati, bez promjene oznake brisanja.
- **Hide** kreira oznaku brisanja, tako da kasnija ažuriranja feeda ne mogu ponovo kreirati red.
- **Restore** uklanja oznaku brisanja; svaki zasebno sačuvani override ostaje na snazi.

Feed vrijednost `enabled: false` ostaje sigurnosni izuzetak: ima prednost nad zastarjelom lokalnom vrijednošću
`enabled: true`, zadržava spojeni unos onemogućenim i bilježi `disabledBy: "radar"`.

Objave kataloga koriste `schemaVersion: 2`. `contextWindow` i svako od polja `tools`, `vision` i
`thinking` nezavisno su tipa `number | null` / `boolean | null`: `null` znači nepoznato, dok
`false` znači da potvrđeni službeni izvor pružaoca D16 izričito navodi da mogućnost nije prisutna.
Interne zastavice registra OmniRoute i specifikacije modela nikada se direktno ne promovišu u činjenice feeda. Klijent
i dalje prihvata v1 snimke; pošto je stari alat za izgradnju koristio `false` kao rezervno mjesto za odsustvo, v1 `false` se
normalizuje u nepoznato, dok v1 `true` ostaje činjeničan. Nepoznate verzije šeme sigurno se odbijaju, a posljednji važeći keš ostaje dostupan. Svaki v2 model s vrijednošću contexta/mogućnosti koja nije null mora sadržavati `metadataEvidenceUrls[]` s HTTPS adresama bez potrebe za vjerodajnicama; u suprotnom provjera šeme ne uspijeva i keš se ne zamjenjuje. Tabela kataloga prikazuje sva tri stanja kao `✓`, `✕` i `?`.

### Vođene kombinacije i MCP pristup

Potvrđene vrijednosti `familyId` zadržavaju se pri preklopu u trenutku čitanja i pokreću čisti
modul `buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Porodica se predlaže
samo kada najmanje dva različita pružaoca imaju aktivne konekcije i izlažu tačan kurirani ID modela.
Onemogućeni modeli, neaktivni pružaoci, nedostajući ID-ovi modela, porodice s jednim članom i dvosmislena
podudaranja aliasa/prefiksa sigurno se odbijaju. Prijedlozi koriste postojeću strategiju `priority`,
pri čemu se prvo navodi najveći ponavljajući mjesečni budžet; UI ih kreira samo putem `POST /api/combos`.

Vođeni UI nalazi se na `/dashboard/radar/combos`. Čita samo lokalne krajnje tačke
`GET /api/radar/catalog` i `GET /api/combos/builder/options`. Nikada ne pokreće Radar sinhronizaciju,
ne čita vjerodajnice pružalaca niti direktno upisuje u bazu podataka kombinacija.

MCP klijenti mogu čitati istu lokalnu projekciju pomoću `omniroute_radar_catalog` (`read:radar`). Opcionalni
filteri `provider`, `familyId` i `enabledOnly` obrađuju se nakon jednog lokalnog čitanja
`GET /api/radar/catalog`. Njegov zatvoreni izlaz uključuje metapodatke kataloga, kao i pružaoca/model,
naziv za prikaz, `familyId`, kvotu, mogućnosti, stanje omogućenosti, porijeklo i `disabledBy`; URL-ovi za postavljanje,
koraci, konekcije, adrese e-pošte, ključevi i podaci o preporukama nikada se ne vraćaju. Ovaj alat je
samo za čitanje i nikada ne poziva `/api/radar/sync`.
Kada je keširani feed stariji od instaliranog kataloga, `meta.olderThanRelease` je `true`, a
alat vraća modele iz instaliranog kataloga s primijenjenim lokalnim overrideima i oznakama brisanja.

### Oznake porijekla

Svaki spojeni unos sadrži polje `origin` koje UI prikazuje kao bedž:

- `"baseline"` — nepromijenjeno preuzeto iz statičkog kataloga izdanja.
- `"radar"` — jedno ili više polja osvježeno je putem feeda.
- `"local"` — operator ima najmanje jedan lokalni override na ovom unosu (lokalni
  overridei uvijek imaju prednost nad feedom prema pravilu 1, bez obzira na ono što feed navodi).

## Lokalne površine — nikada proxy za feedove

Lokalne porodice Radar ruta u nastavku podržavaju UI ispod `src/app/api/radar/`:

| Ruta                                  | Metoda | Namjena                                                                                                                            |
| ------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Vraća objedinjeni katalog (`getRadarCatalog()`) iz lokalnog keša.                                                                  |
| `/api/radar/sync`                     | POST   | Pokreće `syncRadar()` na strani servera; vraća rezultirajući status.                                                               |
| `/api/radar/settings`                 | GET    | Vraća `{ optIn }`.                                                                                                                 |
| `/api/radar/settings`                 | POST   | Postavlja uključivanje iz `{ optIn: boolean }`.                                                                                    |
| `/api/radar/referrals`                | GET    | Vraća `{ fixed, campaigns, tier }` iz lokalnog keša — pogledajte [Referalni linkovi](#referral-links-free-credits) u nastavku.     |
| `/api/radar/promotions`               | GET    | Vraća `{ promotions, meta }` iz lokalnog keša promocija.                                                                           |
| `/api/radar/promotions/sync`          | POST   | Pokreće `syncRadarPromotions()` na strani servera kada je uključeno.                                                               |
| `/api/radar/promotions/{id}/feedback` | POST   | Šalje anonimno glasanje `works` ili `ended` kada je uključena Radar sinhronizacija.                                                |
| `/api/radar/offers`                   | GET    | Vraća aktivne unose iz keša naslijeđenih ponuda.                                                                                   |
| `/api/radar/offers/sync`              | POST   | Pokreće `syncRadarOffers()` na strani servera kada je uključeno.                                                                   |
| `/api/radar/intel`                    | GET    | Vraća verifikovani lokalni Intel i njegove metapodatke keša.                                                                       |
| `/api/radar/intel/sync`               | POST   | Pokreće `syncRadarIntel()` na strani servera kada je uključeno.                                                                    |
| `/api/radar/status`                   | GET    | Vraća status samo za čitanje lokalnih postavki/keša za katalog, preporuke, ponude i Intel, bez tajni.                              |
| `/api/radar/sync-all`                 | POST   | Pokreće sinhronizaciju na strani servera za katalog, preporuke, naslijeđene ponude, promocije i Intel. Vraća status za svaki feed. |
| `/api/radar/local-model-state`        | GET    | Navodi trajno sačuvane zamjene i tombstone zapise za kontrole uređivanja/vraćanja.                                                 |
| `/api/radar/local-model-state`        | PATCH  | Postavlja ili uklanja validirana polja zamjene `displayName`/`enabled`.                                                            |
| `/api/radar/local-model-state`        | PUT    | Kreira ili uklanja tombstone sa `{ provider, modelId, tombstoned }`.                                                               |
| `/api/radar/local-model-state`        | DELETE | Uklanja polja zamjene koja se mogu uređivati, uz očuvanje eventualnog tombstone zapisa.                                            |

Pregledač komunicira s lokalnim OmniRoute serverom. Preuzimanja feedova izvršavaju se na strani servera u
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` i
`intelSync.ts`.

Sve Radar krajnje tačke vraćaju `404` kada je `RADAR_ENABLED` isključen (pogledajte
[Zastavica](#flag-radar_enabled-default-off) iznad), a greške ruta usmjeravaju kroz
`buildErrorBody()`/`sanitizeErrorMessage()` u skladu s pravilom za sanitizaciju grešaka na nivou cijelog repozitorija
(`docs/security/ERROR_SANITIZATION.md`).

### Autentifikacija

Sve Radar krajnje tačke zahtijevaju autentifikaciju putem `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — kolačić sesije kontrolne table ili API ključ ograničen na upravljanje, ista zaštita koja štiti ostatak putanje `/api/settings/*`. Provjera da li je zastavica isključena, koja vraća `404`, uvijek se izvršava **prije** provjere autentifikacije, tako da instalacija s isključenim `RADAR_ENABLED`
ostaje identična na nivou bajtova (nema upita za autentifikaciju samo da bi se saznalo da površina ne postoji);
kada je zastavica uključena, neautentifikovani zahtjev dobija `401` prije bilo kakvog čitanja ili upisa u bazu podataka.

`GET /api/free-tier/summary` pruža katalog besplatnog nivoa koji koristi kontrolna tabla.
Trenutni Radar sloj dostupan je svakom pozivaocu. Katalog izdanja služi kao rezervna opcija
kada trenutni sloj nije dostupan.
Postojeći ukupni iznosi i `perModel` poštuju `?excludeTosAvoid=1`. Korištenje instance
i preostali tokeni dostupni su samo uz autentifikaciju.

- `source` daje `kind` kataloga (`release` ili `radar`), `version`,
  `generatedAt` i `servedAt` u UTC-u. Za izdanje je `version` `null`, a
  `generatedAt` je datum uređivanja kataloga izdanja.
- `realTokens` broji kvalificirane tokene koji se periodično obnavljaju, pri čemu
  se svaka zajednička kvota broji jednom, isključujući stavke ToS-a s oznakom
  `avoid`. `socialGatedTokens` prikazuje zaseban ukupan broj tokena iza društvenih
  prepreka. Obje vrijednosti koriste posluženi katalog i primjenjuju javna pravila
  za naslovne vrijednosti bez obzira na filter upita.
- `rowSum` sadrži metodu `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` i `retiredShare`. Zbraja periodične kvote red po red, uključujući
  kvalificirane ponude kojima je istekao rok. `rowSumSource` identificira izvor
  podataka ili izračun izdanja. Nedostajući ili nepodržani metod izvora podataka
  koristi izračun izdanja. Klijenti trebaju prikazati zbir redova pored vrijednosti
  `realTokens` samo kada se `rowSumSource` podudara sa `source.kind`.
- `priceReference` je `{ yearlyUsd, lifetimeUsd, checkedAt }` kada posluženi Radar
  izvor podataka uključuje važeću referencu. U suprotnom je `null`. `checkedAt`
  koristi format `YYYY-MM-DD`.
- Svaki red `perModel` uključuje `inRelease` za članstvo u isporučenom katalogu
  besplatnih modela i `routable` za članstvo pružatelja u lokalnom registru.
- `activePromotions` prikazuje `{ tokens, count, nextExpiry, asOf }` iz lokalne
  predmemorije promocija. Vrijednost je `null` kada je Radar onemogućen ili
  predmemorija nije dostupna. Pravila kvalificiranosti navedena su pod
  [Promocije](#promotions).

### Kako poslati prijedlog promocije

Koristite [obrazac za prijedloge Radar promocija na GitHubu](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
da biste nas obavijestili o ponudi pružatelja. Unesite naziv pružatelja, poveznicu na
ponudu na njegovoj vlastitoj stranici i navedite šta ponuda uključuje. Ako pružatelj
nema stranicu ponude, navedite poveznicu na njegovu početnu stranicu i u detaljima
objasnite gdje ste vidjeli ponudu.

Dodajte datum završetka ako ga znate, mjesto na kojem ste vidjeli ponudu i zasebnu
izvornu poveznicu ako je imate. Potvrdite obje izjave. Polje za nagradu nije obavezno.
Polja za referalnu poveznicu i uslove referalnog programa također su opcionalna i javna.

Osoba provjerava svaki prijedlog prije nego što se bilo koja ponuda objavi.

### Pravila kluba ponuda

1. Objava je prijedlog, a ne dokaz. Provjeravamo svaku ponudu prije nego što je
   stavimo na listu. Ako je pronađemo na vlastitoj stranici pružatelja, dobija oznaku
   „Verificirano” i datum naše provjere. Ako je tamo ne možemo pronaći, i dalje može
   biti stavljena na listu, uz oznaku da nije verificirana.
2. Šta prihvatamo: kredite za registraciju, kredite koji se periodično obnavljaju,
   promocije ograničenog trajanja, modele koji su besplatni ograničeno vrijeme,
   bonuse iz službenog referalnog programa pružatelja i ponude koje smo sami
   dogovorili.
3. Šta nikada ne prihvatamo: kodove trećih strana, dijeljene ključeve, skraćene
   poveznice, poveznice izvan domene pružatelja, trikove s više naloga, zaobilaženje
   pravila naplate, ponude „povežite svoj novčanik” i bilo šta što zahtijeva softver
   treće strane. Samo stvarne ponude. Bez trikova.
4. Neke poveznice su referalne poveznice. Većina je naših. Ako predložite ponudu
   koju odobrimo i uz nju pošaljete vlastitu referalnu poveznicu, prikazat ćemo vašu
   poveznicu uz tu ponudu 7 dana, pod uslovom da pravila programa dopuštaju javno
   objavljivanje. Nakon toga ponuda se vraća na našu poveznicu ili službenu stranicu.
   Svaka referalna poveznica uz dugme ima oznaku „Referalna poveznica”, a pored nje
   se nalazi službena poveznica. Navodimo samo referalne programe čija pravila
   dopuštaju javno objavljivanje.
5. Promocije ne mijenjaju naše brojke besplatnih tokena. Dok je promocija aktivna,
   prikazuje se kao označat dodatak povrh službene brojke i nestaje kada promocija
   završi. U taj dodatak računaju se samo promocije koje pružatelj navodi u tokenima.
   Krediti u dolarima ostaju izraženi u dolarima.
6. Botovi samo pronalaze ponude. Osoba odobrava svaku ponudu, jednu po jednu. Bot
   uklanja ponudu samo kada istekne ili kada je stranica koju smo provjerili
   nedostupna dva puta zaredom.
7. Prema zadanim postavkama ne čuvamo ime, korisničko ime ni tekst osobe koja je
   poslala prijedlog. Želite nagradu? Označite polje u obrascu za prijedlog, dodajte
   svoju referalnu poveznicu ili učinite oboje. Prva osoba koja pošalje ponudu za
   koju se ispostavi da je važeća dobija nagradu kada ponuda postane aktivna.
   Referalna poveznica koju pošaljete ostaje uz ponudu 7 dana (pogledajte tačku 4),
   a sve što program isplaćuje za registracije putem nje ide vama. Oba referalna
   polja su javna, kao i ostatak prijave.
8. Svako može označiti ponudu kao „Radi” ili „Završena”. Broj glasova prikazuje se
   na kartici i počinje iznova svaki put kada ponovo provjerimo ponudu. Tri ili više
   glasova „Završena”, ako ih je više od glasova „Radi”, premještaju ponudu na
   početak naših provjera i dodaju napomenu „Provjeravamo”. Glasovi nikada ne
   uklanjaju ponudu. Ne čuvamo podatke o tome ko je glasao. Glas zadržava samo
   izmiješani ID, a ograničenje protiv zloupotrebe čuva izmiješani oblik vaše
   IP adrese 10 minuta.

## Promocije

Otvorite **Promocije** u Radaru da biste vidjeli ponude iz potpisanog feeda
`GET /v1/promotions/latest`. Stranica kontrolne ploče je `/dashboard/radar/offers`.
Skriva stavke kada dostignu vrijeme završetka i prikazuje datume početka i završetka
kada ih feed dostavi.

Svaka kartica navodi uslove, uključujući ograničenja kao što su obavezna kartica ili broj
telefona. Ponude dostupne samo unutar alata pružaoca usluge imaju oznaku
**Samo unutar alata**. Kartice prikazuju **Potvrđeno na stranici pružaoca** ili
**Nije potvrđeno** na osnovu vrijednosti `verified`.
Datum provjere prikazuje se zasebno nakon **Provjereno na stranici pružaoca dana** ili
**Ručno provjereno dana**, zavisno od načina provjere.
Krediti navedeni u dolarima prikazuju se u dolarima.
Kada kartica ima referalni link, **Referalni link** se prikazuje pored opcije **Registruj se**.
Link **Zvanična stranica (bez referala)** nalazi se pored njega.

Preglednik čita `GET /api/radar/promotions` da bi učitao lokalnu keš memoriju. Može zatražiti
osvježavanje putem `POST /api/radar/promotions/sync`. `syncRadarPromotions()` preuzima
feed nakon uključivanja i provjerava potpis prije raščlanjivanja i keširanja sadržaja.
Satni planer osvježava keš promocija kada je star najmanje šest sati.
Ista verzija feeda ažurira vrijeme preuzimanja. Neuspješno osvježavanje ostavlja keš dostupnim.

`GET /api/free-tier/summary` zasebno broji aktivne promocije u `activePromotions`.
Ponuda ispunjava uslove ako je počela, ima budući datum završetka, pruža API tokene i nema
ograničenja. Zbir obuhvata dnevne, mjesečne i jednokratne količine tokena. Dnevne količine
računaju se za 30 dana. Za svakog pružaoca, zbir uzima najveću količinu koja ispunjava uslove.
Oba statusa provjere mogu ispunjavati uslove. Periodični iznos, `rowSum` i
`socialGatedTokens` izračunavaju se iz kataloga besplatnog nivoa.

## Radar Intel, značka podrške i CLI

Intel je potpisani artefakt na `GET /v1/intel/latest`. Zatvoreni `RadarIntelFeedSchema` prihvata
samo ELO rangiranja u vlasništvu Radara koja je izveo privatni kustos na osnovu potvrđenih poređenja, kao i činjenične
razlike u starosti/broju kataloga izvedene iz potpisanih snimaka kataloga. Metodologija je fiksirana na početnoj
ocjeni 1000 i K=32. Prazno rangiranje je važeće kada nijedno poređenje nije potvrđeno; klijent ga nikada ne
generiše.

`syncRadarIntel()` preuzima javni feed nakon uključivanja i provjerava tačne bajtove odgovora pomoću Ed25519 prije validacije sheme. Novija verzija zamjenjuje
lokalni snimak, a verzija koja je jednaka ažurira samo vrijeme preuzimanja. Uzvodni
`404` vraća `{ status: "unpublished" }` i briše Intel predmemoriju. Druge HTTP greške
zadržavaju predmemoriju. Glavna stranica Radara prikazuje Intel vezu kada lokalni status
prijavi dostupnu predmemoriju. Direktno otvaranje `/dashboard/radar/intel` prikazuje prazno stanje kada nijedan snimak nije dostupan.

Značka `radar-supporter` prepoznaje rane podržavaoce Radara. Postojeće nagrade
ostaju zabilježene. Radar sinhronizacija više ne dodjeljuje značku.

CLI izlaže `omniroute radar status` i `omniroute radar sync`. Obje naredbe komuniciraju s lokalnim OmniRoute API-jem. `status` čita `GET /api/radar/status`. `sync` šalje
jedan `POST /api/radar/sync-all` i ispisuje rezultat za svaki feed.

---

## Linkovi za preporuke (besplatni krediti)

Radar sinhronizuje linkove za preporuke iz samostalnog feeda `GET /v1/referrals/latest` prema
vlastitom rasporedu. Feed je otvoren bez GitHub zvjezdice.

```ts
// Tijelo odgovora za GET /v1/referrals/latest (potpisano Ed25519 ključem, isti fiksirani ključ kao
// za katalog feed):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministički: max(updatedAt) kroz linkove preporuka,
                                  // tako da dva identična zahtjeva proizvode potpuno
                                  // iste potpisane bajtove/potpis
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure proširuje RadarReferral opcionalnim poljima za objavljivanje.
```

Tijelo ne sadrži polje `tier`. Zaglavlje odgovora `x-omniroute-feed-tier` predstavlja
izvor za posluženi nivo
(`referralsSync.ts::syncRadarReferrals`); nedostajuće/neprepoznato zaglavlje prelazi na
`"community"`, pretpostavku s najmanjim privilegijama. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) validira cijelo tijelo. Obje liste koriste
`RadarReferralWithDisclosureSchema`, koji proširuje `RadarReferralSchema` opcionalnim
poljima `officialUrl`, `userBenefit`, `projectBenefit` i `termsUrl`. Parser ignoriše
neispravno opcionalno polje i zadržava ostatak unosa. Svaki URL preporuke mora koristiti HTTPS.

STARO polje `referrals` ugrađeno u katalog na `RadarFeedSchema` (`feedSchema.ts`) zadržava se
radi kompatibilnosti unazad s već keširanim feedovima kataloga, ali `getRadarReferrals()`
više ga ne čita — pogledajte [Pristupnik](#accessor) u nastavku.

### Sinhronizacija

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) je JEDINI modul koji
pristupa mreži radi preporuka i tačno preslikava ugovor funkcije `syncRadar()`: zastavica isključena
→ `disabled`; opt-in false → `opt_out`; preuzima `${RADAR_FEED_URL}/v1/referrals/latest`
(ista preusmjerenja `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` za fork kao i kod kataloga), provjerava
Ed25519 potpis nad tačnim bajtovima odgovora (`verifyFeedBytes`), validira prema
`RadarReferralsFeedSchema` i kešira u tabelu `radar_referrals_cache`
(migracija `142_radar_referrals_cache.sql`) — tabelu potpuno odvojenu od kataloškog
`radar_feed_cache`. Ograničenje odgovora od 10 MB i donja granica `generatedAt` odbijaju
dolazni feed stariji od keširanog, štiteći od ponovne reprodukcije starijeg potpisanog
artefakta. Jednaka vremenska oznaka se prihvata: server namjerno daje varijantama preporuka
community i live istu determinističku vrijednost `generatedAt`, tako da se potpisani sadržaj
i posluženi nivo mogu promijeniti bez promjene osnovnog skupa linkova. Nikada ne baca izuzetak
— uvijek vraća objekt statusa; greške nikada ne sadrže stack trace
u `reason`.

Dva okidača održavaju keš preporuka ažurnim, oba nezavisno od vlastite 24-satne kadence kataloga:

- **Sinhronizacija pri čitanju** — nakon uključivanja opt-ina, `GET /api/radar/referrals` poziva
  `syncRadarReferrals()` inline kad god keš nedostaje ili je star najmanje
  `REFERRALS_STALE_MS` (6 h, `shouldSyncReferralsOnRead()`), prije posluživanja odgovora. To
  omogućava da fiksni linkovi budu „uvijek ažurni“ pri narednom učitavanju kontrolne table,
  bez čekanja na pozadinski tajmer.
- **Bočna sinhronizacija planera** — `radarSchedulerTick()` (`scheduler.ts`) nezavisno
  procjenjuje zastarjelost preporuka pri istom satu korištenom za katalog i poziva
  `syncRadarReferrals()` kada je potrebno. Ovo se izvršava bez obzira na to da li je sam katalog
  bio predviđen za taj takt i nikada ne utiče na oblik `RadarTickResult` (samo najbolji pokušaj
  bočnog efekta, greška se zanemaruje).

### Pristupnik

`src/lib/radar/index.ts` izvozi dva pristupnika samo za čitanje. Vraćaju prazne rezultate
kada je zastavica isključena, sinhronizacija nema saglasnost ili keš nedostaje ili nije važeći.

- `getRadarReferrals()` čita fiksne linkove i kampanje iz `radar_referrals_cache`
  i validira ih pomoću `RadarReferralsFeedSchema`. `filterLiveCampaigns()` zadržava
  kampanje bez datuma završetka i one čiji je `validUntil` u budućnosti. Kampanja se uklanja
  iz odgovora u trenutku završetka.
- `getDefaultReferralFor(provider)` → `fixed` preporuka s `isDefault: true` za tog
  provajdera ili `null`. Gleda samo `fixed` — kampanja se nikada ne koristi kao
  „podrazumijevani“ link provajdera.

Pravo pravilo za to „koja je preporuka podrazumijevana za provajdera“ nalazi se u
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), maloj čistoj funkciji **bez
DB importa** — bezbjedno ju je importovati u komponentu `"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (u `index.ts`) uključuju `@/lib/db/radar` i zato ostaju
samo na serveru; kontrolna tabla provajdera direktno importuje `referrals.ts` umjesto
`index.ts` (pogledajte u nastavku) kako bi izbjegla uključivanje `better-sqlite3` u preglednik.

### `GET /api/radar/referrals`

Slijedi potpuno isti redoslijed provjera kao svaka druga Radar ruta: `RADAR_ENABLED` isključena →
`404` (provjerava se prva, identična inercija bajt po bajt); nije autentifikovan → `401`; u suprotnom
pokreće sinhronizaciju pri čitanju (pogledajte iznad) kada je keš zastario, a zatim vraća
`200` sa `{ fixed, campaigns, tier }` — `tier` dolazi direktno iz (moguće upravo osvježenog)
reda keša i isključivo je informativan. Nikada ne prosljeđuje feed direktno s servera — vlastiti
izvor rute ne sadrži poziv `fetch(`;
mreža se koristi isključivo unutar `syncRadarReferrals()`, prema istom principu lokalnog keša
kao kod `/api/radar/catalog`.

### Interfejs kontrolne table — kartica „Besplatni krediti“ na `/dashboard/radar`

Ponovno koristi postojeću Radar stranicu (`src/app/(dashboard)/dashboard/radar/page.tsx`) kao
drugu karticu umjesto nove rute — manja površina za rutiranje/i18n za funkcionalnost koja je
varijacija podataka koje stranica već preuzima. Nakon uključivanja opt-ina, traka kartica nudi
**Katalog** (postojeća tabela) i **Besplatni krediti**:

- Kartice čiji `requiredAction` počinje s `Referral link · Prefer no referral?` prikazuju
  **Referalni link** pored opcije **Registracija**, uz **Službena stranica (bez preporuke)**.
  Službeni link je primaran kada `userBenefit` nije prisutan ili je `null`. Uslovi
  programa imaju vlastiti link kada je dostupan.
- Kartice čija radnja počinje s `No referral ·` prikazuju samo službeni link. Naslijeđene
  kartice prikazuju svoje postojeće upute i link **Preuzmi kredite**.
- Kampanje prikazuju datum završetka kada je dostupan. Linkovi se otvaraju u novoj kartici uz `noopener noreferrer`.

### Zaglavlje provajdera

Naziv provajdera vodi na službenu web-stranicu. Kada je preporuka dostupna,
`ReferralDisclosure` prikazuje **Referalni link** pored opcije **Registracija**. Službena stranica
je primarna radnja. Uslovi programa imaju vlastiti link kada je dostupan.

`ProviderDetailPageClient` čita fiksnu listu iz `GET /api/radar/referrals`.
Radar unos obezbjeđuje linkove u zaglavlju kada je njegova vrsta `fixo`, `isDefault` je true,
`referralDisclosureOf(requiredAction)` vraća `"referral"`, a `officialUrl` je prisutan.
Njegov službeni URL i preporuka imaju prednost nad linkovima iz kataloga.

Ako nijedan Radar unos ne ispunjava uslove, `resolveProviderHeaderLinks()` koristi
`website` iz kataloga i opcionalni `referral`. Ovo obuhvata onemogućen Radar, sinhronizaciju
bez pristanka, prazan keš i provajdera bez zadane preporuke.
Naslijeđeni linkovi sponzora koriste URL iz kataloga.

`ProviderSchema` provjerava opcionalno polje `referral` u konstantama provajdera:

- `url` je HTTPS URL preporuke.
- `userBenefitKey` je ključ u engleskim porukama korisničkog interfejsa ili `null`.
- `termsUrl` je obavezni HTTPS URL za uslove programa.

## Kako sami ugostiti feed

Fork ili self-hoster koji želi potpunu kontrolu nad katalogom može objaviti vlastiti feed bez dodirivanja klijentskog koda. Bilo koji statički host koji postavlja zaglavlja odgovora po putanji može ga poslužiti.

1. Napravite JSON katalog koji zadovoljava `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) sa `schemaVersion: 2`. Dajte svakom novom snimku veći `version` od prethodnog. Vidi [Verzija sprat](#version-floor).
2. Potpišite tačne bajtove datoteke sa Ed25519 parom ključeva. Poslužite datoteku na `GET /v1/catalog/latest` sa base64 potpisom u `x-omniroute-feed-signature` zaglavlju odgovora. Objavite datoteku i njen potpis zajedno, jer OmniRoute odbija tijelo koje ne odgovara njegovom potpisu. Postavite `x-omniroute-feed-tier` na `community`. Bez tog zaglavlja, OmniRoute koristi polje `tier` potpisanog tijela. OmniRoute šalje `x-omniroute-radar-schema: 2` sa kataloškim zahtjevom, a statički domaćin ga može zanemariti.
3. Postavite `RADAR_FEED_URL` na novu bazu URL i `RADAR_FEED_PUBKEY` na odgovarajući javni ključ (base64-DER SPKI ili PEM) — pogledajte [referencu env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Kada su radarski ekrani omogućeni, uključite se putem `POST /api/radar/settings` (`{ optIn: true }`).

Nisu potrebne nikakve druge promjene koda — `verifyFeedBytes()` automatski preuzima zamjenu (`getFeedPublicKeys()` u `src/lib/radar/pinnedKeys.ts`), a poređenje verzija, provjera valjanosti šeme i pravila spajanja identično se primjenjuju na feed koji se hostuje.

Referalne veze (pogledajte [Referalne veze (besplatni krediti)](#referral-links-free-credits) iznad) su poseban, opcioni artefakt: viljuška koja služi samo `/v1/catalog/latest` i dalje radi u potpunosti — `syncRadarReferrals()` degradira se na `{ status: "error" }` na `404` iz `/v1/referrals/latest` a i keš jednostavno ostaje prazan, tako da `GET /api/radar/referrals` nastavlja vraćati `{ fixed: [], campaigns: [], tier: null }` umjesto da ne uspijeva ostatku stranice. Da biste također ponudili linkove za preporuke, poslužite `GET /v1/referrals/latest` koji zadovoljava `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) i potpišite ga istim parom ključeva Ed25519 kao feed kataloga.

Promocije koriste opcionalni `GET /v1/promotions/latest` artefakt. Poslužite oblik koji prihvaća `parseRadarPromotionsFeed()` u `src/lib/radar/promotionsSchema.ts`. Postavite `x-omniroute-feed-tier` zaglavlje odgovora na `live` i potpišite tačne bajtove istim ključem.

Intel je opcioni na isti način. Samostalni hoster može poslužiti `GET /v1/intel/latest` koristeći `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) i potpisati tačne bajtove sa zajedničkim ključem Ed25519. `404` sa ove krajnje tačke briše lokalnu Intel keš memoriju.

---

## Povezana dokumentacija

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — obrazac odgovora na grešku koji prate `/api/radar/*` rute.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` referenca.

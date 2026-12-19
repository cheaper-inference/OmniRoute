# Radar Free-Model Catalog (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Izvor istine:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`** Granica dokaza hostirane usluge:** ovdje opisana pravila na strani poslužitelja provjerena su 2026-09-01 u odnosu na namjerno privatni radarski poslužitelj u točnoj reviziji `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Ta implementacija nije distribuirana u ovom OSS repozitoriju; hostirana dostupnost ostaje zasebno operativno stanje.
>
> **Javna stranica:** [radar.omniroute.online](https://radar.omniroute.online/) prikazuje katalog uživo na engleskom, s punom tablicom na [radar.omniroute.online/catalogo](https://radar.omniroute.online/catalogo). Stranica na portugalskom je [radar.omniroute.online/pt-br/](https://radar.omniroute.online/pt-br/).

Radar je** izborni dodatak** koji prekriva potpisani, svježe odabrani katalog besplatnog modela na vrhu osnovne linije izdanja (`FREE_MODEL_BUDGETS` u `open-sse/config/freeModelCatalog.data.ts`). Postoji jer se krajolik slobodnog sloja kreće brže nego kadenca izdanja — pružatelji dodaju, smanjuju ili ukidaju besplatne kvote između izdanja, a osnovni katalog može se osvježiti samo kada se isporuči nova verzija.

Katalog izdanja dostupan je bez GitHub zvjezdice. Radar osvježava ograničenja i status u vrijeme čitanja i može dodati novootkrivene modele između izdanja. Operateri mogu sakriti i vratiti modele lokalno. Pogledajte [Pravila spajanja preklapanja za vrijeme čitanja](#read-time-overlay-merge-rules).

---

## Status isporuke

| Područje             | Ponašanje klijenta                                                                                                                                                    |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Potpisani katalog    | `RADAR_ENABLED` izlaže Radar. Uključivanje pokreće preuzimanja na strani poslužitelja uz provjeru Ed25519, lokalno predmemoriranje i nadjačavanja modela pri čitanju. |
| Referentne poveznice | Zasebno potpisani feed osigurava fiksne poveznice i kampanje prema vlastitom rasporedu osvježavanja.                                                                  |
| Promocije            | Potpisani feed osigurava stranicu Promocije. Kartice prikazuju iznos, uvjete, datume i status provjere.                                                               |
| Intel                | Zasebni potpisani feed osigurava poretke, svježinu kataloga i promjene kataloga. Stranica Radar povezuje na Intel kada je predmemorija dostupna.                      |
| CLI                  | Naredbe `omniroute radar status` i `omniroute radar sync` upotrebljavaju lokalni API.                                                                                 |

---

## Čitač javnih obavijesti

Generički čitač obavijesti odvojen je od zastavice značajke Radar. Početna stranica nadzorne ploče i preglednik
Changelog dohvaćaju javni `news.json` repozitorija putem običnog zahtjeva `GET` prema
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Ne šalju postavku Radara, upit, konfiguraciju davatelja,
zapis o korištenju ni lokalno stanje odbacivanja.

`news.json` koristi zatvorenu shemu v2 koju implementira `parseNewsPayload()`:

- `schemaVersion: 2` i ograničenu zbirku `items[]`;
- stabilne, jedinstvene vrijednosti `id` obavijesti;
- eksplicitna polja `active` i `publishedAt` u formatu ISO;
- obavezan tekst na engleskom uz opcionalni lokalizirani tekst;
- opcionalne HTTPS poveznice bez vjerodajnica i ikonu s popisa dopuštenih;
- odabir najnovije aktivne obavijesti, zamjenu jezika engleskim te lokalno odbacivanje po ID-u.

Parser privremeno prihvaća bivši singularni oblik `{ active, title, message, ... }` kako bi
starije izvedenice mogle prijeći na novu verziju bez neispravnog prikaza Changelog. Unosi za pokretanje Radara
isporučuju se s `active: false`; promjena na `true` zasebna je radnja izdanja nakon spajanja i implementacije te
ne mijenja `RADAR_ENABLED` ni neovisnu prijavu za uključivanje sinkronizacije feeda.

### Razina ozbiljnosti i istek (v3, uz uključivanje)

Kada je zastavica značajke `ANNOUNCEMENT_SEVERITY_ENABLED` uključena (zadano isključena), čitač također razumije
v3 prikaz istog kanala, objavljen na `public/announcements/v3.json`
(`NEWS_V3_JSON_URL` u `src/shared/utils/releaseNotes.ts`). Kada je zastavica isključena, nadzorna ploča čita
samo `news.json`, točno kao što je prethodno opisano, i nikada ne zahtijeva datoteku v3.

`parseSeverityNewsPayload()` provjerava zatvorenu shemu v3:

- `schemaVersion: 3`, ista polja stavki kao u v2, uz obavezni `severity` koji može biti `info`, `warning`
  ili `critical`, te opcionalni `expiresAt` (datum i vrijeme u formatu ISO, nakon `publishedAt`);
- unos `critical` mora sadržavati `expiresAt`; ne postoji modalni prozor koji blokira rad, već se kritični unos
  prikazuje kao istaknuta obavijest koju je moguće odbaciti;
- ista ograničenja kao u v2: jedinstveni ID-ovi, HTTPS poveznice bez vjerodajnica, ikona s popisa dopuštenih i
  obavezan tekst na engleskom.

Pravila čitanja (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- zahtjev v3 je `GET` bez vjerodajnica, s ograničenjem veličine u bajtovima (64 KiB) i vremenskim ograničenjem (5 s);
- valjani v3 feed mjerodavan je, uključujući i prazan feed, pa povlačenje objavljeno u v3 ne vraća unos iz v2; nedostupna,
  prevelika ili nevažeća datoteka v3 vraća se na `news.json`;
- v2 i bivši singularni oblik zadržavaju svoje ponašanje i čitaju se kao `info`;
- unos je vidljiv dok vrijedi `publishedAt <= now < expiresAt`; nadzorna ploča ponovno procjenjuje stanje u sljedećem
  trenutku objave ili isteka (`nextNewsTransitionMs()`), pa vremenski ograničena obavijest napušta otvorenu stranicu
  bez ponovnog učitavanja ili novog zahtjeva;
- Početna stranica prikazuje jednu obavijest, poredanu prema razini ozbiljnosti, a zatim prema datumu, preskačući
  odbačene ID-ove (odbacivanje ostaje vezano uz ID); kartica s vijestima u Changelogu zadržava kronološki redoslijed
  i navodi razinu ozbiljnosti svakog unosa.

Datoteka v3 mora zadržati iste ID-ove i stanje aktivacije kao `news.json` (unosi Radara ostaju
`active: false`); to potvrđuje `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Oznaka: `RADAR_ENABLED` (zasloni su prema zadanim postavkama uključeni; sinkronizacija uz izričitu prijavu)

Zastavica značajke `RADAR_ENABLED` prema zadanim postavkama prikazuje zaslone Radara
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategorija `policies`,
`defaultValue: "true"`). Za preuzimanja sažetaka potrebna je zasebna privola.

**Kada je zastavica izričito isključena:**

- Čitanja i upisi Radar API-ja vraćaju `404` prije provjere autentičnosti, uključujući
  krajnje točke lokalnog stanja modela.
- Katalog Radara, kombinacije, ponude i stranice Intela prikazuju `notFound()`.
  Vođeno postavljanje prikazuje poruku da je zastavica onemogućena kada pokuša učitati pružatelja.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) vraća neizmijenjenu početnu osnovu —
  isti broj unosa, iste vrijednosti, pri čemu je svaki unos označen s `origin: "baseline"` —
  i nikada ne čita predmemoriju sažetka.
- Svaki modul za sinkronizaciju vraća `{ status: "disabled" }` prije kontakta s uslugom sažetaka.

---

## Sinkronizacija podataka zasebno je uključiva — obećanje privatnosti

Pristanak na sinkronizaciju pohranjuje se u `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migracija `136_radar_cache_settings.sql`). `syncRadar()` provjerava zastavicu i pristanak prije
kontakta s uslugom feedova:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Prije uključivanja pristanka planer ostaje neaktivan, katalog poslužuje osnovu izdanja,
a čitači feedova uskraćuju predmemorirane podatke i metapodatke.

Kada su zastavica i pristanak uključeni, sinkronizacija na strani poslužitelja preuzima objavljene Radar feedove
putem HTTPS-a. Zahtjev kataloga upotrebljava `x-omniroute-radar-schema: 2`. Operateri vlastitih instanci mogu
objaviti zasebno potpisani artefakt v1 za klijente koji izostave zaglavlje sheme.

Usluga feedova vidi izvornu IP adresu. Ako autorizirate [otključavanje zvjezdicom](#star-unlock),
OmniRoute šalje GitHub token Radaru samo radi provjere zvjezdice. Sa svakom sinkronizacijom kataloga,
promocija, ponuda ili Intela šalje pohranjenu propusnicu, koja sadržava vaš GitHub korisnički ID i prijavu.
Zahtjevi za stanje i preporuke ne sadrže propusnicu.

Sinkronizacija Radara nikada ne šalje upite, odgovore, razgovore, vjerodajnice davatelja,
promet modela, dostupnost, latenciju ni lokalnu konfiguraciju davatelja. OmniRoute provjerava
svaki odgovor feeda prije predmemoriranja njegova sadržaja. Pogledajte [sigurnosni model](#security-model).

Planer provjerava katalog, naslijeđene ponude i Intel otprilike jednom dnevno. Za te feedove
podudarajuća verzija može obnoviti `fetchedAt` bez zamjene predmemoriranog sadržaja.
Preporuke i promocije imaju šestosatne prozore svježine. Preporuke se mogu osvježiti i pri čitanju.
Isključivanje sinkronizacije briše predmemorije potpisanih feedova, propusnicu zvjezdice i GitHub token.
Lokalne nadjačane postavke modela ostaju sačuvane.

---

## Pravila pristupa i sigurnosti prikazana prije uključivanja

Neaktivna nadzorna ploča prikazuje pravila pristupa sinkronizaciji i privatnosti prije gumba
za uključivanje. Pogledajte [Otključavanje zvjezdicom](#star-unlock) za pravila pristupa poslužitelja feeda.
Promocije s datumom završetka istječu u vremenu navedenom u feedu.

---

## Aktivacija od početka do kraja i vođeno postavljanje

1. Otvorite `/dashboard/radar` i odaberite **Održavaj katalog ažurnim** ili prihvatite
   ažuriranja uživo na `/dashboard/free-tiers`. Obje radnje spremaju privolu pomoću
   `POST /api/radar/settings` i `{ optIn: true }`.
2. Dopustite stranici da sinkronizira katalog ili odaberite **Sinkroniziraj sada**, a zatim potvrdite prikazanu
   verziju i vrijeme dohvaćanja. Autentificirani `GET /api/radar/status` prikazuje privolu i stanje predmemorije
   za svaki izvor. `POST /api/radar/sync-all` može osvježiti sve izvore.
3. Otvorite `/dashboard/radar/setup?provider=<provider>` i slijedite vodič za postavljanje pružatelja. Spremite vezu
   putem nadzorne ploče pružatelja, vratite se u Radar i odaberite **Testiraj vezu**.
4. Otvorite `/dashboard/radar/combos` kada aktivne postanu veze s kompatibilnim pružateljima.
   Pregledajte predloženu obitelj i izradite kombinaciju.
5. Ponovno učitajte Radar i stranicu za postavljanje kako biste potvrdili da su privola, katalog u predmemoriji
   i veza s pružateljem sačuvani.

## Privatna poveznica administratorske ploče

`RADAR_ADMIN_URL` po želji dodaje **Radar administracija ↗** neposredno nakon stavke Radar vidljive korisniku u odjeljku bočne trake Troškovi. Namjerno nema zadanu vrijednost: kada varijabla nije postavljena ili nije valjana, statična bočna traka, paleta naredbi i zaslon za prilagodbu bočne trake ne sadrže administratorsku stavku ni privatni URL.

Vrijednost se razrješava na poslužiteljskoj strani i prosljeđuje putem odgovora
`GET /api/settings` autentificiranog za upravljanje samo autentificiranoj sesiji nadzorne ploče ili pouzdanom vlasniku povratne petlje tijekom lokalnog pokretanja bez prijave. CLI, interne usluge i API ključevi s opsegom manage ne primaju je. Preglednik ponovno provjerava odgovor prije stvaranja vanjske poveznice, koja se otvara uz `noopener noreferrer`.

Upotrijebite HTTPS URL tunela ili tailneta bez vjerodajnica. Obični HTTP prihvaća se samo za SSH prosljeđivanje povratne petlje, primjerice `http://127.0.0.1:9351`; druge sheme, ugrađene vjerodajnice, neispravni URL-ovi i udaljena HTTP odredišta dovode do sigurnog zatvaranja te navigacija ostaje neaktivna.

---

## Sigurnosni model

### Ed25519 potpis preko točnih bajtova

Feed load je potpisan s Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) provjerava potpis preko** bajtovi točnog odgovora** primljen preko žice — korisni teret nikada se ponovno ne serijalizira prije verifikacije, tako da ponovno kodiranje bajt za bajt ne može tiho poništiti ili zaobići provjeru potpisa. Neuspjeh verifikacije (`invalid_signature`) prekida sinkronizaciju prije nego što se korisni sadržaj uopće analizira ili predmemorira.

### Zakačeni javni ključ + rotacija

Javni ključevi za provjeru prikvačeni su u `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Ključ koji danas potpisuje dolazi prvi, a izvanmrežni rezervni ključ već je prikvačen nakon njega, tako da rotacija ne čeka puštanje klijenta. Feed provjerava kada bilo koji prikvačeni ključ prihvaća njegov potpis. Prilikom rotacije, novi ključ za potpisivanje pomiče se prema naprijed, a stari ostaje dok se svaki predmemorirani feed ne potpiše ponovno. `RADAR_FEED_PUBKEY` zamjenjuje cijeli niz, tako da fork ne nasljeđuje rezervni ključ.

### Fork-friendly env nadjačava

Dvije env vars dopuštaju forksovima i samoposlužiteljima da usmjere klijenta na njihov vlastiti feed umjesto na zadanu OmniRoute uslugu — pogledajte [Kako sami hostirati feed](#how-to-self-host-a-feed) u nastavku:

| Var                 | Svrha                                                                                                      |
| ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Nadjačava bazu podataka URL (zadano `https://radar.omniroute.online`).                                     |
| `RADAR_FEED_PUBKEY` | Nadjačava prikvačeni javni ključ (base64-DER SPKI ili PEM), zamjenjujući ugrađeni niz ovim jednim ključem. |

### Verzija kat

`syncRadar()` uspoređuje potpisani `version` preuzetog kataloga s predmemoriranom verzijom. `compareVersions()` čita `YYYY.MM.DD.n` jednu po jednu numeričku komponentu. Viša verzija zamjenjuje predmemoriju. Starija ili jednaka verzija vraća `{ status: "stale" }`, a predmemorirani sadržaj ostaje. To sprječava kompromitiranu ili pogrešno konfiguriranu krajnju točku feeda da vrati klijenta na stariji korisni sadržaj. Jednaka verzija poslužena s istom razinom i dalje obnavlja `fetchedAt`.

Dva slučaja kompatibilnosti zamjenjuju predmemoriju na ili ispod poda:

- Katalog koji služi kao `community` zamjenjuje predmemorirani `live` katalog, čak i kada je njegova verzija starija.
- Katalog sheme v2 zamjenjuje predmemorirani katalog sheme v1 istom verzijom i posluženim slojem.

### Dva datuma i zašto se oba čuvaju

Predmemorirani feed nosi dva različita datuma, a njihovo brkanje je cijela poanta čuvanja oba:

| Polje         | Dolazi iz              | Odgovori                                                      |
| ------------- | ---------------------- | ------------------------------------------------------------- |
| `generatedAt` | potpisano tijelo feeda | koliko je star** podaci** je                                  |
| `fetchedAt`   | sat ove instalacije    | kada je ova instalacija posljednji put potvrdila predmemoriju |

Feed dohvaćen prije nekoliko minuta može sadržavati brojke stare tjedne, tako da sam `fetchedAt` ne može reći operateru je li preklapanje svježije od osnovne linije na kojoj se nalazi. Oba su ustrajna u `radar_feed_cache`, vraćena od strane `getRadarCatalog().meta`, a odvojeno prijavljena od strane `GET /api/radar/status`. Redak predmemoriran prije nego što je stupac `generated_at` postojao (migracija 163) čita se unatrag kao `null` — unknown ostaje nepoznat umjesto da posuđuje vrijeme dohvaćanja. `radar_referrals_cache` je zadržao svoj vlastiti `generated_at` od migracije 142.

Gornja verzija uspoređuje `version`, a ne bilo koji datum.

Nadzorna ploča prikazuje `Last fetched`. Ponude i Intel predmemorije pohranjuju samo `fetchedAt`, tako da njihovi unosi u `GET /api/radar/status` izostavljaju `generatedAt`.

### Provjera valjanosti sheme

Preuzeti bajtovi analiziraju se i provjeravaju prema `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, Zod shema)** nakon** ovjera potpisa. Neusklađenost sheme vraća `{ status: "invalid_schema" }` i predmemorija ostaje netaknuta. Korisni teret spremljen u predmemoriju obrambeno se ponovo provjerava pri svakom čitanju (`getRadarCatalog()`) — oštećeni ili ručno uređivani red predmemorije vraća se na osnovnu liniju umjesto da se poslužuje.

### Ograničenje veličine odgovora (10 MB)

`syncRadar()` provodi a** 10 MB tvrda kapa** na tijelu odgovora feeda — potpisani feed je JSON dokument KB-razmjera, tako da sve iza ovoga ukazuje na pogrešno konfiguriran ili neprijateljski `RADAR_FEED_URL` (ili smeće koje služi uzvodno), a ne na legitimni katalog. Ovrha je dvoslojna:

1. `Content-Length` provjera prije leta u potpunosti preskače čitanje tijela kada zaglavlje već deklarira vrijednost iznad ograničenja.
2. Ukupna tekuća provjera tijekom čitanja tijela nameće ograničenje čak i kada `Content-Length` nema ili podcjenjuje stvarnu veličinu — zaglavlju se nikad ne vjeruje samo po sebi. Spajanjem akumuliranih dijelova čuvaju se točni bajtovi potrebni za kasniju provjeru potpisa Ed25519.

Prekoračenje ograničenja vraća `{ status: "too_large" }` i ostavlja predmemoriju netaknutom, slijedeći isti nedestruktivni obrazac kao i svaki drugi kvar sinkronizacije (`invalid_signature`, `invalid_schema`, `stale`).

---

## Ugovor o hostingu i feedu

Službeni Radar domaćin je statična stranica. Objavljuje potpisane JSON datoteke i ne donosi odluku o njihovom sadržaju po zahtjevu. OmniRoute provjerava potpis Ed25519 preko točnih bajtova odgovora prije nego što analizira ili predmemorira feed. Pogledajte [Sigurnosni model](#security-model).

Host feeda odgovara na te zahtjeve. Potreban je samo katalog.

| Zahtjev                     | Što OmniRoute čita                                                |
| --------------------------- | ----------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Potpisani katalog besplatnih modela.                              |
| `GET /v1/referrals/latest`  | Feed potpisanih referalnih veza.                                  |
| `GET /v1/promotions/latest` | Potpisani promotivni sadržaj.                                     |
| `GET /v1/offers/latest`     | Potpisano naslijeđe nudi feed.                                    |
| `GET /v1/intel/latest`      | Potpisani Intelov feed.                                           |
| `GET /health`               | Status zvjezdanih vrata u `starGate`. Ovaj odgovor nije potpisan. |

Ugovor koristi tri zaglavlja.

| Zaglavlje                    | Smjer              | Ugovor                                                                              |
| ---------------------------- | ------------------ | ----------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Odgovor            | Base64 Ed25519 potpis točnih bajtova tijela, na svakom potpisanom feedu.            |
| `x-omniroute-feed-tier`      | Odgovor            | Oznaka kompatibilnosti. Vidi [razine](#tiers-community-and-live).                   |
| `x-omniroute-radar-schema`   | Zahtjev za katalog | OmniRoute šalje `2`. Službeni host poslužuje istu datoteku sheme v2 sa ili bez nje. |

### Verzije i kadenca objavljivanja

Službeni izdavač izvodi katalog `version` iz UTC minute izdanja. Format je `YYYY.MM.DD.n`, gdje je `n` 100 plus minute protekle od ponoći UTC. Kasnija minuta daje višu verziju, tako da svaka publikacija prolazi [donju verziju](#version-floor) čak i kada se kataloški podaci nisu promijenili. Službeni domaćin objavljuje barem jednom dnevno.

Nakon uključivanja, OmniRoute provjerava starost svojih predmemorija svaki sat. Ponovno preuzima katalog, stare ponude i Intel nakon 24 sata. Preporuke i promocije imaju vremenski okvir od šest sati.

### Polja kataloga aditiva

`totals.rowSum`, `totals.socialGatedTokensPerMonth` i `priceReference` su izborni dodaci katalogu. Ako jedan od njih ne prođe provjeru valjanosti, klijent ga tretira kao odsutnog i još uvijek prihvaća feed. `priceReference` je objekt s dva pozitivna broja, `yearlyUsd` i `lifetimeUsd`, i `checkedAt` datumom u `YYYY-MM-DD` formatu.

### Redovi s vratima

Službeni izdavač daje red kataloga koji navodi `gates` a `budget.kind` od `rate_only`, koji ne nosi mjesečnu dodjelu. Kada je zatvorena kvota poznata, redak je prenosi zasebno u `gatedTokensPerMonth`, s opcijskim `gatedPoolId`. OmniRoute koristi taj iznos samo kada red ima vrata različita od `new-accounts-only`.

---

## Razine: `community` i `live`

Statički host objavljuje jednu potpisanu datoteku po feedu. Svaki klijent koji može dohvatiti feed prima isti sadržaj. Razina je oznaka kompatibilnosti. Host šalje `community` s katalogom i preporukama, a `live` s promocijama, naslijeđenim ponudama i Intelom. Shema kataloga i dalje prihvaća obje vrijednosti.

Uz aktivnu provedbu zvjezdice, zahtjev za feed sa zvjezdicama treba valjanu propusnicu. Ako usluga odbije zahtjev zbog nedostatka valjane propusnice, sinkronizacija može vratiti `star_required` i zadržati postojeću predmemoriju.

### Kako OmniRoute čita posluženi sloj

Servirana razina dolazi iz `x-omniroute-feed-tier` zaglavlja odgovora. Na službenom hostu, tijelo potpisanog kataloga kaže `live`, a zaglavlje kaže `community`. OmniRoute vjeruje zaglavlju.

Za katalog i preporuke, `parseServedTierHeader()` prihvaća `community` ili `live`. Ako zaglavlje nedostaje ili nije valjano, čitač kataloga koristi `tier` polje potpisanog tijela, a čitač preporuka koristi `community`. OmniRoute sprema razriješenu vrijednost i prikazuje je na nadzornoj ploči.

Promocije zahtijevaju `live` u zaglavlju i vraćaju `wrong_tier` za bilo koju drugu vrijednost. Legacy ponude i Intel ne čitaju zaglavlje. Oni pohranjuju `live` nakon što prihvate potpisani feed.

---

## Otključaj zvjezdicom

`GET /health` feeda izvještava `starGate` sa `mode` (`off` ili `enforce`) i `enforceAfter` (vremenska oznaka ili `null`). Pristup se mijenja samo kada poslužitelj feeda postavi `mode` na `enforce` i dosegne se bilo koja `enforceAfter` vremenska oznaka. S `enforceAfter` postavljenim na `null`, provedba počinje odmah.

Nakon što provedba započne, ažuriranja kataloga uživo, promocije, ponude i Intel zahtijevaju zvjezdicu na [OmniRoute GitHub repozitoriju](https://github.com/cheaper-inference/OmniRoute). Javne stranice, ukupni iznosi kataloga i metodologija, preporuke i zdravstveno stanje hrane otvoreni su bez zvjezdice. Katalog izdanja također ostaje dostupan. Routing, `/v1/models` i `auto` koriste katalog izdanja.

### Autorizirati i verificirati

1. Odaberite** Otključajte pomoću GitHub** na nadzornoj ploči Radar ili Free Tiers kada se pojavi kartica za otključavanje. U terminalu pokrenite `omniroute radar star`.
2. Unesite prikazani kod na [github.com/login/device](https://github.com/login/device) i autorizirajte uređaj. GitHub tok uređaja ne zahtijeva OAuth opsege.
3. OmniRoute šalje token Radar feed poslužitelju. Radar provjerava vašu zvijezdu i vraća potpisanu propusnicu. Nadzorna ploča ponovno pokušava sinkronizirati kada provjera uspije i sinkronizacija je omogućena. Ako Radar ne može pronaći zvjezdicu, označite spremište zvjezdicom i odaberite** Provjerite ponovno** ili koristite `--recheck` za ponovno korištenje pohranjenog tokena.

OmniRoute poziva `POST https://github.com/login/device/code` da zatraži kod i `POST https://github.com/login/oauth/access_token` da traži token. Radar upravlja provjerom zvjezdica repozitorija na svom poslužitelju feedova. Tijekom sinkronizacije, OmniRoute pokušava obnoviti propusnicu blizu isteka ili nakon što feed prijavi da je istekla.

### Skladištenje i uklanjanje

OmniRoute pohranjuje propusnicu, GitHub token, prijavu i istek propusnice u lokalnoj SQLite `radar_settings` tablici. On šifrira prolaz i token u mirovanju kada je `STORAGE_ENCRYPTION_KEY` konfiguriran. Bez tog ključa, pohranjuje ih kao otvoreni tekst. Poslužitelj feeda ne zadržava token ili prolaz.

Za uklanjanje autorizacije pokrenite `omniroute radar star --forget` ili pošaljite autentificirani `DELETE /api/radar/star` na nadzornu ploču. Oba brišu pohranjenu propusnicu i token, zajedno s prijavom i istekom propusnice. Isključivanjem radarske sinkronizacije i oni se brišu.

### CLI opcije

| Opcija      | Ponašanje                                                     |
| ----------- | ------------------------------------------------------------- |
| `--status`  | Prikaži trenutni status otključavanja.                        |
| `--forget`  | Obrišite lokalnu autorizaciju.                                |
| `--recheck` | Ponovno potvrdite zvjezdicu pomoću pohranjenog tokena.        |
| `--json`    | Rezultat zapišite kao JSON. Pošaljite upit uređaja na stderr. |

Koristite jedan od `--status`, `--forget` ili `--recheck` po pozivu. `--json` se može kombinirati s bilo kojim od njih.

### Lokalne rute nadzorne ploče

Ove rute zahtijevaju autentifikaciju i omogućenu `RADAR_ENABLED` oznaku.

| metoda   | Ruta                      | Ponašanje                                                  |
| -------- | ------------------------- | ---------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Pokrenite autorizaciju uređaja i vratite korisničku šifru. |
| `POST`   | `/api/radar/star/poll`    | Ispitajte autorizaciju i potvrdite zvjezdicu.              |
| `POST`   | `/api/radar/star/recheck` | Potvrdite zvjezdicu pomoću spremljenog tokena.             |
| `DELETE` | `/api/radar/star`         | Obrišite spremljenu autorizaciju.                          |

---

## Pravila spajanja preklapanja u vrijeme čitanja

`applyFeed()` (`src/lib/radar/applyFeed.ts`) spaja predmemorirani feed **preko**
statičke osnovne konfiguracije u **vrijeme čitanja**, unutar `getRadarCatalog()`. Osnovno polje
(`FREE_MODEL_BUDGETS`) nikad se ne mijenja — `MergedEntry[]` izračunava se iznova pri svakom pozivu.

Četiri pravila, prema redoslijedu prednosti:

1. **Feed nikad ne prepisuje lokalnu prilagodbu.** Po pojedinom polju: ako je operator prilagodio polje na unosu (mapa `localOverrides`, s ključem `provider:modelId`), vrijednost tog polja iz feeda preskače se — operatorova vrijednost ima prednost.
2. **`enabled: false` onemogućuje unos, uz podatak o podrijetlu.** Unos iz feeda koji isključuje unos postavlja `enabled: false` i `disabledBy: "radar"` na spojenom rezultatu, kako bi korisničko sučelje moglo objasniti _zašto_ je unos prešao iz dostupnog u onemogućeno stanje.
3. **Unos koji je dodao korisnik, a nije prisutan u feedu, ostaje.** Unosi koji postoje samo u osnovnom katalogu (ili su lokalno dodani) i nemaju odgovarajući unos u feedu prolaze nepromijenjeni.
4. **Izbrisani unos nikad se ne vraća.** Ako je operator izričito izbrisao unos (skup `tombstones`), feed koji u kasnijoj verziji ponovno doda taj `provider:modelId` ne vraća ga.

Polja koja se mogu uređivati i izbrisani unosi pohranjuju se u
`radar_local_model_state` (migracija `153_radar_local_model_state.sql`). Javni adapter baze podataka (`src/lib/db/radar.ts`) pretvara te retke u mapu `localOverrides` i skup `tombstones` koje upotrebljava `applyFeed()`; produkcijski `getRadarCatalog()` učitava to stanje nakon što prođu provjere zastavice, predmemorije i sheme. Operator može uređivati samo `displayName` i `enabled`. Identitet pružatelja/modela, podrijetlo feeda, kvota, mogućnosti, uvjeti korištenja i podaci za postavljanje ne mogu se zapisivati putem ovog sučelja.

Nadzorna ploča izlaže četiri lokalne radnje:

- **Uredi** mijenja lokalni naziv za prikaz i stanje omogućenosti.
- **Poništi lokalne promjene** briše oba polja koja se mogu uređivati, bez promjene izbrisanog unosa.
- **Sakrij** stvara izbrisani unos, tako da ga kasnija ažuriranja feeda ne mogu ponovno stvoriti.
- **Vrati** uklanja izbrisani unos; zasebno spremljena prilagodba ostaje na snazi.

Feed s `enabled: false` i dalje je sigurnosna iznimka: ima prednost pred zastarjelim lokalnim
`enabled: true`, zadržava onemogućeni spojeni unos i bilježi `disabledBy: "radar"`.

Objave kataloga upotrebljavaju `schemaVersion: 2`. `contextWindow` i svaki od atributa `tools`, `vision` i
`thinking` neovisno su `number | null` / `boolean | null`: `null` znači nepoznato, dok
`false` znači da službeni izvor pružatelja, potvrđen putem D16, izričito navodi da mogućnost ne postoji.
Zastavice internog registra OmniRoute i specifikacije modela nikad se izravno ne promiču u činjenice feeda. Klijent i dalje prihvaća snimke v1; budući da je stari alat za izgradnju upotrebljavao `false` kao rezervnu oznaku odsutnosti, `false` iz v1 normalizira se u nepoznato, dok `true` iz v1 ostaje činjeničan podatak. Nepoznate verzije sheme sigurno se odbijaju, a zadnja valjana predmemorija ostaje dostupna. Svaki model v2 s kontekstom/mogućnošću koja nije `null` mora sadržavati `metadataEvidenceUrls[]` bez vjerodajnica i s HTTPS-om; u suprotnom provjera sheme ne uspijeva i predmemorija se ne zamjenjuje. Tablica kataloga prikazuje sva tri stanja kao `✓`, `✕` i `?`.

### Vođene kombinacije i MCP pristup

Potvrđene vrijednosti `familyId` preživljavaju preklapanje u vrijeme čitanja i pokreću čisti modul
`buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Obitelj se predlaže
samo kada najmanje dva različita pružatelja imaju aktivne veze i izlažu točan odabrani ID modela.
Onemogućeni modeli, neaktivni pružatelji, nedostajući ID-jevi modela, obitelji s jednim članom i nejasna podudaranja aliasa/prefiksa sigurno se odbijaju. Prijedlozi upotrebljavaju postojeću strategiju `priority`, pri čemu se najprije razvrstava najveća ponavljajuća mjesečna kvota; korisničko sučelje stvara ih samo putem `POST /api/combos`.

Vođeno korisničko sučelje nalazi se na `/dashboard/radar/combos`. Čita samo lokalne krajnje točke
`GET /api/radar/catalog` i `GET /api/combos/builder/options`. Nikad ne pokreće sinkronizaciju Radara,
ne čita vjerodajnice pružatelja niti izravno zapisuje u bazu podataka kombinacija.

MCP klijenti mogu čitati istu lokalnu projekciju pomoću `omniroute_radar_catalog` (`read:radar`). Neobavezni filtri `provider`, `familyId` i `enabledOnly` procjenjuju se nakon jednog lokalnog čitanja
`GET /api/radar/catalog`. Njegov zatvoreni izlaz uključuje metapodatke kataloga te pružatelja/model,
naziv za prikaz, `familyId`, kvotu, mogućnosti, stanje omogućenosti, podrijetlo i `disabledBy`; URL-ovi za postavljanje,
koraci, veze, adrese e-pošte, ključevi i podaci o preporukama nikad se ne vraćaju. Ovaj je alat
samo za čitanje i nikad ne poziva `/api/radar/sync`.
Kada je predmemorirani feed stariji od instaliranog kataloga, `meta.olderThanRelease` postavlja se na `true`, a alat vraća modele iz instaliranog kataloga s primijenjenim lokalnim prilagodbama i izbrisanim unosima.

### Oznake podrijetla

Svaki spojeni unos sadrži polje `origin` koje korisničko sučelje prikazuje kao značku:

- `"baseline"` — nepromijenjeno iz statičkog kataloga izdanja.
- `"radar"` — feed je osvježio jedno ili više polja.
- `"local"` — operator ima barem jednu lokalnu prilagodbu za ovaj unos (lokalne prilagodbe uvijek imaju prednost pred feedom prema pravilu 1, neovisno o tome što feed navodi).

---

## Lokalne površine — nikad posrednik za feedove

Obitelji lokalnih Radar ruta u nastavku podržavaju korisničko sučelje pod `src/app/api/radar/`:

| Ruta                                  | Metoda | Svrha                                                                                                                                      |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `/api/radar/catalog`                  | GET    | Vraća spojeni katalog (`getRadarCatalog()`) iz lokalne predmemorije.                                                                       |
| `/api/radar/sync`                     | POST   | Pokreće `syncRadar()` na strani poslužitelja; vraća rezultirajući status.                                                                  |
| `/api/radar/settings`                 | GET    | Vraća `{ optIn }`.                                                                                                                         |
| `/api/radar/settings`                 | POST   | Postavlja uključivanje putem `{ optIn: boolean }`.                                                                                         |
| `/api/radar/referrals`                | GET    | Vraća `{ fixed, campaigns, tier }` iz lokalne predmemorije — pogledajte [Poveznice za preporuke](#referral-links-free-credits) u nastavku. |
| `/api/radar/promotions`               | GET    | Vraća `{ promotions, meta }` iz lokalne predmemorije promocija.                                                                            |
| `/api/radar/promotions/sync`          | POST   | Pokreće `syncRadarPromotions()` na strani poslužitelja kada je korisnik uključen.                                                          |
| `/api/radar/promotions/{id}/feedback` | POST   | Šalje anonimni glas `works` ili `ended` kada je korisnik uključen u Radar sinkronizaciju.                                                  |
| `/api/radar/offers`                   | GET    | Vraća aktivne unose iz naslijeđene predmemorije ponuda.                                                                                    |
| `/api/radar/offers/sync`              | POST   | Pokreće `syncRadarOffers()` na strani poslužitelja kada je korisnik uključen.                                                              |
| `/api/radar/intel`                    | GET    | Vraća provjereni lokalni Intel i njegove metapodatke predmemorije.                                                                         |
| `/api/radar/intel/sync`               | POST   | Pokreće `syncRadarIntel()` na strani poslužitelja kada je korisnik uključen.                                                               |
| `/api/radar/status`                   | GET    | Vraća status lokalnih postavki/predmemorije samo za čitanje za katalog, preporuke, ponude i Intel, bez tajni.                              |
| `/api/radar/sync-all`                 | POST   | Pokreće sinkronizaciju na strani poslužitelja za katalog, preporuke, naslijeđene ponude, promocije i Intel. Vraća status za svaki feed.    |
| `/api/radar/local-model-state`        | GET    | Navodi trajno spremljena nadjačavanja i oznake tombstone za kontrole uređivanja/vraćanja.                                                  |
| `/api/radar/local-model-state`        | PATCH  | Postavlja ili briše provjerena polja nadjačavanja `displayName`/`enabled`.                                                                 |
| `/api/radar/local-model-state`        | PUT    | Stvara ili uklanja tombstone pomoću `{ provider, modelId, tombstoned }`.                                                                   |
| `/api/radar/local-model-state`        | DELETE | Briše uređiva polja nadjačavanja, uz očuvanje eventualnog tombstonea.                                                                      |

Preglednik razgovara s lokalnim poslužiteljem OmniRoute. Preuzimanja feedova pokreću se na strani poslužitelja u
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` i
`intelSync.ts`.

Sve Radar krajnje točke vraćaju `404` kada je `RADAR_ENABLED` isključen (pogledajte
[Zastavica](#flag-radar_enabled-default-off) iznad), a odgovore s pogreškama usmjeravaju kroz
`buildErrorBody()`/`sanitizeErrorMessage()` u skladu s pravilom repozitorija za sanitizaciju pogrešaka
(`docs/security/ERROR_SANITIZATION.md`).

### Autentikacija

Sve Radar krajnje točke zahtijevaju autentikaciju putem `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — kolačić sesije nadzorne ploče ili API ključ s opsegom upravljanja, isti mehanizam koji štiti ostatak od `/api/settings/*`. Provjera isključene zastavice `404` uvijek se izvršava **prije** provjere autentikacije, tako da instalacija s isključenim
`RADAR_ENABLED` ostaje bajtovski identična (nema upita za autentikaciju samo da bi se saznalo da površina ne postoji); kada je zastavica uključena, neautentificirani zahtjev dobiva `401` prije bilo kakvog čitanja ili pisanja u bazu podataka.

`GET /api/free-tier/summary` poslužuje katalog besplatne razine koji upotrebljava nadzorna ploča.
Trenutačni Radar overlay dostupan je svakom pozivatelju. Katalog izdanja služi kao zamjenska vrijednost kada trenutačni overlay nije dostupan.
Postojeći ukupni iznosi i `perModel` poštuju `?excludeTosAvoid=1`. Upotreba instance i preostali tokeni dostupni su samo nakon autentikacije.

- `source` daje `kind` kataloga (`release` ili `radar`), `version`,
  `generatedAt` i `servedAt` u UTC-u. Za izdanje je `version` `null`, a
  `generatedAt` je datum uređivanja kataloga izdanja.
- `realTokens` broji prihvatljive tokene koji se ponavljaju, pri čemu se svaka zajednička kvota broji jednom,
  isključujući unose ToS-`avoid`. `socialGatedTokens` prikazuje zaseban ukupni broj
  tokena iza društvenih ograničenja. Oba podatka koriste posluženi katalog i primjenjuju javna pravila za istaknute podatke
  bez obzira na filtar upita.
- `rowSum` sadrži metodu `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` i `retiredShare`. Zbraja ponavljajuće kvote redak po redak, uključujući
  prihvatljive istekle ponude. `rowSumSource` određuje izvor podataka ili izračun izdanja.
  Ako metoda izvora podataka nedostaje ili nije podržana, koristi se izračun izdanja. Klijenti
  trebaju prikazati zbroj redaka uz `realTokens` samo kada `rowSumSource`
  odgovara `source.kind`.
- `priceReference` je `{ yearlyUsd, lifetimeUsd, checkedAt }` kada posluženi izvor podataka Radara uključuje valjanu referencu. U suprotnom je `null`. `checkedAt` koristi
  `YYYY-MM-DD`.
- Svaki redak `perModel` uključuje `inRelease` za pripadnost isporučenom katalogu besplatnih modela
  i `routable` za pripadnost pružatelja lokalnom registru.
- `activePromotions` prikazuje `{ tokens, count, nextExpiry, asOf }` iz lokalne predmemorije
  promocija. Vrijednost je `null` kada je Radar onemogućen ili predmemorija nije dostupna.
  Pravila prihvatljivosti navedena su u odjeljku [Promocije](#promotions).

### Kako poslati informaciju o promociji

Upotrijebite [obrazac za slanje informacija o promocijama Radara na GitHubu](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
kako biste nam javili za ponudu pružatelja. Unesite naziv pružatelja, poveznicu na ponudu na njegovoj vlastitoj stranici i
što ponuda uključuje. Ako pružatelj nema stranicu s ponudom, povežite njegovu početnu stranicu i objasnite
gdje ste vidjeli ponudu u pojedinostima.

Dodajte datum završetka ako ga znate, mjesto na kojem ste vidjeli ponudu i zasebnu izvornu poveznicu ako je
imate. Ispunite obje potvrde. Potvrdni okvir za nagradu nije obavezan.
Polja za preporučnu poveznicu i uvjete preporučnog programa također su neobavezna i javna.

Osoba provjerava svaku informaciju prije nego što se ponuda objavi.

### Pravila kluba ponuda

1. Objava je informacija, a ne dokaz. Provjeravamo svaku ponudu prije nego što je dodamo na popis. Ako je pronađemo na vlastitoj stranici pružatelja, dobiva oznaku "Verified" i datum naše provjere. Ako je tamo ne možemo pronaći, i dalje može biti dodana na popis, označena kao neprovjerena.
2. Što prihvaćamo: kredite za registraciju, ponavljajuće kredite, vremenski ograničene promocije, modele koji su besplatni ograničeno vrijeme, bonuse iz službenog preporučnog programa pružatelja i ponude koje smo sami dogovorili.
3. Što nikada ne prihvaćamo: kodove trećih strana, dijeljene ključeve, skraćene poveznice, poveznice izvan domene pružatelja, trikove s više računa, zaobilaženja naplate, ponude "povežite svoj novčanik" i sve što zahtijeva softver treće strane. Samo stvarne ponude. Bez trikova.
4. Neke su poveznice preporučne poveznice. Većina je naših. Ako predložite ponudu koju odobrimo i uz nju pošaljete vlastitu preporučnu poveznicu, vaša se poveznica prikazuje uz tu ponudu 7 dana, pod uvjetom da uvjeti programa dopuštaju javnu objavu. Nakon toga ponuda se vraća na našu poveznicu ili na službenu stranicu. Svaka preporučna poveznica uz gumb ima oznaku "Referral link", a uz nju se nalazi službena poveznica. Navodimo samo preporučne programe čiji uvjeti dopuštaju javnu objavu.
5. Promocije ne mijenjaju naše brojke besplatnih tokena. Dok je promocija aktivna, prikazuje se kao označeni dodatak povrh službenog broja i nestaje kada promocija završi. U taj se dodatak ubrajaju samo promocije koje pružatelj navodi u tokenima. Krediti u dolarima ostaju izraženi u dolarima.
6. Botovi samo pronalaze ponude. Osoba odobrava svaku pojedinačno. Bot uklanja ponudu samo kada istekne ili kada je stranica koju smo provjerili nedostupna dva puta zaredom.
7. Prema zadanim postavkama ne čuvamo ime, korisničko ime ni tekst osobe koja je poslala informaciju. Želite nagradu? Označite potvrdni okvir u obrascu, dodajte svoju preporučnu poveznicu ili učinite oboje. Prva osoba koja pošalje ponudu za koju se utvrdi da je valjana dobiva nagradu nakon objave ponude. Preporučna poveznica koju pošaljete ostaje uz ponudu 7 dana (pogledajte točku 4), a sve što program isplati za registracije putem nje pripada vama. Oba polja za preporuke javna su, kao i ostatak problema.
8. Svatko može označiti ponudu kao "Works" ili "Ended". Broj glasova prikazuje se na kartici i ponovno se postavlja svaki put kada ponudu ponovno provjerimo. Tri ili više glasova "Ended", ako ih je više od glasova "Works", premještaju ponudu na početak naših provjera i dodaju napomenu "We're checking". Glasovi nikada ne uklanjaju ponudu. Ne pohranjujemo podatke o tome tko je glasao. Glasom se čuva samo izmijenjeni ID, a ograničenje protiv zlouporabe 10 minuta čuva izmijenjeni oblik vaše IP adrese.

## Promaknuća

Otvoriti** Promaknuća** u Radaru kako biste vidjeli ponude s potpisanog `GET /v1/promotions/latest` feeda. Stranica nadzorne ploče je `/dashboard/radar/offers`. Skriva unose u njihovom vremenu završetka i prikazuje datume početka i završetka kada ih feed dostavi.

Svaka kartica navodi uvjete, uključujući vrata poput potrebne kartice ili telefonskog broja. Ponude dostupne samo unutar davateljeva alata nose** Samo unutar alata** značka. Prikaz karata** Provjereno na stranici provajdera** ili** Nije provjereno** na temelju `verified`. Datum provjere pojavljuje se zasebno nakon** Provjereno na stranici davatelja na** ili** Provjereno ručno uključeno** , ovisno o načinu provjere. Krediti iskazani u dolarima prikazani su u dolarima. Kada kartica ima vezu preporuke,** Link preporuke** pojavljuje se pored** Prijavite se** . The** Službena stranica (bez preporuke)** poveznica se nalazi uz njega.

Preglednik čita `GET /api/radar/promotions` za učitavanje lokalne predmemorije. Može zatražiti osvježenje putem `POST /api/radar/promotions/sync`. `syncRadarPromotions()` preuzima feed nakon uključivanja i provjerava potpis prije raščlanjivanja i predmemoriranja sadržaja. Planer po satu osvježava predmemoriju promocija nakon što je stara najmanje šest sati. Jednaka verzija feeda ažurira vrijeme dohvaćanja. Neuspješno osvježavanje ostavlja predmemoriju dostupnom.

`GET /api/free-tier/summary` računa aktivne promocije zasebno u `activePromotions`. Ponuda ispunjava uvjete ako je započela, ima budući datum završetka, pruža API tokene i nema izlaza. Zbroj prihvaća dnevne, mjesečne i jednokratne token iznose. Dnevne količine koristiti 30 dana. Za svakog pružatelja, zbroj uzima najveći prihvatljiv iznos. Obje države provjere mogu ispunjavati uvjete. Ponavljajuća brojka, `rowSum` i `socialGatedTokens` izračunavaju se iz kataloga besplatnih razina.

Ponude koriste vlastiti potpisani artefakt, `GET /v1/offers/latest` i zasebnu predmemoriju. `syncRadarOffers()` preuzima feed kada je zastavica značajke omogućena i operater se uključio. Nakon prekida, feed također zahtijeva važeću radarsku propusnicu.

---

## Radar Intel, značka podrške i CLI

Intel je potpisani artefakt na `GET /v1/intel/latest`. Zatvoreni `RadarIntelFeedSchema` prihvaća samo rangiranje ELO -a u vlasništvu Radara koje je privatni kustos izveo iz potvrđenih usporedbi i činjeničnih delta age/count kataloga izvedenih iz potpisanih snimaka kataloga. Metodologija je fiksirana na početnu ocjenu 1000 i K = 32. Prazan poredak je valjan ako usporedba nije potvrđena; klijent ga nikad ne sintetizira.

`syncRadarIntel()` preuzima feed nakon uključivanja i provjerava točne bajtove odgovora s Ed25519 prije provjere valjanosti sheme. Nakon prekida, feed također zahtijeva važeći radarski prolaz. Novija verzija zamjenjuje lokalnu snimku, a ista verzija ažurira samo svoje vrijeme dohvaćanja. Upstream `404` vraća `{ status: "unpublished" }` i briše Intelovu predmemoriju. Ostale HTTP pogreške čuvaju predmemoriju. Glavna stranica radara prikazuje Intel vezu kada lokalni status prijavljuje dostupnu predmemoriju. Otvaranje `/dashboard/radar/intel` izravno prikazuje prazno stanje kada nema dostupne snimke.

`radar-supporter` značka prepoznaje rane pristaše Radara. Postojeće nagrade ostaju zabilježene. Radarska sinkronizacija više ne izdaje značku.

CLI izlaže `omniroute radar status` i `omniroute radar sync`. Oba komuniciraju s lokalnim OmniRoute API. `status` se čita `GET /api/radar/status`. `sync` šalje jedan `POST /api/radar/sync-all` i ispisuje rezultat za svaki feed.

---

## Preporučene veze (besplatni krediti)

Radar sinkronizira referalne veze iz samostalnog `GET /v1/referrals/latest` feeda prema vlastitom rasporedu. Feed je otvoren bez GitHub zvjezdice.

```ts
// GET /v1/referrals/latest response body (Ed25519-signed, same pinned key as
// the catalog feed):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministic: max(updatedAt) across referral
                                  // links, so two identical requests produce the exact
                                  // same signed bytes/signature
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure extends RadarReferral with optional disclosure fields.
```

Tijelo ne nosi `tier` polje. `x-omniroute-feed-tier` zaglavlje odgovora je izvor za posluženi sloj (`referralsSync.ts::syncRadarReferrals`); absent/unrecognized zaglavlje degradira na `"community"`, najmanje privilegiranu pretpostavku. `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) potvrđuje cijelo tijelo. Oba popisa koriste `RadarReferralWithDisclosureSchema`, koji proširuje `RadarReferralSchema` s neobaveznim poljima `officialUrl`, `userBenefit`, `projectBenefit` i `termsUrl`. Parser zanemaruje neispravno opcijsko polje i zadržava ostatak unosa. Svaka preporuka URL mora koristiti HTTPS.

Polje `referrals` ugrađeno u OLD katalog na `RadarFeedSchema` (`feedSchema.ts`) čuva se za usklađivanje s već predmemoriranim izvorima kataloga, ali ga `getRadarReferrals()` više ne čita — pogledajte [Accessor](#accessor) u nastavku.

### Sinkronizacija

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) obrađuje mrežne zahtjeve za preporuke. Vraća `disabled` kada je zastavica isključena i `opt_out` kada je sinkronizacija isključena. Preuzima `${RADAR_FEED_URL}/v1/referrals/latest` pomoću istih nadjačavanja `RADAR_FEED_URL` i `RADAR_FEED_PUBKEY` fork-a kao i katalog. Feed preporuka ostaje otvoren bez radarske propusnice. Klijent provjerava potpis Ed25519 preko točnih bajtova odgovora (`verifyFeedBytes`), provjerava feed u odnosu na `RadarReferralsFeedSchema` i sprema ga u `radar_referrals_cache` tablicu (migracija `142_radar_referrals_cache.sql`), odvojeno od `radar_feed_cache`. Kapica odgovora od 10 MB i donja granica `generatedAt` odbijaju dolazni feed stariji od predmemoriranog, štiteći od ponovnog reproduciranja starijeg potpisanog artefakta. Prihvaća se jednaka vremenska oznaka: poslužitelj namjerno daje zajednici i varijantama upućivanja uživo isti deterministički `generatedAt`, tako da se potpisani korisni teret i posluženi sloj mogu promijeniti bez promjene temeljnog skupa veza. Nikad ne baca — uvijek vraća objekt statusa; greške nikada ne nose trag stoga u `reason`.

Dva okidača održavaju predmemoriju preporuka toplom, oba neovisna o vlastitom 24-satnom ritmu kataloga:

- **Sinkronizacija pri čitanju** — nakon uključivanja, `GET /api/radar/referrals` poziva `syncRadarReferrals()` inline kad god predmemorija nedostaje ili barem `REFERRALS_STALE_MS` star (6h, `shouldSyncReferralsOnRead()`), prije posluživanja odgovora. To je ono što čini fiksne veze "uvijek aktualnim" za sljedeće učitavanje nadzorne ploče, bez čekanja na pozadinskom mjeraču vremena.
- **Bočna sinkronizacija planera** — `radarSchedulerTick()` (`scheduler.ts`) neovisno ocjenjuje zastarjelost preporuka na istoj satnici koja se koristi za katalog, pozivajući `syncRadarReferrals()` kada dospije. Ovo se izvodi neovisno o tome je li sam katalog bio zbog te kvačice i nikada ne utječe na oblik `RadarTickResult`(samo nuspojava najboljeg pokušaja, progutano zbog pogreške).

### Pristupnik

`src/lib/radar/index.ts` izvozi dva pristupnika samo za čitanje. Vraćaju prazne rezultate kada je zastavica isključena, sinkronizacija nema pristanak ili predmemorija nedostaje ili je nevažeća.

- `getRadarReferrals()` čita fiksne veze i kampanje sa `radar_referrals_cache` i potvrđuje ih sa `RadarReferralsFeedSchema`. `filterLiveCampaigns()` čuva kampanje bez datuma završetka i one čiji je `validUntil` u budućnosti. Kampanja pada iz odgovora u vrijeme završetka.
- `getDefaultReferralFor(provider)` → `fixed` preporuka sa `isDefault: true` za tog pružatelja, ili `null`. Gleda samo `fixed` — kampanja se nikada ne koristi kao "zadana" veza pružatelja usluga.

Stvarno pravilo "koja je preporuka zadana za pružatelja" postoji u `findDefaultReferral()` (`src/lib/radar/referrals.ts`), maloj čistoj funkciji s** nema DB uvoza** — sigurno je uvesti u `"use client"` komponentu. `getRadarReferrals`/ `getDefaultReferralFor` (u `index.ts`) povući `@/lib/db/radar` i stoga ostati samo na poslužitelju; nadzorna ploča pružatelja uvozi `referrals.ts` izravno umjesto `index.ts` (pogledajte dolje) kako bi se izbjeglo spajanje `better-sqlite3` u preglednik.

### `GET /api/radar/referrals`

Slijedi potpuno isti redoslijed ulaza kao i svaka druga radarska ruta: `RADAR_ENABLED` isključeno → `404` (prvo označeno, inercija identična bajtu); neovjeren → `401`; inače pokreće sinkronizaciju pri čitanju (vidi gore) kada je ustajao, tada `200` sa `{ fixed, campaigns, tier }` — `tier` dolazi ravno iz (moguće upravo osvježenog) retka predmemorije i čisto je informativan. Nikada ne proksira feed poslužitelj izravno — vlastiti izvor rute ne sadrži `fetch(` poziv; mreža se uvijek događa samo unutar `syncRadarReferrals()`, isti princip samo lokalne predmemorije kao i `/api/radar/catalog`.

### Nadzorna ploča UI — Kartica "Besplatni krediti" na `/dashboard/radar`

Ponovno koristi postojeću Radar stranicu (`src/app/(dashboard)/dashboard/radar/page.tsx`) kao drugu karticu umjesto nove rute — manje routing/i18n površine za značajku koja je varijacija podataka koje stranica već dohvaća. Nakon odabira, traka s karticama nudi** Katalog** (postojeća tablica) i** Besplatni krediti** :

- Prikazuju se karte čiji `requiredAction` počinje sa `Referral link · Prefer no referral?`** Link preporuke** pokraj** Prijavite se** , sa** Službena stranica (bez preporuke)** uz to. Službena veza je primarna kada je `userBenefit` odsutan ili `null`. Uvjeti programa imaju vlastitu poveznicu kada su dostupni.
- Kartice čija radnja počinje sa `No referral ·` pokazuju samo službeni link. Naslijeđene kartice prikazuju njihove postojeće upute i a** Zatraži kredite** link.
- Kampanje prikazuju datum završetka kada postoji. Veze se otvaraju u novoj kartici sa `noopener noreferrer`.

### Zaglavlje pružatelja usluga

Naziv pružatelja vodi do službene web stranice. Kada je preporuka dostupna, prikazuje se `ReferralDisclosure`** Link preporuke** pokraj** Prijavite se** . Službena stranica je primarna radnja. Uvjeti programa imaju vlastitu poveznicu kada su dostupni.

`ProviderDetailPageClient` čita fiksnu listu iz `GET /api/radar/referrals`. Radarski unos daje veze zaglavlja kada je njegova vrsta `fixo`, `isDefault` je istina, `referralDisclosureOf(requiredAction)` vraća `"referral"`, a `officialUrl` je prisutan. Njegov službeni URL i preporuka imaju prednost nad vezama na katalog.

Ako nijedan radarski unos ne ispunjava uvjete, `resolveProviderHeaderLinks()` koristi katalog `website` i izborni `referral`. Ovo pokriva onemogućen Radar, sinkronizaciju bez pristanka, praznu predmemoriju i davatelja bez zadane preporuke. Naslijeđene sponzorske veze koriste katalog URL.

`ProviderSchema` provjerava neobavezno polje `referral` na konstantama pružatelja:

- `url` je HTTPS preporuka URL.
- `userBenefitKey` je ključ u engleskim porukama UI ili `null`.
- `termsUrl` je potreban HTTPS URL za uvjete programa.

---

## Kako samostalno postaviti feed

Fork ili samoposlužitelj koji želi potpunu kontrolu nad katalogom može objaviti vlastiti feed bez diranja koda klijenta. Svaki statički host koji postavlja zaglavlja odgovora po stazi može ga poslužiti.

1. Izgradite JSON katalog koji zadovoljava `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) sa `schemaVersion: 2`. Svakoj novoj snimci dajte veći `version` od one prethodne. Vidi [kat verzije](#version-floor).
2. Potpišite točne bajtove datoteke s parom ključeva Ed25519. Poslužite datoteku na `GET /v1/catalog/latest` s base64 potpisom u `x-omniroute-feed-signature` zaglavlju odgovora. Objavite datoteku i njen potpis zajedno, jer OmniRoute odbija tijelo koje ne odgovara njegovom potpisu. Također postavite `x-omniroute-feed-tier` na `community`. Bez tog zaglavlja, OmniRoute koristi `tier` polje potpisanog tijela. OmniRoute šalje `x-omniroute-radar-schema: 2` sa zahtjevom za katalogom, a statički host ga može ignorirati.
3. Postavite `RADAR_FEED_URL` na novu bazu URL i `RADAR_FEED_PUBKEY` na odgovarajući javni ključ (base64-DER SPKI ili PEM) — pogledajte [referencu env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. S omogućenim radarskim ekranima, uključite se putem `POST /api/radar/settings` (`{ optIn: true }`).

Nisu potrebne nikakve druge promjene koda — `verifyFeedBytes()` preuzima nadjačavanje automatski (`getFeedPublicKeys()` u `src/lib/radar/pinnedKeys.ts`), a usporedba verzija, provjera valjanosti sheme i pravila spajanja primjenjuju se identično na feed koji sam hostira.

Veze za preporuku (pogledajte [Veze za preporuku (besplatni krediti)](#referral-links-free-credits) iznad) su zaseban, neobavezan artefakt: fork koji služi samo `/v1/catalog/latest` i dalje radi u potpunosti — `syncRadarReferrals()` degradira na `{ status: "error" }` na `404` iz `/v1/referrals/latest` i predmemorija jednostavno ostaje prazna, tako da `GET /api/radar/referrals` nastavlja vraćati `{ fixed: [], campaigns: [], tier: null }` umjesto da zakaže ostatak stranice. Da biste također ponudili referentne veze, poslužite `GET /v1/referrals/latest` zadovoljavajući `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) i potpišite ga istim parom ključeva Ed25519 kao feed kataloga.

Promocije koriste dodatni `GET /v1/promotions/latest` artefakt. Poslužite oblik koji je prihvatio `parseRadarPromotionsFeed()` u `src/lib/radar/promotionsSchema.ts`. Postavite `x-omniroute-feed-tier` zaglavlje odgovora na `live` i potpišite točne bajtove istim ključem.

Intel je opcionalan na isti način. Samoposlužitelj može poslužiti `GET /v1/intel/latest` koristeći `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) i potpisati točne bajtove dijeljenim ključem Ed25519. `404` s ove krajnje točke briše lokalnu Intelovu predmemoriju.

---

## Povezana dokumentacija

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — obrazac
  odgovora s pogreškom koji slijede rute `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — referenca za `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

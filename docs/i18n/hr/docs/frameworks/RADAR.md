# Radar Free-Model Catalog (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Izvor istine:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Granica dokaza za hostanu uslugu:** pravila na strani poslužitelja opisana ovdje provjerena su
> 2026-09-01 protiv namjerno privatnog Radar poslužitelja na točnoj reviziji
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Ta implementacija nije distribuirana u ovom
> OSS repozitoriju; dostupnost hostane usluge i dalje je zasebno operativno stanje.

Radar je **neobavezni dodatak** koji preko osnovnog kataloga izdanja (`FREE_MODEL_BUDGETS` u
`open-sse/config/freeModelCatalog.data.ts`) prikazuje potpisani, svježe kurirani katalog
besplatnih modela. Postoji zato što se stanje besplatnog sloja mijenja brže od ritma izdanja —
pružatelji dodaju, smanjuju ili ukidaju besplatne kvote između izdanja, a osnovni se katalog može
osvježiti samo kada izađe nova verzija.

Katalog izdanja dostupan je bez označavanja GitHub repozitorija zvjezdicom. Radar osvježava
ograničenja i status u trenutku čitanja te može dodati novootkrivene modele između izdanja.
Operateri mogu lokalno sakriti i vratiti modele. Pogledajte [Pravila spajanja nadogradnje u trenutku čitanja](#read-time-overlay-merge-rules).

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

Feed load je potpisan s Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) provjerava potpis preko** bajtovi točnog odgovora** primljen preko žice — korisni teret nikada se ponovno ne serijalizira prije verifikacije, tako da ponovno kodiranje bajt za bajt ne može tiho poništiti ili zaobići provjeru potpisa. Neuspjeh verifikacije (`invalid_signature`) prekida sinkronizaciju prije nego što se sadržaj analizira ili pohrani u predmemoriju.

### Zakačeni javni ključ + rotacija

Javni ključevi za provjeru prikvačeni su u `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Ključ koji danas potpisuje dolazi prvi, a izvanmrežni rezervni ključ već je prikvačen nakon njega, tako da rotacija ne čeka puštanje klijenta. Feed provjerava kada bilo koji prikvačeni ključ prihvaća njegov potpis. Prilikom rotacije, novi ključ za potpisivanje pomiče se prema naprijed, a stari ostaje dok se svaki predmemorirani feed ne potpiše ponovno. `RADAR_FEED_PUBKEY` zamjenjuje cijeli niz, tako da fork ne nasljeđuje rezervni ključ.

### Fork-friendly env nadjačava

Dvije env vars dopuštaju forksovima i samoposlužiteljima usmjeravanje klijenta na njihov vlastiti feed umjesto na zadanu OmniRoute uslugu — U nastavku pogledajte [Kako sami hostirati feed](#how-to-self-host-a-feed) :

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

Feed dohvaćen prije nekoliko minuta može sadržavati brojke stare tjedne, tako da sam `fetchedAt` ne može reći operateru je li preklapanje svježije od osnovne linije na kojoj se nalazi. Oba su ustrajna u `radar_feed_cache`, vraćena od strane `getRadarCatalog().meta`, a odvojeno prijavljena od strane `GET /api/radar/status`. Redak predmemoriran prije nego što je stupac `generated_at` postojao (migracija 163) čita se unazad kao `null` — unknown ostaje nepoznat umjesto da posuđuje vrijeme dohvaćanja. `radar_referrals_cache` je zadržao svoj vlastiti `generated_at` od migracije 142.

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

Promocije zahtijevaju `live` u zaglavlju i vraćaju `wrong_tier` za bilo koju drugu vrijednost. Naslijeđene ponude i Intel ne čitaju zaglavlje. Oni pohranjuju `live` nakon što prihvate potpisani feed.

---

## Otključavanje zvjezdicom

Feedov `GET /health` prijavljuje `starGate` s vrijednošću `mode` (`off` ili `enforce`) i
`enforceAfter` (vremenska oznaka ili `null`). Vrata su trenutačno `off`. Pristup se mijenja
samo kada feed poslužitelj postavi `mode` na `enforce` i kada dosegne bilo koju vremensku
oznaku `enforceAfter`. Ako je `enforceAfter` postavljen na `null`, prisilna primjena počinje
odmah.

Kada prisilna primjena započne, ažuriranja kataloga uživo, promocije, ponude i Intel
zahtijevaju zvjezdicu na [GitHub repozitoriju OmniRoute](https://github.com/cheaper-inference/OmniRoute).
Javne stranice, ukupni brojevi i metodologija kataloga, preporuke i stanje feeda dostupni su
bez zvjezdice. Katalog izdanja također ostaje dostupan. Usmjeravanje,
`/v1/models` i `auto` koriste katalog izdanja.

### Autorizacija i provjera

1. Odaberite **Otključaj pomoću GitHuba** na nadzornoj ploči Radar ili Free Tiers kada se
   pojavi kartica za otključavanje. U terminalu pokrenite `omniroute radar star`.
2. Unesite prikazani kôd na [github.com/login/device](https://github.com/login/device)
   i autorizirajte uređaj. GitHubov tok uređaja ne zahtijeva OAuth opsege.
3. OmniRoute šalje token poslužitelju Radar feeda. Radar provjerava vašu zvjezdicu i vraća
   potpisanu propusnicu. Nadzorna ploča ponovno pokušava sinkronizaciju kada provjera uspije
   i sinkronizacija je omogućena. Ako Radar ne može pronaći zvjezdicu, dodijelite zvjezdicu
   repozitoriju i odaberite **Provjeri ponovno** ili upotrijebite `--recheck` za ponovnu
   uporabu pohranjenog tokena.

OmniRoute poziva `POST https://github.com/login/device/code` za zahtjev kôda i
`POST https://github.com/login/oauth/access_token` za dohvaćanje tokena. Radar
provjeru zvjezdice repozitorija obavlja na svom feed poslužitelju. Tijekom sinkronizacije
OmniRoute pokušava obnoviti propusnicu kada se približava isteku ili nakon što feed prijavi
da je istekla.

### Pohrana i uklanjanje

OmniRoute pohranjuje propusnicu, GitHubov token, prijavu i istek propusnice u lokalnu
SQLite tablicu `radar_settings`. Propusnicu i token u mirovanju šifrira kada je konfiguriran
`STORAGE_ENCRYPTION_KEY`. Bez tog ključa pohranjuje ih kao običan tekst. Feed poslužitelj ne
pohranjuje token ni propusnicu.

Za uklanjanje autorizacije pokrenite `omniroute radar star --forget` ili pošaljite
autentificirani `DELETE /api/radar/star` nadzornoj ploči. Obje mogućnosti brišu pohranjenu
propusnicu i token, zajedno s prijavom i istekom propusnice. Isključivanje sinkronizacije
Radara također ih briše.

### CLI mogućnosti

| Mogućnost   | Ponašanje                                                 |
| ----------- | --------------------------------------------------------- |
| `--status`  | Prikazuje trenutačno stanje otključavanja.                |
| `--forget`  | Briše lokalnu autorizaciju.                               |
| `--recheck` | Ponovno provjerava zvjezdicu pomoću pohranjenog tokena.   |
| `--json`    | Zapisuje rezultat kao JSON. Upit uređaja šalje na stderr. |

Pri svakom pokretanju upotrijebite jednu od mogućnosti `--status`, `--forget` ili `--recheck`.
`--json` se može kombinirati s bilo kojom od njih.

### Lokalne rute nadzorne ploče

Ove rute zahtijevaju autentifikaciju i omogućenu zastavicu `RADAR_ENABLED`.

| Metoda   | Ruta                      | Ponašanje                                            |
| -------- | ------------------------- | ---------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Pokreće autorizaciju uređaja i vraća korisnički kôd. |
| `POST`   | `/api/radar/star/poll`    | Dohvaća autorizaciju i provjerava zvjezdicu.         |
| `POST`   | `/api/radar/star/recheck` | Provjerava zvjezdicu pomoću spremljenog tokena.      |
| `DELETE` | `/api/radar/star`         | Briše spremljenu autorizaciju.                       |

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

## Promocije

Otvorite **Promocije** u Radaru kako biste vidjeli ponude iz potpisanog feeda
`GET /v1/promotions/latest`. Stranica nadzorne ploče nalazi se na adresi
`/dashboard/radar/offers`. Sakriva unose nakon njihovog vremena završetka
i prikazuje datume početka i završetka kada ih feed isporučuje.

Svaka kartica navodi uvjete, uključujući ograničenja poput obavezne kartice ili telefonskog broja.
Ponude dostupne samo unutar alata pružatelja imaju oznaku **Samo unutar alata**.
Kartice prikazuju **Potvrđeno na stranici pružatelja** ili **Nije potvrđeno**, ovisno o vrijednosti `verified`.
Datum provjere prikazuje se zasebno nakon oznake **Provjereno na stranici pružatelja na dan** ili
**Ručno provjereno na dan**, ovisno o načinu provjere.
Krediti navedeni u dolarima prikazuju se u dolarima.
Kada kartica ima poveznicu za preporuku, uz **Registriraj se** prikazuje se **Poveznica za preporuku**.
Poveznica **Službena stranica (bez preporuke)** nalazi se uz nju.

Preglednik čita `GET /api/radar/promotions` kako bi učitao lokalnu predmemoriju. Može zatražiti
osvježavanje putem `POST /api/radar/promotions/sync`. `syncRadarPromotions()` preuzima feed nakon
uključivanja i provjerava potpis prije raščlambe i predmemoriranja korisnog sadržaja.
Satni planer osvježava predmemoriju promocija kada je stara najmanje šest sati.
Ista verzija feeda ažurira vrijeme dohvaćanja. Neuspješno osvježavanje ostavlja predmemoriju dostupnom.

`GET /api/free-tier/summary` zasebno broji aktivne promocije u `activePromotions`.
Ponuda ispunjava uvjete ako je započela, ima budući datum završetka, pruža API tokene i nema
ograničenja. Zbroj obuhvaća dnevne, mjesečne i jednokratne količine tokena. Dnevne količine koriste
30 dana. Za svakog pružatelja zbroj uzima najveću prihvatljivu količinu. Oba stanja provjere mogu
ispunjavati uvjete. Ponavljajuća vrijednost, `rowSum` i `socialGatedTokens` izračunavaju se
iz kataloga besplatne razine.

---

## Radar Intel, značka podržavatelja i CLI

Intel je potpisani artefakt na `GET /v1/intel/latest`. Zatvorena shema `RadarIntelFeedSchema` prihvaća
samo ELO rangiranja u vlasništvu Radara koja je privatni kustos izveo iz potvrđenih usporedbi te činjenične
razlike u starosti/broju kataloga izvedene iz potpisanih snimki kataloga. Metodologija je fiksirana na početnu
ocjenu 1000 i K=32. Prazno rangiranje valjano je kada nijedna usporedba nije potvrđena; klijent ga nikada ne
generira.

`syncRadarIntel()` preuzima javni feed nakon uključivanja i provjerava točne bajtove odgovora pomoću Ed25519 prije
validacije sheme. Novija verzija zamjenjuje lokalnu snimku, a verzija koja joj je jednaka ažurira samo vrijeme
dohvaćanja. Uzvodni `404` vraća `{ status: "unpublished" }` i briše Intelovu predmemoriju. Ostale HTTP pogreške
zadržavaju predmemoriju. Glavna stranica Radara prikazuje poveznicu na Intel kada lokalni status prijavi dostupnu
predmemoriju. Izravnim otvaranjem stranice `/dashboard/radar/intel` prikazuje se prazno stanje kada snimka nije dostupna.

Značka `radar-supporter` prepoznaje rane podržavatelje Radara. Postojeće nagrade ostaju zabilježene. Sinkronizacija Radara više ne dodjeljuje značku.

CLI izlaže `omniroute radar status` i `omniroute radar sync`. Obje naredbe komuniciraju s lokalnim API-jem OmniRoutea. `status` čita `GET /api/radar/status`. `sync` šalje jednu naredbu `POST /api/radar/sync-all` i ispisuje rezultat za svaki feed.

---

## Referalne poveznice (besplatni krediti)

Radar sinkronizira referalne poveznice iz samostalnog feeda `GET /v1/referrals/latest`
prema vlastitom rasporedu. Feed je otvoren bez GitHub zvjezdice.

```ts
// tijelo odgovora GET /v1/referrals/latest (potpisano Ed25519 ključem, isti fiksirani ključ kao
// kod kataloškog feeda):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministički: max(updatedAt) među referalnim
                                  // poveznicama, tako da dva jednaka zahtjeva proizvode potpuno
                                  // iste potpisane bajtove/potpis
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure proširuje RadarReferral neobaveznim poljima za objavu.
```

Tijelo ne sadrži polje `tier`. Zaglavlje odgovora `x-omniroute-feed-tier` izvor je
posluženog sloja
(`referralsSync.ts::syncRadarReferrals`); nedostajuće/neprepoznato zaglavlje vraća se na
`"community"`, pretpostavku s najmanjim privilegijama. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) provjerava cijelo tijelo. Oba popisa koriste
`RadarReferralWithDisclosureSchema`, koji proširuje `RadarReferralSchema` neobaveznim
poljima `officialUrl`, `userBenefit`, `projectBenefit` i `termsUrl`. Parser zanemaruje
neispravno neobavezno polje i zadržava ostatak unosa. Svaka referalna poveznica mora
upotrebljavati HTTPS.

Staro polje `referrals` ugrađeno u katalog na `RadarFeedSchema` (`feedSchema.ts`) zadržava
se radi kompatibilnosti unatrag s već predmemoriranim kataloškim feedovima, ali
`getRadarReferrals()` ga više ne čita — pogledajte odjeljak [Pristupnik](#accessor) u
nastavku.

### Sinkronizacija

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) JEDINI je modul koji pristupa mreži
zbog referala i točno oponaša ugovor funkcije `syncRadar()`: zastavica isključena
→ `disabled`; privola nije dana → `opt_out`; preuzima `${RADAR_FEED_URL}/v1/referrals/latest`
(iste nadjačane vrijednosti `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` za fork kao i kod
kataloga), provjerava potpis Ed25519 nad točnim bajtovima odgovora
(`verifyFeedBytes`), provjerava prema `RadarReferralsFeedSchema` i sprema u tablicu
`radar_referrals_cache` (migracija `142_radar_referrals_cache.sql`) — tablicu potpuno
odvojenu od kataloške `radar_feed_cache`. Ograničenje odgovora od 10 MB i donja granica
`generatedAt` odbijaju dolazni feed stariji od predmemoriranog, štiteći od ponovne
reprodukcije starijeg potpisanog artefakta. Jednaka vremenska oznaka prihvaća se:
poslužitelj namjerno dodjeljuje zajednici i aktivnim varijantama referala istu
determinističku vrijednost `generatedAt`, tako da se potpisani sadržaj i posluženi sloj
mogu promijeniti bez promjene skupa poveznica u pozadini. Nikad ne izbacuje iznimku — uvijek
vraća objekt statusa; pogreške u `reason` nikad ne sadrže trag stoga
(stack trace).

Dva okidača održavaju predmemoriju referala ažurnom, neovisno o vlastitoj kataloškoj
periodi od 24 sata:

- **Sinkronizacija pri čitanju** — nakon davanja privole, `GET /api/radar/referrals` poziva
  `syncRadarReferrals()` izravno kad god predmemorija nedostaje ili je stara najmanje
  `REFERRALS_STALE_MS` (6 h, `shouldSyncReferralsOnRead()`), prije posluživanja odgovora.
  Time fiksne poveznice postaju „uvijek aktualne” već pri sljedećem učitavanju nadzorne
  ploče, bez čekanja na pozadinski mjerač vremena.
- **Bočna sinkronizacija planera** — `radarSchedulerTick()` (`scheduler.ts`) neovisno
  procjenjuje zastarjelost referala na istom satu koji se upotrebljava za katalog i poziva
  `syncRadarReferrals()` kada je to potrebno. To se izvršava bez obzira na to je li sam
  katalog u tom ciklusu trebao sinkronizaciju i nikad ne utječe na oblik rezultata
  `RadarTickResult` (samo najbolji mogući bočni učinak, pogreška se zanemaruje).

### Pristupnik

`src/lib/radar/index.ts` izvozi dva pristupnika samo za čitanje. Vraćaju prazne rezultate
kada je zastavica isključena, sinkronizacija nema privolu ili predmemorija nedostaje ili
nije valjana.

- `getRadarReferrals()` čita fiksne poveznice i kampanje iz `radar_referrals_cache` te ih
  provjerava pomoću `RadarReferralsFeedSchema`. `filterLiveCampaigns()` zadržava kampanje
  bez datuma završetka i one čiji je `validUntil` u budućnosti. Kampanja nestaje iz
  odgovora u trenutku završetka.
- `getDefaultReferralFor(provider)` → referal iz `fixed` s `isDefault: true` za tog
  pružatelja ili `null`. Gleda samo `fixed` — kampanja se nikad ne upotrebljava kao
  „zadana” poveznica pružatelja.

Stvarno pravilo „koji je referal zadani za pružatelja” nalazi se u
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), maloj čistoj funkciji **bez
uvoza DB-a** — sigurno ju je uvesti u komponentu `"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (u `index.ts`) uvoze `@/lib/db/radar` i stoga ostaju samo na
poslužitelju; nadzorna ploča pružatelja izravno uvozi `referrals.ts` umjesto `index.ts`
(pogledajte u nastavku) kako bi se izbjeglo uključivanje `better-sqlite3` u preglednik.

### `GET /api/radar/referrals`

Slijedi potpuno isti redoslijed provjera kao i svaka druga Radar ruta:
`RADAR_ENABLED` isključeno → `404` (provjerava se prvo, identična inercija bajtova);
neautorizirano → `401`; u suprotnom pokreće sinkronizaciju pri čitanju (pogledajte gore)
kada je sadržaj zastario, a zatim vraća `200` s `{ fixed, campaigns, tier }` — `tier`
dolazi izravno iz retka predmemorije (koji je možda upravo osvježen) i isključivo je
informativan. Nikad ne prosljeđuje feed izravno s poslužitelja — vlastiti izvor rute ne
sadrži poziv `fetch(`; mrežni pristup događa se samo unutar `syncRadarReferrals()`, prema
istom načelu korištenja samo lokalne predmemorije kao kod `/api/radar/catalog`.

### Sučelje nadzorne ploče — kartica „Besplatni krediti” na `/dashboard/radar`

Ponovno upotrebljava postojeću stranicu Radara
(`src/app/(dashboard)/dashboard/radar/page.tsx`) kao drugu karticu umjesto nove rute —
manja površina za usmjeravanje/i18n za značajku koja je varijacija podataka koje stranica
već dohvaća. Nakon davanja privole traka kartica nudi **Katalog** (postojeća tablica) i
**Besplatni krediti**:

- Kartice čiji `requiredAction` počinje s `Referral link · Prefer no referral?` prikazuju
  **Referral link** uz **Sign up**, s poveznicom **Official page (no referral)** pokraj njih.
  Službena je poveznica primarna kada `userBenefit` nedostaje ili je `null`. Uvjeti
  programa imaju vlastitu poveznicu kada je dostupna.
- Kartice čija radnja počinje s `No referral ·` prikazuju samo službenu poveznicu. Naslijeđene
  kartice prikazuju postojeće upute i poveznicu **Claim credits**.
- Kampanje prikazuju datum završetka kada je dostupan. Poveznice se otvaraju u novoj kartici uz `noopener noreferrer`.

### Zaglavlje pružatelja

Naziv pružatelja povezan je sa službenim web-mjestom. Kada je preporuka dostupna,
`ReferralDisclosure` prikazuje **Referral link** uz **Sign up**. Službena je stranica
primarna radnja. Uvjeti programa imaju vlastitu poveznicu kada je dostupna.

`ProviderDetailPageClient` dohvaća fiksni popis iz `GET /api/radar/referrals`.
Unos Radara pruža poveznice zaglavlja kada je njegova vrsta `fixo`, `isDefault` je true,
`referralDisclosureOf(requiredAction)` vraća `"referral"`, a `officialUrl` je
prisutan. Njegov službeni URL i preporuka imaju prednost pred poveznicama kataloga.

Ako nijedan unos Radara ne ispunjava uvjete, `resolveProviderHeaderLinks()` upotrebljava
`website` kataloga i neobavezni `referral`. Time su obuhvaćeni onemogućeni Radar,
sinkronizacija bez pristanka, prazan predmemorirani sadržaj i pružatelj bez zadane preporuke.
Naslijeđene poveznice sponzora upotrebljavaju URL kataloga.

`ProviderSchema` provjerava neobavezno polje `referral` u konstantama pružatelja:

- `url` je HTTPS URL preporuke.
- `userBenefitKey` je ključ u porukama sučelja na engleskom jeziku ili `null`.
- `termsUrl` je obavezni HTTPS URL za uvjete programa.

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

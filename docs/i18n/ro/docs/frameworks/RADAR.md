# Radar Free-Model Catalog (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Sursa de adevăr:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Limita dovezilor pentru serviciul găzduit:** regulile de pe server descrise aici au fost verificate la
> 2026-09-01 împotriva serverului Radar menținut intenționat privat, la revizia exactă
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Implementarea respectivă nu este distribuită în
> acest depozit OSS; disponibilitatea serviciului găzduit rămâne o stare operațională separată.

Radar este un **supliment opțional** care suprapune un catalog semnat și actualizat recent de modele gratuite peste versiunea de bază (`FREE_MODEL_BUDGETS` din
`open-sse/config/freeModelCatalog.data.ts`). Există deoarece peisajul nivelului gratuit evoluează
mai rapid decât ritmul lansărilor — furnizorii adaugă, reduc sau întrerup cotele gratuite între
versiuni, iar catalogul de bază poate fi actualizat doar atunci când este lansată o versiune nouă.

Catalogul versiunii este disponibil fără o stea pe GitHub. Radar actualizează limitele și
starea la momentul citirii și poate adăuga modele descoperite recent între versiuni. Operatorii
pot ascunde și restaura local modelele. Consultați [Regulile de îmbinare a suprapunerii la momentul citirii](#read-time-overlay-merge-rules).

---

## Starea livrării

| Zonă                   | Comportamentul clientului                                                                                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Catalog semnat         | `RADAR_ENABLED` activează Radar. Optarea activează descărcările pe partea serverului cu verificare Ed25519, stocare locală în cache și suprascrieri ale modelelor la citire. |
| Linkuri de recomandare | Un flux semnat separat furnizează linkuri fixe și campanii conform propriului program de reîmprospătare.                                                                     |
| Promoții               | Un flux semnat furnizează pagina Promoții. Cardurile afișează valoarea, condițiile, datele și starea verificării.                                                            |
| Intel                  | Un flux semnat separat furnizează clasamentele, prospețimea catalogului și modificările catalogului. Pagina Radar trimite către Intel atunci când este disponibil un cache.  |
| CLI                    | Comenzile `omniroute radar status` și `omniroute radar sync` utilizează API-ul local.                                                                                        |

---

## Cititor de anunțuri publice

Cititorul generic de anunțuri este separat de indicatorul de funcționalitate Radar. Pagina principală
a tabloului de bord și vizualizatorul Jurnal de modificări preiau fișierul public `news.json` al
repository-ului printr-un simplu `GET` către `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`).
Nu trimit nicio setare Radar, solicitare, configurație de furnizor, înregistrare de utilizare sau
stare locală de închidere.

`news.json` utilizează schema închisă v2 implementată de `parseNewsPayload()`:

- `schemaVersion: 2` și o colecție `items[]` cu dimensiune limitată;
- valori stabile și unice pentru `id`-urile anunțurilor;
- câmpuri explicite `active` și `publishedAt` în format ISO;
- text în engleză obligatoriu, cu text localizat opțional;
- linkuri HTTPS opționale, fără credențiale, și o pictogramă din lista permisă;
- selectarea anunțurilor active de la cel mai nou la cel mai vechi, revenire la limba engleză în lipsa
  traducerii și închiderea locală per ID.

Parserul acceptă temporar forma singulară anterioară `{ active, title, message, ... }`, astfel încât
fork-urile mai vechi să poată migra fără ca vizualizarea Jurnalului de modificări să se defecteze.
Fluxurile invalide sunt inactive. Intrarea de lansare Radar este livrată cu `active: false`;
schimbarea acesteia la `true` este o acțiune separată de lansare, efectuată după integrare și după
implementare, și nu modifică `RADAR_ENABLED` sau opțiunea independentă de sincronizare a fluxului.

### Severitate și expirare (v3, opțional)

Când indicatorul de funcționalitate `ANNOUNCEMENT_SEVERITY_ENABLED` este activat (implicit este
dezactivat), cititorul înțelege și o reprezentare v3 a aceluiași canal, publicată la
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` în `src/shared/utils/releaseNotes.ts`). Când
indicatorul este dezactivat, tabloul de bord citește numai `news.json`, exact ca mai sus, și nu
solicită niciodată fișierul v3.

`parseSeverityNewsPayload()` validează schema închisă v3:

- `schemaVersion: 3`, aceleași câmpuri pentru elemente ca în v2, plus un `severity` obligatoriu cu
  valoarea `info`, `warning` sau `critical` și un `expiresAt` opțional (dată-oră ISO, ulterioară
  lui `publishedAt`);
- o intrare `critical` trebuie să conțină `expiresAt`; nu există nicio fereastră modală blocantă,
  o intrare critică este un banner evidențiat care poate fi închis;
- aceleași limite ca în v2: ID-uri unice, linkuri HTTPS fără credențiale, o pictogramă din lista
  permisă și text în engleză obligatoriu.

Regulile de citire (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- solicitarea v3 este un `GET` fără credențiale, cu o limită de dimensiune (64 KiB) și o limită de
  timp (5 s);
- un flux v3 valid este autoritar, inclusiv unul gol, astfel încât o retragere publicată în v3 să
  nu readucă o intrare v2; un fișier v3 indisponibil, prea mare sau invalid revine la `news.json`;
- v2 și forma singulară anterioară își păstrează comportamentul și sunt citite ca `info`;
- o intrare este vizibilă cât timp `publishedAt <= now < expiresAt`; tabloul de bord reevaluează la
  următorul moment de publicare sau expirare (`nextNewsTransitionMs()`), astfel încât un anunț cu
  durată limitată să dispară dintr-o pagină deschisă fără reîncărcare sau solicitare nouă;
- Pagina principală afișează un singur anunț, ordonat după severitate și apoi după dată, ignorând
  ID-urile închise (închiderea rămâne per ID); fila de știri din Jurnalul de modificări păstrează
  ordinea cronologică și indică severitatea fiecărei intrări.

Fișierul v3 trebuie să păstreze aceleași ID-uri și aceeași stare de activare ca `news.json` (intrările
Radar rămân `active: false`); `tests/unit/news-feed-contract.test.ts` impune acest lucru.

---

<a id="flag-radar_enabled-default-off"></a>

## Indicator: `RADAR_ENABLED` (ecranele sunt activate implicit; sincronizarea este opțională)

Indicatorul de funcționalitate `RADAR_ENABLED` afișează implicit ecranele Radar
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, categoria `policies`,
`defaultValue: "true"`). Descărcările fluxului necesită un consimțământ separat.

**Când indicatorul este dezactivat explicit:**

- Citirile și scrierile API Radar returnează `404` înainte de autentificare, inclusiv
  endpointurile locale pentru starea modelului.
- Paginile de catalog Radar, combinații, oferte și Intel redau `notFound()`.
  Configurarea ghidată afișează un mesaj privind dezactivarea indicatorului atunci când încearcă să încarce un furnizor.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) returnează baza nemodificată —
  același număr de intrări, aceleași valori, fiecare intrare etichetată cu `origin: "baseline"` — și nu citește niciodată memoria cache a fluxului.
- Fiecare modul de sincronizare returnează `{ status: "disabled" }` înainte de a contacta serviciul fluxului.

---

## Sincronizarea datelor este o opțiune separată — promisiunea privind confidențialitatea

Opțiunea de sincronizare este stocată în `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migrarea `136_radar_cache_settings.sql`). `syncRadar()` verifică indicatorul și consimțământul înainte de a contacta serviciul de feed:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Înainte de activarea opțiunii, planificatorul rămâne inactiv, catalogul furnizează versiunea de bază a lansării, iar cititoarele de feed nu transmit datele și metadatele din cache.

Când indicatorul și opțiunea sunt activate, sincronizarea pe server descarcă feedurile Radar publicate prin HTTPS. Solicitarea catalogului folosește `x-omniroute-radar-schema: 2`. Administratorii care își găzduiesc singuri instanța pot publica un artefact v1 semnat separat pentru clienții care omit antetul de schemă.

Serviciul de feed vede adresa IP sursă. Dacă autorizezi [deblocarea Star](#star-unlock), OmniRoute trimite tokenul GitHub către Radar doar pentru a verifica steaua. Trimite permisul stocat, care conține ID-ul și autentificarea utilizatorului GitHub, cu fiecare sincronizare a catalogului, promoțiilor, ofertelor sau Intel. Solicitările de sănătate și referrals nu includ niciun permis.

Sincronizarea Radar nu trimite solicitări, răspunsuri, conversații, acreditările furnizorilor, traficul modelelor, disponibilitatea, latența sau configurația locală a furnizorilor. OmniRoute verifică fiecare răspuns al feedului înainte de a-i stoca conținutul în cache. Consultă [Modelul de securitate](#security-model).

Planificatorul verifică catalogul, ofertele legacy și Intel aproximativ o dată pe zi. Pentru aceste feeduri, o versiune identică poate reînnoi `fetchedAt` fără a înlocui conținutul din cache. Referrals și promoțiile au ferestre de prospețime de șase ore. Referrals se pot reîmprospăta și la citire. Dezactivarea sincronizării șterge cache-urile feedurilor semnate, permisul Star și tokenul GitHub. Suprascrierile modelelor locale sunt păstrate.

---

## Reguli de acces și siguranță afișate înainte de activare

Tabloul de bord inactiv afișează regulile de acces și confidențialitate pentru sincronizare înaintea
butonului de activare. Consultați [Deblocarea cu stea](#star-unlock) pentru regulile de acces ale serverului de flux.
Promoțiile cu o dată de încheiere expiră la momentul indicat în flux.

---

## Activarea completă și configurarea ghidată

1. Deschide `/dashboard/radar` și selectează **Menține catalogul actualizat** sau acceptă
   actualizările live pe `/dashboard/free-tiers`. Ambele acțiuni salvează consimțământul cu
   `POST /api/radar/settings` și `{ optIn: true }`.
2. Lasă pagina să sincronizeze catalogul sau selectează **Sincronizează acum**, apoi confirmă
   versiunea afișată și ora preluării. Un `GET /api/radar/status` autentificat afișează
   activarea și starea cache-ului pentru fiecare flux. `POST /api/radar/sync-all` poate reîmprospăta toate fluxurile.
3. Deschide `/dashboard/radar/setup?provider=<provider>` și urmează ghidul de configurare al furnizorului. Salvează conexiunea prin tabloul de bord Providers, revino la
   Radar și selectează **Testează conexiunea**.
4. Deschide `/dashboard/radar/combos` după ce conexiunile compatibile ale furnizorilor sunt active.
   Analizează familia sugerată și creează o combinație.
5. Reîncarcă Radar și pagina de configurare pentru a confirma că activarea, catalogul din cache și
   conexiunea furnizorului persistă.

## Link privat către panoul de administrare

`RADAR_ADMIN_URL` adaugă opțional **Radar Admin ↗** imediat după elementul Radar vizibil pentru utilizator în secțiunea Costuri din bara laterală. Nu are în mod deliberat nicio valoare implicită: atunci când variabila nu este setată sau este invalidă, bara laterală statică, paleta de comenzi și ecranul de personalizare a barei laterale nu conțin niciun element de administrare și nicio adresă URL privată.

Valoarea este rezolvată pe server și transmisă prin răspunsul `GET /api/settings` autentificat pentru gestionare numai unei sesiuni autentificate a tabloului de bord sau proprietarului de încredere al buclei locale în timpul inițializării locale fără autentificare. Autentificarea CLI, a serviciilor interne și cu chei API cu domeniul de gestionare nu primește această valoare. Browserul validează din nou răspunsul înainte de a materializa linkul extern, care se deschide cu `noopener noreferrer`.

Utilizați un URL de tunel HTTPS fără credențiale sau un URL tailnet. HTTP simplu este acceptat numai pentru o redirecționare SSH către bucla locală, precum `http://127.0.0.1:9351`; celelalte scheme, credențialele incluse, URL-urile malformate și destinațiile HTTP la distanță eșuează în mod sigur și lasă navigarea inactivă.

---

## Model de securitate

### Semnătura Ed25519 pe octeți exacti

Sarcina utilă de feed este semnată cu Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) verifică semnătura peste** octeți de răspuns exact** primită prin cablu — sarcina utilă nu este niciodată re-serializată înainte de verificare, astfel încât o re-codificare octet pentru octet nu poate invalida sau ocoli verificarea semnăturii. Eșecul verificării (`invalid_signature`) anulează sincronizarea înainte ca sarcina utilă să fie analizată sau memorată în cache.

### Rotirea + a cheii publice fixate

Cheile publice de verificare sunt fixate în `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Cheia care semnează astăzi vine pe primul loc, iar o cheie de rezervă offline este deja fixată după ea, așa că o rotație nu așteaptă lansarea clientului. Un feed verifică când o cheie fixată acceptă semnătura acesteia. La rotație, noua cheie de semnare se mută în față, iar cea veche rămâne până când fiecare feed din cache a fost resemnat. `RADAR_FEED_PUBKEY` înlocuiește întreaga matrice, așa că o furcă nu moștenește cheia de rezervă.

### Anulări de mediu prietenos cu furculița

Două env vars lasă fork-urilor și self-hosters-ului să orienteze clientul către propriul lor feed în loc de serviciul OmniRoute implicit — vezi [Cum să auto-găzduiești un feed](#how-to-self-host-a-feed) de mai jos:

| Var                 | Scop                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Ignoră baza de alimentare URL (implicit `https://radar.omniroute.online`).                                      |
| `RADAR_FEED_PUBKEY` | Ignoră cheia publică fixată (base64-DER SPKI sau PEM), înlocuind matricea încorporată cu această singură cheie. |

### Versiune podea

`syncRadar()` compară `version` semnat al unui catalog descărcat cu versiunea stocată în cache. `compareVersions()` citește `YYYY.MM.DD.n` câte o componentă numerică la un moment dat. O versiune superioară înlocuiește memoria cache. O versiune mai veche sau egală returnează `{ status: "stale" }`, iar sarcina utilă din cache rămâne. Acest lucru împiedică un punct final de feed compromis sau configurat greșit să transfere un client înapoi la o sarcină utilă mai veche. O versiune egală servită cu același nivel încă reînnoiește `fetchedAt`.

Două cazuri de compatibilitate înlocuiesc memoria cache la sau sub podea:

- Un catalog servit ca `community` înlocuiește un catalog `live` stocat în cache, chiar și atunci când versiunea sa este mai veche.
- Un catalog schema v2 înlocuiește un catalog schema v1 stocat în cache cu aceeași versiune și nivel de difuzare.

### Două date și de ce sunt păstrate ambele

Un feed stocat în cache conține două date distincte, iar confuzia este scopul principal al păstrării ambelor:

| Domeniu       | Vine de la                  | Răspunsuri                                                   |
| ------------- | --------------------------- | ------------------------------------------------------------ |
| `generatedAt` | corpul de alimentare semnat | cati ani** date** este                                       |
| `fetchedAt`   | ceasul acestei instalări    | când această instalare a confirmat ultima dată memoria cache |

Un feed preluat cu câteva minute în urmă poate conține cifre vechi de câteva săptămâni, așa că `fetchedAt` singur nu poate spune unui operator dacă suprapunerea este mai proaspătă decât linia de bază pe care se află. Ambele sunt persistente în `radar_feed_cache`, returnate de `getRadarCatalog().meta` și raportate separat de `GET /api/radar/status`. Un rând stocat în cache înainte ca coloana `generated_at` să existe (migrarea 163) citește înapoi, deoarece `null` — unknown rămâne necunoscut, mai degrabă decât să împrumute timpul de preluare. `radar_referrals_cache` și-a păstrat propriul `generated_at` de la migrația 142.

Etajul versiunii de mai sus compară `version`, nu nici data.

Tabloul de bord arată `Last fetched`. Ofertele și memoria cache Intel stochează doar `fetchedAt`, așa că intrările lor în `GET /api/radar/status` omit `generatedAt`.

### Validarea schemei

Octeții descărcați sunt analizați și validați față de `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, o schemă Zod )** după** verificarea semnăturii. O nepotrivire a schemei returnează `{ status: "invalid_schema" }` și memoria cache este lăsată neatinsă. Sarcina utilă din cache este din nou revalidată defensiv la fiecare citire (`getRadarCatalog()`) — un rând de cache corupt sau editat manual revine la linia de bază, mai degrabă decât să fie servit.

### Limită pentru dimensiunea răspunsului (10 MB)

`syncRadar()` impune a** 10 MB hard cap** pe corpul de răspuns al feedului — feedul semnat este un document JSON la scară KB, deci orice lucru care trece peste acest punct punctează un `RADAR_FEED_URL` configurat greșit sau ostil (sau un gunoi care servește în amonte), nu un catalog legitim. Executarea are două straturi:

1. O verificare preflight `Content-Length` omite citirea în întregime a corpului atunci când antetul declară deja o valoare peste limita.
2. O verificare totală în timpul citirii corpului impune limita chiar și atunci când `Content-Length` este absent sau subestimează dimensiunea reală — antetul nu este niciodată de încredere singur. Concatenarea bucăților acumulate păstrează octeții exacti necesari pentru verificarea semnăturii Ed25519 ulterior.

Depășirea limitei returnează `{ status: "too_large" }` și lasă cache-ul neatins, urmând același model nedistructiv ca orice alt eșec de sincronizare (`invalid_signature`, `invalid_schema`, `stale`).

---

## Contract de gazduire si feed

Gazda oficială Radar este un site static. Publică fișiere JSON semnate și nu ia nicio decizie la cerere cu privire la conținutul acestora. OmniRoute verifică semnătura Ed25519 pe octeții exacti de răspuns înainte de a analiza sau pune în cache un flux. Consultați [Modelul de securitate](#security-model).

O gazdă de feed răspunde la aceste solicitări. Este necesar doar catalogul.

| Cerere                      | Ce citește OmniRoute                                                 |
| --------------------------- | -------------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Catalogul de model gratuit semnat.                                   |
| `GET /v1/referrals/latest`  | Feedul de linkuri de recomandare semnat.                             |
| `GET /v1/promotions/latest` | Fluxul de promoții semnat.                                           |
| `GET /v1/offers/latest`     | Moștenirea semnată oferă feed.                                       |
| `GET /v1/intel/latest`      | Feed-ul Intel semnat.                                                |
| `GET /health`               | Statutul poarta stelară în `starGate`. Acest răspuns nu este semnat. |

Contractul folosește trei anteturi.

| Antet                        | Direcţie           | Contracta                                                                               |
| ---------------------------- | ------------------ | --------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Răspuns            | Semnătura Base64 Ed25519 a octeților exacti ai corpului, pe fiecare feed semnat.        |
| `x-omniroute-feed-tier`      | Răspuns            | Eticheta de compatibilitate. Vezi [niveluri](#tiers-community-and-live).                |
| `x-omniroute-radar-schema`   | Solicitare catalog | OmniRoute trimite `2`. Gazda oficială servește același fișier schema v2 cu sau fără el. |

### Versiuni și cadență de publicare

Editorul oficial derivă catalogul `version` din minutul UTC de publicare. Formatul este `YYYY.MM.DD.n`, unde `n` este 100 plus minutele scurse de la miezul nopții UTC. Un minut mai târziu oferă o versiune mai mare, astfel încât fiecare publicație trece de [nivelul de versiune](#version-floor) chiar și atunci când datele din catalog nu s-au schimbat. Gazda oficială publică cel puțin o dată pe zi.

După înscriere, OmniRoute verifică vârsta cache-urilor sale la fiecare oră. Descarcă catalogul, ofertele vechi și Intel din nou după 24 de ore. Recomandările și promoțiile au o fereastră de șase ore.

### Câmpuri de catalog aditive

`totals.rowSum`, `totals.socialGatedTokensPerMonth` și `priceReference` sunt completări opționale la catalog. Dacă unul dintre ei nu reușește validarea, clientul îl tratează ca absent și totuși acceptă feedul. `priceReference` este un obiect cu două numere pozitive, `yearlyUsd` și `lifetimeUsd`, și o dată `checkedAt` în format `YYYY-MM-DD`.

### Rânduri cu porți

Editorul oficial oferă un rând de catalog care listează `gates` a `budget.kind` de `rate_only`, care nu are nicio alocare lunară. Când cota gated este cunoscută, rândul o poartă separat în `gatedTokensPerMonth`, cu un `gatedPoolId` opțional. OmniRoute folosește acea sumă numai atunci când rândul are o altă poartă decât `new-accounts-only`.

---

## Niveluri: `community` și `live`

Gazda statică publică un fișier semnat per feed. Fiecare client care poate prelua un feed primește același conținut. Nivelul este o etichetă de compatibilitate. Gazda trimite `community` cu catalogul și recomandări și `live` cu promoții, oferte vechi și Intel. Schema de catalog acceptă în continuare ambele valori.

Cu aplicarea stea activă, o solicitare către un feed cu stele are nevoie de un permis valid. Dacă serviciul respinge cererea pentru lipsa unui permis valid, sincronizarea poate returna `star_required` și păstrează memoria cache existentă.

### Cum citește OmniRoute nivelul servit

Nivelul servit provine din antetul de răspuns `x-omniroute-feed-tier`. Pe gazda oficială, corpul catalogului semnat spune `live`, iar antetul spune `community`. OmniRoute are încredere în antet.

Pentru catalog și recomandări, `parseServedTierHeader()` acceptă `community` sau `live`. Dacă antetul lipsește sau este invalid, cititorul de catalog utilizează câmpul `tier` al corpului semnat, iar cititorul de referințe folosește `community`. OmniRoute memorează în cache valoarea rezolvată și o afișează în tabloul de bord.

Promoțiile necesită `live` în antet și returnează `wrong_tier` pentru orice altă valoare. Ofertele vechi și Intel nu citesc antetul. Ei stochează `live` odată ce acceptă feedul semnat.

---

## Deblocarea prin stea

Fluxul `GET /health` raportează `starGate` cu `mode` (`off` sau `enforce`) și
`enforceAfter` (un marcaj temporal sau `null`). Poarta este momentan `off`. Accesul se schimbă
doar atunci când serverul fluxului setează `mode` la `enforce` și orice marcaj temporal
`enforceAfter` a fost atins. Când `enforceAfter` este setat la `null`, aplicarea începe imediat.

Odată ce aplicarea începe, actualizările catalogului live, promoțiile, ofertele și Intel
necesită o stea pe [depozitul GitHub OmniRoute](https://github.com/cheaper-inference/OmniRoute).
Paginile publice, totalurile și metodologia catalogului, recomandările și starea fluxului
rămân disponibile fără o stea. Catalogul versiunii rămâne, de asemenea, disponibil. Rutarea,
`/v1/models` și `auto` utilizează catalogul versiunii.

### Autorizare și verificare

1. Selectați **Deblocare cu GitHub** în tabloul de bord Radar sau Free Tiers atunci când
   apare cardul de deblocare. Într-un terminal, rulați `omniroute radar star`.
2. Introduceți codul afișat la [github.com/login/device](https://github.com/login/device)
   și autorizați dispozitivul. Fluxul dispozitivului GitHub nu solicită domenii OAuth.
3. OmniRoute trimite tokenul către serverul fluxului Radar. Radar verifică steaua și
   returnează un permis semnat. Tabloul de bord reîncearcă sincronizarea când verificarea
   reușește și sincronizarea este activată. Dacă Radar nu găsește steaua, adăugați o stea
   depozitului și selectați **Verifică din nou** sau utilizați `--recheck` pentru a reutiliza
   tokenul stocat.

OmniRoute apelează `POST https://github.com/login/device/code` pentru a solicita codul și
`POST https://github.com/login/oauth/access_token` pentru a interoga tokenul. Radar
gestionează verificarea stelei depozitului pe serverul fluxului. În timpul sincronizării,
OmniRoute încearcă să reînnoiască permisul când se apropie de expirare sau după ce fluxul
raportează că acesta a expirat.

### Stocare și eliminare

OmniRoute stochează permisul, tokenul GitHub, datele de autentificare și expirarea permisului
în tabelul local SQLite `radar_settings`. Criptează permisul și tokenul în repaus atunci când
`STORAGE_ENCRYPTION_KEY` este configurată. Fără această cheie, le stochează ca text simplu.
Serverul fluxului nu păstrează tokenul sau permisul.

Pentru a elimina autorizarea, rulați `omniroute radar star --forget` sau trimiteți un
`DELETE /api/radar/star` autentificat către tabloul de bord. Ambele șterg permisul și tokenul
stocate, împreună cu datele de autentificare și expirarea permisului. Dezactivarea sincronizării
Radar le șterge, de asemenea.

### Opțiuni CLI

| Opțiune     | Comportament                                                         |
| ----------- | -------------------------------------------------------------------- |
| `--status`  | Afișează starea actuală a deblocării.                                |
| `--forget`  | Șterge autorizarea locală.                                           |
| `--recheck` | Verifică din nou steaua folosind tokenul stocat.                     |
| `--json`    | Scrie rezultatul ca JSON. Trimite promptul dispozitivului la stderr. |

Utilizați una dintre `--status`, `--forget` sau `--recheck` pentru fiecare invocare.
`--json` poate fi combinată cu oricare dintre acestea.

### Rute locale ale tabloului de bord

Aceste rute necesită autentificare și un indicator `RADAR_ENABLED` activat.

| Metodă   | Rută                      | Comportament                                                            |
| -------- | ------------------------- | ----------------------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Pornește autorizarea dispozitivului și returnează codul utilizatorului. |
| `POST`   | `/api/radar/star/poll`    | Interoghează autorizarea și verifică steaua.                            |
| `POST`   | `/api/radar/star/recheck` | Verifică steaua folosind tokenul salvat.                                |
| `DELETE` | `/api/radar/star`         | Șterge autorizarea salvată.                                             |

---

## Reguli de îmbinare a suprapunerii la citire

`applyFeed()` (`src/lib/radar/applyFeed.ts`) îmbină feed-ul din cache **peste**
linia de bază statică **la momentul citirii**, în interiorul `getRadarCatalog()`. Array-ul
de bază (`FREE_MODEL_BUDGETS`) nu este niciodată modificat — un `MergedEntry[]` este calculat
de la zero la fiecare apel.

Patru reguli, în ordinea priorității:

1. **Feed-ul nu suprascrie niciodată o suprascriere locală.** Pentru fiecare câmp: dacă operatorul a
   personalizat un câmp al unei intrări (map-ul `localOverrides`, indexat după `provider:modelId`),
   valoarea feed-ului pentru acel câmp este ignorată — valoarea operatorului are prioritate.
2. **`enabled: false` dezactivează intrarea, cu proveniență.** O intrare din feed care dezactivează
   o intrare setează `enabled: false` și `disabledBy: "radar"` în rezultatul îmbinat, astfel încât
   interfața să poată explica _de ce_ o intrare a trecut din disponibilă în dezactivată.
3. **O intrare adăugată de utilizator, care nu există în feed, supraviețuiește neschimbată.** Intrările
   care există doar în linia de bază (sau au fost adăugate local) și nu au o intrare corespondentă în feed
   sunt transmise mai departe fără modificări.
4. **O intrare marcată pentru ștergere nu este niciodată reînviată.** Dacă operatorul a șters explicit o
   intrare (setul `tombstones`), feed-ul care readaugă acel `provider:modelId` într-o versiune ulterioară
   nu o readuce.

Câmpurile editabile și marcajele pentru ștergere sunt persistate în
`radar_local_model_state` (migrarea `153_radar_local_model_state.sql`). Adaptorul public pentru baza de date
(`src/lib/db/radar.ts`) convertește acele rânduri în map-ul `localOverrides` și setul `tombstones` utilizate
de `applyFeed()`; în producție, `getRadarCatalog()` încarcă acea stare după ce verificările pentru flag,
cache și schemă au trecut. Doar `displayName` și `enabled` pot fi editate de operator. Identitatea
furnizorului/modelului, proveniența feed-ului, cota, capabilitățile, ToS și datele de configurare nu pot fi
scrise prin această interfață.

Panoul de control expune patru acțiuni locale:

- **Edit** modifică numele local afișat și starea enabled.
- **Reset local changes** șterge ambele câmpuri editabile fără a modifica un marcaj pentru ștergere.
- **Hide** creează un marcaj pentru ștergere, astfel încât actualizările ulterioare ale feed-ului să nu poată recrea rândul.
- **Restore** elimină marcajul pentru ștergere; orice suprascriere salvată separat rămâne activă.

O intrare din feed cu `enabled: false` rămâne excepția de siguranță: are prioritate față de un
`enabled: true` local învechit, menține intrarea îmbinată dezactivată și înregistrează `disabledBy: "radar"`.

Publicările catalogului utilizează `schemaVersion: 2`. `contextWindow` și fiecare dintre `tools`, `vision` și
`thinking` sunt independent `number | null` / `boolean | null`: `null` înseamnă necunoscut, în timp ce
`false` înseamnă că o sursă oficială a furnizorului, confirmată de D16, indică explicit absența capabilității.
Flag-urile interne ale registrului OmniRoute/spec-ului modelului nu sunt niciodată promovate direct în fapte ale
feed-ului. Clientul acceptă în continuare snapshot-uri v1; deoarece generatorul vechi utiliza `false` ca substituent
pentru absență, valoarea v1 `false` este normalizată ca necunoscută, în timp ce v1 `true` rămâne factuală.
Versiunile de schemă necunoscute eșuează în mod sigur, iar ultimul cache valid rămâne disponibil. Fiecare model v2
cu un context/capabilitate nenul(ă) trebuie să includă un `metadataEvidenceUrls[]` HTTPS fără credențiale; în caz
contrar, validarea schemei eșuează, iar cache-ul nu este înlocuit. Tabelul catalogului afișează toate cele trei
stări ca `✓`, `✕` și `?`.

### Combinații ghidate și acces MCP

Valorile `familyId` confirmate supraviețuiesc suprapunerii la citire și alimentează modulul pur
`buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). O familie este sugerată
numai atunci când cel puțin doi furnizori distincți au conexiuni active și expun ID-ul exact al
modelului selectat. Modelele dezactivate, furnizorii inactivi, ID-urile de model lipsă, familiile
singleton și potrivirile ambigue de alias/prefix eșuează în mod sigur. Sugestiile utilizează strategia
existentă `priority`, ordonând mai întâi cel mai mare buget lunar recurent; interfața le creează numai prin
`POST /api/combos`.

Interfața ghidată se află la `/dashboard/radar/combos`. Ea citește doar endpoint-urile locale
`GET /api/radar/catalog` și `GET /api/combos/builder/options`. Nu declanșează niciodată sincronizarea Radar,
nu citește credențialele furnizorilor și nu scrie direct în baza de date a combinațiilor.

Clienții MCP pot citi aceeași proiecție locală cu `omniroute_radar_catalog` (`read:radar`). Filtrele
opționale `provider`, `familyId` și `enabledOnly` sunt evaluate după o singură citire locală
`GET /api/radar/catalog`. Rezultatul său închis include metadatele catalogului plus furnizorul/modelul,
numele afișat, `familyId`, cota, capabilitățile, starea enabled, originea și `disabledBy`; URL-urile și
pașii de configurare, conexiunile, adresele de e-mail, cheile și datele de recomandare nu sunt returnate
niciodată. Acest instrument este doar pentru citire și nu apelează niciodată `/api/radar/sync`.
Când feed-ul din cache este anterior catalogului instalat, `meta.olderThanRelease` este `true`, iar
instrumentul returnează modelele din catalogul instalat, cu suprascrierile locale și marcajele pentru
ștergere aplicate.

### Marcaje de proveniență

Fiecare intrare îmbinată conține un câmp `origin`, pe care interfața îl afișează sub forma unei insigne:

- `"baseline"` — neschimbată față de catalogul static al versiunii.
- `"radar"` — unul sau mai multe câmpuri au fost actualizate de feed.
- `"local"` — operatorul are cel puțin o suprascriere locală pentru această intrare (suprascrierile locale
  au întotdeauna prioritate față de feed, conform regulii 1, indiferent de ceea ce indică feed-ul).

---

## Suprafețe locale — niciodată un proxy pentru fluxuri

Familiile de rute locale Radar de mai jos alimentează interfața de utilizator din `src/app/api/radar/`:

| Rută                                  | Metodă | Scop                                                                                                                                          |
| ------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Returnează catalogul combinat (`getRadarCatalog()`) din memoria cache locală.                                                                 |
| `/api/radar/sync`                     | POST   | Declanșează `syncRadar()` pe server; returnează starea rezultată.                                                                             |
| `/api/radar/settings`                 | GET    | Returnează `{ optIn }`.                                                                                                                       |
| `/api/radar/settings`                 | POST   | Setează opțiunea de participare din `{ optIn: boolean }`.                                                                                     |
| `/api/radar/referrals`                | GET    | Returnează `{ fixed, campaigns, tier }` din memoria cache locală — consultați mai jos [Linkuri de recomandare](#referral-links-free-credits). |
| `/api/radar/promotions`               | GET    | Returnează `{ promotions, meta }` din memoria cache locală pentru promoții.                                                                   |
| `/api/radar/promotions/sync`          | POST   | Rulează `syncRadarPromotions()` pe server atunci când utilizatorul a optat pentru participare.                                                |
| `/api/radar/promotions/{id}/feedback` | POST   | Trimite un vot anonim `works` sau `ended` atunci când utilizatorul a optat pentru sincronizarea Radar.                                        |
| `/api/radar/offers`                   | GET    | Returnează intrările active din memoria cache veche pentru oferte.                                                                            |
| `/api/radar/offers/sync`              | POST   | Rulează `syncRadarOffers()` pe server atunci când utilizatorul a optat pentru participare.                                                    |
| `/api/radar/intel`                    | GET    | Returnează informațiile Intel locale verificate și metadatele memoriei cache.                                                                 |
| `/api/radar/intel/sync`               | POST   | Declanșează `syncRadarIntel()` pe server atunci când utilizatorul a optat pentru participare.                                                 |
| `/api/radar/status`                   | GET    | Returnează starea doar pentru citire a setărilor/memoriei cache locale pentru catalog, recomandări, oferte și Intel, fără secrete.            |
| `/api/radar/sync-all`                 | POST   | Rulează pe server sincronizarea pentru catalog, recomandări, ofertele vechi, promoții și Intel. Returnează o stare pentru fiecare flux.       |
| `/api/radar/local-model-state`        | GET    | Listează suprascrierile și marcajele de ștergere persistente pentru controalele de editare/restaurare.                                        |
| `/api/radar/local-model-state`        | PATCH  | Setează sau șterge câmpurile validate de suprascriere `displayName`/`enabled`.                                                                |
| `/api/radar/local-model-state`        | PUT    | Creează sau elimină un marcaj de ștergere cu `{ provider, modelId, tombstoned }`.                                                             |
| `/api/radar/local-model-state`        | DELETE | Șterge câmpurile editabile de suprascriere, păstrând orice marcaj de ștergere.                                                                |

Browserul comunică cu serverul OmniRoute local. Descărcările fluxurilor rulează pe server
în `src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` și
`intelSync.ts`.

Toate endpointurile Radar returnează `404` când `RADAR_ENABLED` este dezactivat (consultați
[Indicatorul](#flag-radar_enabled-default-off) de mai sus) și direcționează răspunsurile de eroare prin
`buildErrorBody()`/`sanitizeErrorMessage()`, conform regulii de igienizare a erorilor la nivelul întregului depozit
(`docs/security/ERROR_SANITIZATION.md`).

### Autentificare

Toate endpointurile Radar necesită autentificare prin `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — un cookie de sesiune al tabloului de bord sau o
cheie API cu domeniu de gestionare, aceeași poartă de acces care protejează restul rutelor `/api/settings/*`. Verificarea
`404` pentru indicator dezactivat rulează întotdeauna **înainte** de verificarea autentificării, astfel încât o instalare cu `RADAR_ENABLED`
dezactivat rămâne identică la nivel de octeți (nu apare nicio solicitare de autentificare doar pentru a afla că suprafața nu există);
după activarea indicatorului, o solicitare neautentificată primește `401` înainte de orice citire sau
scriere în baza de date.

`GET /api/free-tier/summary` furnizează catalogul free-tier utilizat de tabloul de bord.
O suprapunere Radar actuală este disponibilă pentru orice apelant. Catalogul versiunii servește drept
soluție de rezervă atunci când o suprapunere actuală nu este disponibilă.
Totalurile existente și `perModel` respectă `?excludeTosAvoid=1`. Utilizarea instanței
și tokenurile rămase sunt disponibile numai după autentificare.

- `source` oferă `kind`-ul catalogului (`release` sau `radar`), `version`,
  `generatedAt` și `servedAt` în UTC. Pentru o versiune, `version` este `null`, iar
  `generatedAt` este data de selecție a catalogului versiunii.
- `realTokens` numără tokenurile recurente eligibile, fiecare cotă partajată fiind numărată o singură dată,
  excluzând intrările ToS-`avoid`. `socialGatedTokens` raportează totalul separat
  din spatele restricțiilor sociale. Ambele folosesc catalogul servit și aplică regulile publice
  pentru valorile principale, indiferent de filtrul interogării.
- `rowSum` conține metoda `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` și `retiredShare`. Adună cotele recurente rând cu rând, inclusiv ofertele eligibile încheiate. `rowSumSource` identifică sursa de date sau calculul versiunii.
  O metodă de feed lipsă sau nesuportată folosește calculul versiunii. Clienții
  ar trebui să afișeze suma rândurilor alături de `realTokens` numai atunci când `rowSumSource`
  corespunde cu `source.kind`.
- `priceReference` este `{ yearlyUsd, lifetimeUsd, checkedAt }` atunci când feedul Radar servit include o referință validă. În caz contrar, este `null`. `checkedAt` folosește
  `YYYY-MM-DD`.
- Fiecare rând `perModel` include `inRelease` pentru apartenența la catalogul livrat de modele gratuite
  și `routable` pentru apartenența furnizorului la registrul local.
- `activePromotions` raportează `{ tokens, count, nextExpiry, asOf }` din memoria cache locală pentru promoții. Este `null` când Radar este dezactivat sau memoria cache nu este disponibilă.
  Regulile de eligibilitate sunt enumerate în secțiunea [Promoții](#promotions).

### Cum să trimiți o pistă despre o promoție

Folosește [formularul GitHub pentru piste despre promoții Radar](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
pentru a ne informa despre oferta unui furnizor. Introdu numele furnizorului, linkul către ofertă de pe propriul său site și
ce include oferta. Dacă furnizorul nu are o pagină pentru ofertă, indică pagina sa principală și explică
în detalii unde ai văzut oferta.

Adaugă data de încheiere dacă o știi, locul unde ai văzut oferta și un link separat către sursă, dacă
ai unul. Completează ambele confirmări. Caseta pentru recompensă este opțională.
Câmpul pentru linkul de recomandare și cel pentru termenii programului de recomandare sunt ambele opționale și publice.

O persoană verifică fiecare pistă înainte ca vreo ofertă să fie publicată.

### Politica clubului de oferte

1. O postare este o pistă, nu o dovadă. Verificăm fiecare ofertă înainte de a o adăuga pe listă. Dacă o găsim pe site-ul oficial al furnizorului, primește o insignă „Verificată” și data la care am verificat-o. Dacă nu o putem găsi acolo, poate fi totuși adăugată pe listă, marcată ca neverificată.
2. Ce este acceptat: credite la înscriere, credite recurente, promoții limitate în timp, modele gratuite pentru o perioadă limitată, bonusuri din programul oficial de recomandare al unui furnizor și oferte negociate direct de noi.
3. Ce nu este acceptat niciodată: coduri de la terți, chei partajate, linkuri scurtate, linkuri din afara domeniului furnizorului, trucuri pentru conturi multiple, portițe de facturare, oferte de tip „conectează-ți portofelul” și orice necesită software de la terți. Doar oferte reale. Fără trucuri.
4. Unele linkuri sunt linkuri de recomandare. Majoritatea sunt ale noastre. Dacă sugerezi o ofertă pe care o aprobăm și trimiți propriul link de recomandare împreună cu aceasta, afișăm linkul tău pentru oferta respectivă timp de 7 zile, atât timp cât termenii programului permit publicarea. După aceea, oferta revine la linkul nostru sau la pagina oficială. Fiecare link de recomandare are textul „Link de recomandare” lângă buton, iar linkul oficial este afișat alături. Listăm doar programe de recomandare ai căror termeni permit publicarea.
5. Promoțiile nu modifică numerele noastre de tokenuri gratuite. Cât timp o promoție este activă, aceasta apare ca un supliment etichetat peste numărul oficial și dispare când promoția se încheie. Doar promoțiile exprimate de furnizor în tokenuri contribuie la acel supliment. Creditele în dolari rămân exprimate în dolari.
6. Boții doar găsesc ofertele. O persoană aprobă fiecare ofertă, pe rând. Un bot elimină o ofertă doar când expiră sau când pagina verificată nu este disponibilă de două ori consecutiv.
7. În mod implicit, nu păstrăm numele, pseudonimul sau textul persoanei care a trimis o pistă. Vrei o recompensă? Bifează caseta din formularul pentru piste, adaugă linkul tău de recomandare sau fă-le pe ambele. Prima persoană care trimite o ofertă ce se dovedește validă primește o recompensă după publicarea ofertei. Un link de recomandare trimis de tine rămâne în ofertă timp de 7 zile (vezi punctul 4), iar orice sumă plătită de program pentru înscrierile realizate prin acesta îți revine. Ambele câmpuri pentru recomandare sunt publice, la fel ca restul problemei.
8. Oricine poate marca o ofertă ca „Funcționează” sau „Încheiată”. Numărătorile apar pe card și sunt resetate de fiecare dată când verificăm din nou oferta. Trei sau mai multe voturi „Încheiată”, care depășesc numărul voturilor „Funcționează”, mută oferta în partea de sus a verificărilor noastre și adaugă nota „Verificăm”. Voturile nu elimină niciodată o ofertă. Nu stocăm identitatea celor care au votat. Un vot păstrează doar un ID amestecat, iar limita anti-abuz păstrează o formă amestecată a adresei tale IP timp de 10 minute.

## Promoții

Deschide **Promotions** în Radar pentru a vedea ofertele din fluxul semnat `GET /v1/promotions/latest`.
Pagina tabloului de bord este `/dashboard/radar/offers`. Aceasta ascunde intrările la
ora lor de sfârșit și afișează datele de început și de sfârșit atunci când fluxul le furnizează.

Fiecare card enumeră condițiile, inclusiv cerințe precum un card sau un număr de telefon obligatoriu.
Ofertele disponibile numai în instrumentul unui furnizor au insigna **Doar în instrument**.
Cardurile afișează **Verificat pe pagina furnizorului** sau **Neverificat**, pe baza valorii `verified`.
Data verificării apare separat după **Verificat pe pagina furnizorului la** sau
**Verificat manual la**, în funcție de metoda de verificare.
Creditele exprimate în dolari sunt afișate în dolari.
Când un card are un link de recomandare, **Link de recomandare** apare lângă **Înregistrare**.
Linkul **Pagina oficială (fără recomandare)** se află alături de acesta.

Browserul citește `GET /api/radar/promotions` pentru a încărca memoria cache locală. Poate solicita o
reîmprospătare prin `POST /api/radar/promotions/sync`. `syncRadarPromotions()` descarcă
fluxul după acordul explicit și verifică semnătura înainte de a analiza și memora în cache încărcătura utilă.
Planificatorul orar reîmprospătează memoria cache a promoțiilor atunci când aceasta are cel puțin șase ore.
O versiune identică a fluxului actualizează ora preluării. O reîmprospătare eșuată lasă memoria cache disponibilă.

`GET /api/free-tier/summary` numără promoțiile active separat în `activePromotions`.
O ofertă este eligibilă dacă a început, are o dată de sfârșit viitoare, oferă tokenuri API și nu are
cerințe. Suma acceptă cantități zilnice, lunare și unice de tokenuri. Cantitățile zilnice folosesc
30 de zile. Pentru fiecare furnizor, suma ia cea mai mare cantitate eligibilă. Ambele stări de verificare
se pot califica. Valoarea recurentă, `rowSum` și `socialGatedTokens` sunt calculate
din catalogul de nivel gratuit.

---

## Intelul Radar, insigna pentru susținători și CLI

Intelul este un artefact semnat la `GET /v1/intel/latest`. Schema închisă `RadarIntelFeedSchema` acceptă
doar clasamente ELO deținute de Radar, derivate de curatorul privat din comparații confirmate, precum și
diferențe factuale de vârstă/număr ale catalogului, derivate din instantanee de catalog semnate. Metodologia
este fixată la un rating inițial de 1000 și K=32. Un clasament gol este valid atunci când nicio comparație nu
a fost confirmată; clientul nu generează niciodată unul.

`syncRadarIntel()` descarcă fluxul public după activarea explicită și verifică octeții exacți ai
răspunsului cu Ed25519 înainte de validarea schemei. O versiune mai nouă înlocuiește instantaneul
local, iar o versiune egală actualizează doar momentul preluării. Un `404` din partea sursei returnează `{ status: "unpublished" }` și golește memoria cache Intel. Alte erori HTTP păstrează
memoria cache. Pagina principală Radar afișează linkul Intel atunci când starea locală raportează o memorie cache disponibilă. Deschiderea directă a `/dashboard/radar/intel` afișează starea goală atunci când nu este disponibil niciun instantaneu.

Insigna `radar-supporter` îi recunoaște pe susținătorii timpurii ai Radar. Distincțiile existente
rămân înregistrate. Sincronizarea Radar nu mai acordă insigna.

CLI expune `omniroute radar status` și `omniroute radar sync`. Ambele comunică cu API-ul local OmniRoute. `status` citește `GET /api/radar/status`. `sync` trimite un singur `POST /api/radar/sync-all` și afișează rezultatul pentru fiecare flux.

## Linkuri de recomandare (credite gratuite)

Radar sincronizează linkurile de recomandare din fluxul independent `GET /v1/referrals/latest` conform propriului program. Fluxul este deschis fără o stea GitHub.

```ts
// corpul răspunsului GET /v1/referrals/latest (semnat cu Ed25519, aceeași cheie
// fixată ca pentru fluxul catalogului):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — determinist: max(updatedAt) pentru toate linkurile de
                                  // recomandare, astfel încât două solicitări identice să producă exact
                                  // aceiași octeți/aceeași semnătură
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure extinde RadarReferral cu câmpuri opționale de dezvăluire.
```

Corpul nu conține niciun câmp `tier`. Antetul de răspuns `x-omniroute-feed-tier` este
sursa pentru nivelul servit
(`referralsSync.ts::syncRadarReferrals`); un antet absent/necunoscut revine la
`"community"`, presupunerea cu cele mai puține privilegii. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) validează întregul corp. Ambele liste folosesc
`RadarReferralWithDisclosureSchema`, care extinde `RadarReferralSchema` cu câmpurile opționale
`officialUrl`, `userBenefit`, `projectBenefit` și `termsUrl`. Parserul ignoră un câmp opțional
malformat și păstrează restul intrării. Fiecare URL de recomandare trebuie să utilizeze HTTPS.

Câmpul `referrals` încorporat în catalogul VECHI din `RadarFeedSchema` (`feedSchema.ts`) este
păstrat pentru compatibilitate retroactivă cu fluxurile de catalog deja memorate în cache,
însă `getRadarReferrals()` nu îl mai citește — consultați [Accessor](#accessor) mai jos.

### Sincronizare

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) este SINGURUL modul care
accesează rețeaua pentru recomandări, reproducând exact contractul `syncRadar()`: opțiunea
dezactivată → `disabled`; opt-in fals → `opt_out`; descarcă `${RADAR_FEED_URL}/v1/referrals/latest`
(aceleași suprascrieri fork pentru `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` ca în cazul catalogului),
verifică semnătura Ed25519 peste octeții exacți ai răspunsului (`verifyFeedBytes`), validează
conform `RadarReferralsFeedSchema` și memorează în tabelul `radar_referrals_cache`
(migrarea `142_radar_referrals_cache.sql`) — un tabel complet separat de
`radar_feed_cache` al catalogului. O limită de 10 MB pentru răspuns și o limită inferioară
`generatedAt` resping un flux primit mai vechi decât cel memorat în cache, protejând împotriva
reluării unui artefact semnat mai vechi. Un marcaj temporal egal este acceptat: serverul oferă
intenționat variantelor de recomandări community și live același `generatedAt` determinist,
astfel încât sarcina utilă semnată și nivelul servit să se poată schimba fără modificarea
setului de linkuri subiacent. Nu aruncă niciodată excepții — returnează întotdeauna un obiect de
stare; erorile nu conțin niciodată o urmă a stivei
în `reason`.

Două declanșatoare mențin cache-ul recomandărilor actualizat, ambele independente de
periodicitatea de 24 h a catalogului:

- **Sincronizare la citire** — după opt-in, `GET /api/radar/referrals` apelează
  `syncRadarReferrals()` în linie ori de câte ori cache-ul lipsește sau are cel puțin
  vechimea `REFERRALS_STALE_MS` (6 h, `shouldSyncReferralsOnRead()`), înainte de a servi
  răspunsul. Acest lucru face ca linkurile fixe să fie „întotdeauna actuale” la următoarea
  încărcare a tabloului de bord, fără a aștepta un cronometru de fundal.
- **Sincronizare secundară prin planificator** — `radarSchedulerTick()` (`scheduler.ts`)
  evaluează independent vechimea recomandărilor la aceeași execuție orară utilizată pentru
  catalog, apelând `syncRadarReferrals()` când este necesar. Aceasta rulează indiferent dacă
  actualizarea catalogului era necesară la execuția respectivă și nu afectează niciodată forma
  `RadarTickResult` (doar un efect secundar best-effort, ignorat în caz de eroare).

### Accessor

`src/lib/radar/index.ts` exportă două accesorii doar pentru citire. Acestea returnează rezultate
goale când opțiunea este dezactivată, sincronizarea nu are consimțământ sau cache-ul lipsește
ori este invalid.

- `getRadarReferrals()` citește linkurile fixe și campaniile din `radar_referrals_cache`
  și le validează cu `RadarReferralsFeedSchema`. `filterLiveCampaigns()` păstrează campaniile
  fără o dată de încheiere și pe cele al căror `validUntil` este în viitor. O campanie dispare
  din răspuns la momentul încheierii.
- `getDefaultReferralFor(provider)` → recomandarea `fixed` cu `isDefault: true` pentru
  furnizorul respectiv sau `null`. Caută doar în `fixed` — o campanie nu este folosită
  niciodată ca link „implicit” al unui furnizor.

Regula efectivă pentru „care recomandare este implicită pentru un furnizor” se află în
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), o funcție pură mică, fără **import
DB** — este sigur să fie importată într-o componentă `"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (din `index.ts`) importă `@/lib/db/radar` și, prin urmare, rămân
exclusiv pentru server; tabloul de bord al furnizorilor importă direct `referrals.ts` în loc de
`index.ts` (consultați mai jos), pentru a evita includerea `better-sqlite3` în browser.

### `GET /api/radar/referrals`

Urmează exact aceeași ordine a verificărilor ca orice altă rută Radar: `RADAR_ENABLED` dezactivat →
`404` (verificat primul, inerție identică la nivel de octeți); neautentificat → `401`; în caz contrar
declanșează o sincronizare la citire (consultați mai sus) când datele sunt vechi, apoi returnează
`200` cu `{ fixed, campaigns, tier }` — `tier` provine direct din rândul cache-ului (posibil
actualizat chiar atunci) și este pur informativ. Nu transmite niciodată fluxul direct de la server —
sursa proprie a rutei nu conține niciun apel `fetch(`; rețeaua este accesată doar în
`syncRadarReferrals()`, conform aceluiași principiu al utilizării exclusiv a cache-ului local ca
`/api/radar/catalog`.

### Interfața tabloului de bord — fila „Credite gratuite” la `/dashboard/radar`

Reutilizează pagina Radar existentă (`src/app/(dashboard)/dashboard/radar/page.tsx`) ca a
doua filă, în locul unei rute noi — o suprafață mai redusă pentru rutare/i18n pentru o funcție
care este o variație a datelor pe care pagina le preia deja. După activarea opt-in-ului, bara de
file oferă **Catalog** (tabelul existent) și **Credite gratuite**:

- Cardurile al căror `requiredAction` începe cu `Referral link · Prefer no referral?` afișează
  **Link de recomandare** lângă **Înscriere**, împreună cu **Pagina oficială (fără recomandare)**.
  Linkul oficial este acțiunea principală atunci când `userBenefit` lipsește sau este `null`. Condițiile
  programului au propriul link, atunci când este disponibil.
- Cardurile a căror acțiune începe cu `No referral ·` afișează doar linkul oficial. Cardurile vechi
  afișează instrucțiunile existente și un link **Revendică creditele**.
- Campaniile afișează data de încheiere atunci când este disponibilă. Linkurile se deschid într-o filă nouă cu `noopener noreferrer`.

### Antetul furnizorului

Numele furnizorului trimite la site-ul oficial. Atunci când este disponibilă o recomandare,
`ReferralDisclosure` afișează **Link de recomandare** lângă **Înscriere**. Pagina oficială
este acțiunea principală. Condițiile programului au propriul link, atunci când este disponibil.

`ProviderDetailPageClient` citește lista fixă de la `GET /api/radar/referrals`.
O intrare Radar furnizează linkurile antetului atunci când tipul său este `fixo`, `isDefault` este true,
`referralDisclosureOf(requiredAction)` returnează `"referral"`, iar `officialUrl`
este prezent. URL-ul oficial și recomandarea acesteia au prioritate față de linkurile din catalog.

Dacă nicio intrare Radar nu este eligibilă, `resolveProviderHeaderLinks()` utilizează
`website` din catalog și `referral` opțional. Acest lucru acoperă un Radar dezactivat, o sincronizare
fără consimțământ, un cache gol și un furnizor fără recomandare implicită.
Linkurile vechi ale sponsorilor utilizează URL-ul din catalog.

`ProviderSchema` validează câmpul opțional `referral` din constantele furnizorilor:

- `url` este URL-ul HTTPS al recomandării.
- `userBenefitKey` este o cheie din mesajele interfeței în limba engleză sau `null`.
- `termsUrl` este URL-ul HTTPS obligatoriu pentru condițiile programului.

---

## Cum să găzduiești singur un feed

Un furk sau self-hoster care dorește control deplin asupra catalogului își poate publica propriul feed fără a atinge codul clientului. Orice gazdă statică care setează anteturi de răspuns pe cale o poate servi.

1. Construiți un catalog JSON care să satisfacă `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) cu `schemaVersion: 2`. Dați fiecărui instantaneu nou un `version` mai mare decât cel de dinainte. A se vedea [etajul versiunii](#version-floor).
2. Semnați octeții exacti de fișier cu o pereche de chei Ed25519. Serviți fișierul la `GET /v1/catalog/latest` cu semnătura base64 în antetul răspunsului `x-omniroute-feed-signature`. Publicați fișierul și semnătura acestuia împreună, deoarece OmniRoute respinge un corp care nu se potrivește cu semnătura sa. Setați și `x-omniroute-feed-tier` la `community`. Fără acel antet, OmniRoute utilizează câmpul `tier` al corpului semnat. OmniRoute trimite `x-omniroute-radar-schema: 2` cu cererea de catalog, iar o gazdă statică o poate ignora.
3. Setați `RADAR_FEED_URL` la noua bază URL și `RADAR_FEED_PUBKEY` la cheia publică potrivită (base64-DER SPKI sau PEM) — vedeți [referința env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Cu ecranele radar activate, înscrieți-vă prin `POST /api/radar/settings` (`{ optIn: true }`).

Nu sunt necesare alte modificări de cod — `verifyFeedBytes()` preia automat anularea (`getFeedPublicKeys()` în `src/lib/radar/pinnedKeys.ts`), iar compararea versiunilor, validarea schemei și regulile de îmbinare se aplică în mod identic unui feed auto-găzduit.

Link-urile de recomandare (vezi [Link-uri de recomandare (credite gratuite)](#referral-links-free-credits) de mai sus) sunt un artefact separat, opțional: un furk care servește doar `/v1/catalog/latest` încă funcționează complet — `syncRadarReferrals()` se degradează la `{ status: "error" }` pe un `404` de la `/v1/referrals/latest` și memoria cache rămâne pur și simplu goală, așa că `GET /api/radar/referrals` continuă să revină `{ fixed: [], campaigns: [], tier: null }` în loc de restul paginii. Pentru a oferi, de asemenea, linkuri de recomandare, serviți `GET /v1/referrals/latest` satisfying `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) și semnați-l cu aceeași pereche de chei Ed25519 ca fluxul de catalog.

Promoțiile folosesc artefactul opțional `GET /v1/promotions/latest`. Serviți forma acceptată de `parseRadarPromotionsFeed()` în `src/lib/radar/promotionsSchema.ts`. Setați antetul răspunsului `x-omniroute-feed-tier` la `live` și semnați octeții exacti cu aceeași cheie.

Intel este opțional în același mod. Un auto-găzduitor poate servi `GET /v1/intel/latest` folosind `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) și poate semna octeții exacti cu cheia partajată Ed25519. Un `404` de la acest punct final șterge memoria cache Intel locală.

---

## Documentație asociată

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — modelul de răspuns la erori urmat de rutele `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — referința pentru `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

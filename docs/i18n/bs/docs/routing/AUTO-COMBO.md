# OmniRoute Auto-Combo Engine (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Za korisnike**: Tražite brzi početak? Pogledajte [Korisnički vodič za Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md) za jednostavna objašnjenja i primjere.

> Samoupravljajući lanci modela s adaptivnim bodovanjem + automatskim usmjeravanjem bez konfiguracije

## Automatsko rutiranje bez konfiguracije (prefiks `auto/`)

Kreiranje kombinacije nije potrebno. Koristite `auto` ili neku varijantu `auto/` direktno u svom klijentu.

### Brzi primjeri

| ID modela           | Ponašanje                                                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Modeli kvalifikovanih provajdera, LKGP strategija i uravnoteženi ponderi                                                                                   |
| `auto/coding`       | Ponderi kojima je kvalitet prioritet za zadatke programiranja                                                                                              |
| `auto/fast`         | Daje prednost manjoj latenciji i pouzdanim provajderima                                                                                                    |
| `auto/cheap`        | Ponderi za uštedu: daje prednost nižim cijenama u katalogu; zadržava LKGP ljepljivost, nije strogo sortiranje od najjeftinijeg                             |
| `auto/subscription` | Isključivo kvota uključena u plan, provjerena uživo; prazan skup vraća HTTP 503, nikad naplatnu rezervnu opciju                                            |
| `auto/thrifty`      | pretplata → bez ključa → besplatno → jeftino → premium, jedan nivo odjednom; može naplatiti korištenje                                                     |
| `auto/offline`      | Daje prednost dostupnosti kvote i zdravlju provajdera (`offline-friendly` paket); nije offline zaključivanje — zahtjevi i dalje idu udaljenim provajderima |
| `auto/smart`        | Ponderi kojima je kvalitet prioritet uz stopu istraživanja od 10%                                                                                          |
| `auto/lkgp`         | Eksplicitni LKGP, s istim ponderima kao podrazumijevani `auto`                                                                                             |
| `auto/chaos`        | Paralelni panel s jednim modelom po provajderu, do pet prema zadanim postavkama, koji vraća jedan odgovor                                                  |

Varijante pondera zadržavaju LKGP ljepljivost, tako da `fast` i `cheap` izražavaju preference,
a ne garantuju najmanju latenciju ili cijenu pri svakom zahtjevu. `auto/chaos` upućuje više
poziva prema upstreamu. `auto/thrifty` može koristiti kapacitet koji se naplaćuje; povratak na
kvotu plana zavisi od obnovljene podobnosti i hlađenja veze, a ne samo od vremena resetovanja. Pogledajte
[Rutiranje s prioritetom pretplate](./SUBSCRIPTION_LADDER.md).

### Kompozicija kategorije × nivoa (`auto/<category>:<tier>`)

Sufiksi u stilu OpenRoutera razdvajaju **koju vrstu rute** (kategoriju) od **načina optimizacije** (nivoa), tako da ih možete slobodno kombinovati (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategorije**: `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` zadržavaju modele koji podržavaju vizuelne mogućnosti; `reasoning` zadržava modele za zaključivanje/razmišljanje. `coding` i `chat` ne dodaju filter mogućnosti. Kategorije koje nisu chat biraju pondere kojima je kvalitet prioritet prije bilo kakvog nadjačavanja nivoa.
- **Nivoi** (odaberite pondere za bodovanje / filter skupa): `fast` (ship-fast) · `cheap` (alias `floor`, ušteda troškova) · `reliable` (zdravlje putem prekidača strujnog kola + stabilnost latencije) · `free` / `pro` (filtriraju skup prema nivou modela putem `classifyTier` — besplatni nivo naspram premium nivoa). `subscription` i `thrifty` primjenjuju [pretplatničku ljestvicu](./SUBSCRIPTION_LADDER.md) zasnovanu na vezi.

| Primjer                | Razrješava se u                                                            |
| ---------------------- | -------------------------------------------------------------------------- |
| `auto/coding:fast`     | kvalifikovani skup, ponderi za nisku latenciju                             |
| `auto/coding:cheap`    | kvalifikovani skup, ponderi za uštedu troškova (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | samo modeli za zaključivanje/razmišljanje, premium nivo                    |
| `auto/vision`          | modeli s vizuelnim mogućnostima, ponderi kojima je kvalitet prioritet      |
| `auto/multimodal:free` | modeli s multimodalnim mogućnostima, samo besplatni nivo                   |

Svaki važeći `auto/<category>[:<tier>]` razrješava se na zahtjev; odabrani podskup se oglašava u
`/v1/models` i kontrolnoj tabli (`AUTO_SUFFIX_VARIANTS` u
`open-sse/services/autoCombo/builtinCatalog.ts`). Filtriranje kategorije/nivoa je prema zadanim postavkama
**zatvoreno u slučaju greške**: ako nijedan kvalifikovani model ne odgovara, virtuelna kombinacija ima prazan skup, a
razrješavač chata vraća HTTP 503 (`src/sse/handlers/chatHelpers.ts`). Filter je
`narrowPoolByCategoryTier` u `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` vraća naslijeđeno vraćanje kategorije/nivoa
na cijeli skup kada filter ne pronađe ništa; time se može odbaciti traženi nivo ili ograničenje mogućnosti.
Filteri porodice modela nikada ne koriste to vraćanje, a rutiranje samo uz pretplatu i dalje zahtijeva provjereni kapacitet uključen u plan.

> **Inteligencija o modelima uživo:** sposobnost automatskog rutiranja procjenjuje se na osnovu rangiranja uživo na **Arena ELO** ljestvici + podataka o nivoima iz **models.dev** kada je zastavica `ARENA_ELO_SYNC_ENABLED` uključena (u suprotnom se koristi statička mapa sposobnosti).

**Kako koristiti:**

```bash
# Bilo koji IDE ili CLI alat koji podržava OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# U svom kodu/konfiguraciji postavite model na:
model: "auto"                 # uravnotežena podrazumijevana opcija
model: "auto/coding"          # dajte prednost prikladnosti za zadatke programiranja
model: "auto/fast"            # dajte prednost manjoj latenciji
model: "auto/cheap"           # dajte prednost nižoj cijeni u katalogu
```

**Šta se dešava:**

1. OmniRoute otkriva prefiks `auto/` u `src/sse/handlers/chat.ts`
2. Iz baze podataka preuzima sve **aktivne veze s provajderima**
3. Primjenjuje filtere vjerodajnica, vidljivosti modela i podobnosti
4. Od dostupnih modela gradi logičke kandidate provajdera/modela, zadržavajući kvalifikovane liste dozvoljenih naloga za slanje
5. U memoriji gradi **virtuelnu kombinaciju** (ne pohranjuje se u bazi podataka)
6. Rutira koristeći profil pondera odabrane varijante + LKGP strategiju

**Ključna svojstva:**

- ✅ **Uvijek uključeno:** Bez prekidača, kreiranja kombinacije ili potrebne konfiguracije
- ✅ **Dinamičko:** Automatski odražava trenutno povezane pružatelje usluga
- ✅ **Ljepljivost sesije:** LKGP osigurava da posljednji uspješni pružatelj usluga ima prioritet
- ✅ **Svjesno više naloga:** Kandidati logičkog pružatelja usluga/modela zadržavaju liste dozvoljenih naloga
- ✅ **Nije potrebno sačuvati kombinaciju:** Virtuelna konfiguracija ostaje u memoriji; normalne metrike usmjeravanja i stanje tokom rada i dalje se mogu sačuvati

### Kontrola kandidata po ključu (#7819, nivo 1+2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = sufiks nakon `auto/`, ili
doslovni `auto` za osnovni kanal) je krajnja tačka **samo za čitanje** koja navodi trenutni
skup kandidata kanala `auto/*`, obogaćen podacima o dostupnosti uživo, uz ponovno korištenje
postojećih očitavanja otpornosti (nikada sirovog stanja prekidača `state`):

- prekidač pružatelja usluga — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- period hlađenja veze — `rateLimitedUntil` / `testStatus` u razriješenom redu
  `provider_connections`
- zaključavanje modela — `isModelLocked(provider, connectionId, model)`

Svaki kandidat takođe sadrži oznaku `excluded` za ovaj API ključ. Isključenja se čuvaju
po API ključu (tabela `auto_candidate_overrides`, migracija `128`) — OmniRoute je
jednonamjenski sistem bez tabele `users`, pa je `apiKeyId` najbliži stvarni identitet
pojedinačnog pozivaoca — i primjenjuju se na uskom grlu skupa kandidata u
`open-sse/services/autoCombo/virtualFactory.ts` putem čiste, jedinično testirane funkcije
`filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`).
Filter radi po principu **dozvoljenog prolaza u slučaju greške**: nedefinisani apiKeyId/channel
ili neuspjeh pretraživanja baze podataka ostavljaju skup nefiltriranim, tako da operater bez
konfigurisanih premošćavanja dobija usmjeravanje identično na nivou bajtova kao prije ove
funkcionalnosti.

**Odloženo za naknadni zadatak:** težine po kandidatu + eksplicitno redoslijedanje (nivo 3
— prosljeđuje se postojećim putanjama strategije ponderisanja/prioriteta) i vezivanje
određene strategije `combo.ts` po kanalu `auto/*` (nivo 4). Pogledajte plan za #7819
radi otvorenog pitanja da li premošćavanja treba da ostanu po API ključu ili da postanu
globalna, s obzirom na jednonamjenski model.

**U pozadini:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**Datoteke implementacije:**

| Datoteka                                                  | Svrha                                                  |
| --------------------------------------------------------- | ------------------------------------------------------ |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Parser prefiksa (`parseAutoPrefix`)                    |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Kreira virtuelne objekte `AutoComboConfig`             |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testna tačka za simuliranje registra pružatelja usluga |
| `src/sse/handlers/chat.ts`                                | Integracija: kratki spoj automatskog prefiksa          |
| `src/shared/constants/providers.ts`                       | Sistemski unos `SYSTEM_PROVIDERS.auto`                 |

## Postavke računa za sačuvane automatske kombinacije

Inteligentni automatski uređivač nudi opciju** Postavke računa** odjeljak. Svaka veza može biti Preferirana, Normalna (podrazumevana), Rezervisana ili Isključena. Više veza može dijeliti nivo. Automatski bira unutar prvog prihvatljivog nivoa, zadržavajući svoje scoring/router ponašanje tamo; neuspjeli pokušaji padaju na preostale konkretne račune, preferirani prije normalnog prije rezerve. Ova kombinacija nikada ne koristi izuzete veze.

Postavka je pohranjena kao `config.accountPreferences`, ključna vezom ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Izostavljena ili prazna mapa zadržava postojeće rute. Preference ne omogućavaju onemogućene veze, ne odobravaju pristup API ključu, vraćaju kandidate blokirane kvotom ili zaobilaze provjere budžeta. Svaki pokušaj je ograničen na njegovu konkretnu vezu, tako da rezervni račun ne može preskočiti nivoe iza kombiniranog rutera. Postojeći afinitet sesije može zadržati odgovarajući nalog; isključivanje računa vezanog za izvorni okret zaustavlja taj okret umjesto tihe promjene računa.

Konfigurisane postavke koriste automatsku putanju svjesnu naloga: nevezani kontekstni keš, pametni kanal, haos i prečice u sjeni se ne šalju. Špekulativno osiguranje je onemogućeno za ove zahtjeve, tako da rezervni računi ne mogu da se takmiče sa preferiranim. Druge kombinovane strategije ne tumače ovu postavku. Promjena kombinacije iz Auto zadržava sačuvane postavke za kasniji povratak.

## Nazivi kombinacija koji odgovaraju stvarnom ID-u modela

Kombinacija čiji je `name` identičan osnovnom ID-u modela (npr. kombinacija nazvana
`gpt-5.5`) predstavlja **namjerno podržan obrazac**, a ne grešku: to je mehanizam za
rezervni izbor pružaoca po ID-u modela, dokumentovan u
[#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Budući da se
rezolucija kombinacije provjerava prije rezolucije osnovnog ID-a modela
(`getComboForModel()` u `src/sse/services/model.ts`), zahtjev za osnovni ID
`gpt-5.5` usmjerava se kroz ciljeve kombinacije (npr.
`acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`), umjesto direktno jednom
pružaocu — ovo ponovo koristi prioritet kombinacije prije prepisivanja izgrađen za
[#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227), a
regresijski testovi se nalaze u `tests/unit/responses-combo-resolution-3227.test.ts` i
`tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Kreiranje ili preimenovanje kombinacije u naziv koji prikriva stvarni ID modela
**nikada se ne odbija** — to bi prekinulo ovaj dokumentovani tok rada. Umjesto toga
(#8530), `POST /api/combos` i `PUT /api/combos/[id]` dodaju neblokirajuće polje
`warning` u odgovor kada se (novi) naziv podudara sa stvarnim ID-om modela:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Prilikom pokretanja, `scanComboModelNameCollisionsAtBoot()`
(`src/instrumentation-node.ts`) takođe zapisuje jednolinijsko upozorenje
`[STARTUP]` koje navodi svaku postojeću kombinaciju koja prikriva ID modela, kako bi
operateri koji su na ovo naišli slučajno (a ne namjerno, prema #6940) imali
indikaciju. Pomoćna funkcija za detekciju nalazi se u
`src/lib/combos/modelNameCollision.ts`.

## Pozivanje prilagođenog combo-a iz klijenta

Sačuvani combo-i (Postavke → Combos) koriste se samo kada klijent pošalje **tačan naziv** combo-a u polju `model` — ne postoji neprecizno ni djelomično podudaranje naziva combo-a, niti je uključen prefiks `auto/`. Redoslijed razrješenja (`getComboForModel()` u `src/sse/services/model.ts`):

1. tačno podudaranje naziva combo-a (`model: "my-combo"`),
2. prefiks `combo/<name>` (`model: "combo/my-combo"`),
3. glob mapiranja model→combo (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Dvije česte zamke:

- **`auto` ne koristi vaše combo-e.** `auto`/`auto/*` pravi vlastiti skup kandidata bez konfiguracije i konsultuje sačuvane combo-e samo ako je combo doslovno nazvan `auto` (što se ne preporučuje). Da biste usmjeravanje izvršili kroz combo, pošaljite njegov tačan naziv — ne `auto`.
- **`openrouter/auto` je stvarni plaćeni proizvod OpenRoutera** („Auto Best Available“), a ne OmniRoute pseudonim. To je jedini statički unos modela u OpenRouter registru (`open-sse/config/providers/registry/openrouter/index.ts`) i naplaćuje se zasebno. Koristite Postavke → Usmjeravanje → Sakrij plaćene modele da biste ga isključili iz `auto` skupova.

Pogledajte [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) i [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) za prvobitnu zabunu koju ovaj dokument razjašnjava.

## Kako funkcionira (pohranjene automatske kombinacije)

Auto-Combo Engine dinamički boduje kandidate dobavljača/modela koristeći **16 deklariranih
faktora** (definiranih u `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Zadane
težine daju zbir `1.0`; prilagođene težine se ponovo normaliziraju pomoću
`normalizeScoringWeights()`. Tri faktora prema zadanim postavkama imaju nultu težinu:
`cacheAffinity`, `resetWindowAffinity` i `reliability`. Paketi načina rada daju faktoru
`reliability` težinu od `0.03`, odnosno `0.04` u načinu `reliability-first`; faktor `quality`
prema zadanim postavkama i u načinu `quality-first` ima težinu `0.03`, a `0.02` u ostalim
paketima. `cacheAffinity` također upravlja dedupliciranjem predmemorije upita izvan ponderiranog rezultata.

![Bodovanje Auto-Combo sistema sa 16 faktora](../diagrams/exported/auto-combo-scoring.svg)

> Izvor: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (ponovo generirajte pomoću `npm run docs:render-diagrams`). Naziv datoteke je historijski; izvor i renderovani dijagram prikazuju svih 16 faktora deklariranih u `DEFAULT_WEIGHTS`.

| Faktor                | Zadana težina | Opis                                                                                                                                                                                                                         |
| :-------------------- | :------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429        | Preostala kvota / prostor do ograničenja brzine [0..1]                                                                                                                                                                       |
| `health`              | 0.1605        | Rezultat zdravstvenog stanja iz prekidača strujnog kola (CLOSED=1.0, HALF_OPEN=0.5, OPEN=0.0)                                                                                                                                |
| `costInv`             | 0.1429        | Inverzna **kombinirana** cijena (60% ulazna + 40% izlazna cijena tokena, normalizirano) — niža cijena = viši rezultat                                                                                                        |
| `latencyInv`          | 0.1143        | Inverzna p95 latencija normalizirana u odnosu na skup — brže = viši rezultat                                                                                                                                                 |
| `taskFit`             | 0.0762        | Prikladnost za tip zadatka (kodiranje, pregled, planiranje, analiza, otklanjanje grešaka, dokumentacija)                                                                                                                     |
| `stability`           | 0.0476        | Stabilnost zasnovana na varijansi i standardnoj devijaciji latencije — kandidat čije vrijeme odgovora varira dobija niži rezultat                                                                                            |
| `tierPriority`        | 0.0476        | Prioritet nivoa računa — Ultra=1.0, Pro=0.67, Standard=0.33, Free=0.0                                                                                                                                                        |
| `tierAffinity`        | 0.0476        | Podudarnost između nivoa kandidata i nivoa koji preporučuje manifest                                                                                                                                                         |
| `specificityMatch`    | 0.0476        | Podudarnost između specifičnosti zahtjeva (nagovještaj manifesta) i nivoa modela                                                                                                                                             |
| `contextAffinity`     | 0.0476        | Podudarnost između potrebe zahtjeva za kontekstnim prozorom i kontekstnog prozora modela                                                                                                                                     |
| `sessionAvailability` | 0.0476        | Dostupnost OAuth sesije kandidatove veze za ovu sesiju (`getOAuthSessionAvailability()`; veze koje nisu OAuth dobijaju rezultat 1.0)                                                                                         |
| `connectionDensity`   | 0.0476        | Raspoređuje opterećenje između veza istog dobavljača (sprječavanje koncentracije)                                                                                                                                            |
| `cacheAffinity`       | 0.00          | Afinitet zasnovan na rendezvous-hash algoritmu prema vezi koja će najvjerovatnije već sadržavati prefiks predmemorije upita (`open-sse/services/combo/promptCacheAffinity.ts`); prema zadanim postavkama onemogućeno (#8008) |
| `resetWindowAffinity` | 0.00          | Daje prednost vezama čiji je prozor resetovanja kvote povoljan (prema zadanim postavkama onemogućeno)                                                                                                                        |
| `quality`             | 0.03          | Signal kvaliteta izlaza zasnovan na povratnim informacijama iz programa za praćenje kvaliteta događaja usmjeravanja; kandidati bez zapažanja dobijaju neutralnih 0.5                                                         |
| `reliability`         | 0.00          | Uočeni udio uspjeha, `1 - failureRate`, iz historije korištenja za 24 sata uz prag od deset uzoraka (inače metrike u stvarnom vremenu); kandidati bez zapažanja imaju vrijednost 1.0. Prema zadanim postavkama onemogućeno   |

Praćenje `quality` u memoriji (`open-sse/services/routing/quality.ts`) prazno je
nakon hladnog ponovnog pokretanja, pa svaki kandidat ima neutralni rezultat `0.5` sve dok
ne stignu prva zapažanja.

> **Nečitljiva kvota (#15347).** Kada provider ima dohvatnik kvote, ali on ne vraća ništa
> čitljivo (neuspješno dohvaćanje, nedostajući akreditivi, upotreba koja sadrži samo poruku ili
> neispravan snimak bez parsabilnog `windows` i bez konačnog `percentUsed`, uključujući
> `percentUsed: null`), kandidat dobija rezultat `0` na osi `quota`, a njegov konačni rezultat se
> množi sa `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5, `autoStrategy.ts`), prema istom obrascu
> blagog kažnjavanja kao kod kazne za status veze. Neuspješno očitavanje upotrebe dokaz je o
> telemetriji, a ne o provideru, zato se rangira strogo ispod svakog stvarnog očitanja, uključujući
> potvrđenu upotrebu od 100%, ali se nikada ne blokira niti izbacuje. Provider bez ograničenja
> prijavljuje `unlimited: true` i dobija rezultat kao za punu kvotu; provider bez registrovanog
> dohvatnika kvote uopšte nema izvor telemetrije i zadržava zadanu vrijednost `100`.

**Zbir:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` kako je deklarisano u `DEFAULT_WEIGHTS`; korisnički konfigurisane težine ponovo se normalizuju u distribuciju pomoću `normalizeScoringWeights()` prije bodovanja.

## Paketi režima

6 unaprijed definiranih profila težina u `open-sse/services/autoCombo/modePacks.ts`. Svaki paket u potpunosti zamjenjuje zadane težine kako bi usmjerio odabir prema jednom cilju. Zbir svakog paketa već iznosi `1.0` (`0.9999` kada se prikaže na četiri decimale), tako da `normalizeScoringWeights()` nema ništa značajno ispraviti kada je paket aktivan — vrijednosti u nastavku su, uz zaokruživanje, one koje ocjenjivač primjenjuje.

| Faktor                | ship-fast  | cost-saver | quality-first | offline-friendly | reliability-first | chaos-mode |
| :-------------------- | :--------- | :--------- | :------------ | :--------------- | :---------------- | :--------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752        | **0.3324**       | 0.1133            | 0.0376     |
| `health`              | 0.2667     | 0.1810     | 0.1714        | 0.2667           | **0.3524**        | **0.4000** |
| `costInv`             | 0.0276     | **0.3324** | 0.0276        | 0.0752           | 0.0181            | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524**    | 0.0000           | 0.0952            | 0.1905     |
| `stability`           | 0.0000     | 0.0476     | 0.1429        | 0.0952           | 0.1905            | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276        | 0.0376           | 0.0276            | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `quality`             | 0.02       | 0.02       | **0.03**      | 0.02             | 0.02              | 0.02       |
| `reliability`         | 0.03       | 0.03       | 0.03          | 0.03             | **0.04**          | 0.03       |

Napomene:

- **Paketi sadrže `quality` i `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) i u potpunosti zamjenjuju mapu težina (`weights = pack`, nije spajanje). `DEFAULT_WEIGHTS` sadrži `quality 0.03 / reliability 0`; odabir opcije `balanced`/`default` zadržava te zadane vrijednosti, dok odabir paketa koristi njegove gore navedene vrijednosti. U hladnom skupu (još nema opažanja, pa su vrijednosti `quality 0.5` i `reliability 1`) ova dva faktora dodaju `+0.04` uz generički paket (`0.03 + 0.01`), `+0.045` uz `quality-first` i `+0.05` uz `reliability-first`.
- `tierAffinity`, `specificityMatch` i `resetWindowAffinity` izričito su postavljeni na `0` u svakom paketu.
- Sažet pregled naglaska svakog paketa:
  - **ship-fast** → latencyInv 0.3048 + health 0.2667 (zdrave veze s malom latencijom)
  - **cost-saver** → costInv 0.3324 (najjeftiniji tokeni pobjeđuju)
  - **quality-first** → taskFit 0.3524 + stability 0.1429 + quality 0.03, najviše od svih paketa (najbolji model za zadatak, dosljedan)
  - **offline-friendly** → quota 0.3324 + health 0.2667 (maksimalna rezerva bez obzira na brzinu/trošak)
  - **reliability-first** → health 0.3524 + stability 0.1905 + reliability 0.04, najviše od svih paketa (najmanje iznenađenja)
  - **chaos-mode** → health 0.4000 + taskFit 0.1905 (paket težina koji `auto/chaos` dodjeljuje članovima svog panela; paralelno grananje ne čita ove težine i ovo nije profil za ubrizgavanje grešaka, pogledajte [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out))

### Kontrole po zahtjevu (zaglavlja) — #6023 / #6024 / #6025 / #3470

`auto` kombinacija može se usmjeravati **za svaki zahtjev zasebno** putem tri zaglavlja, bez mijenjanja pohranjene konfiguracije
kombinacije. Ona se primjenjuju samo na strategiju `auto` i samo na zahtjev
koji ih sadrži; spremljene vrijednosti `modePack`/`budgetCap`/`budgetFallback` kombinacije koriste se
kada zaglavlje nije prisutno.

| Zaglavlje                     | Prihvaća                                                                                                                                                                                                         | Efekat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :---------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | alias unaprijed postavljene opcije (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) ili sirovi naziv paketa (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Nadjačava težine bodovanja za ovaj zahtjev. `balanced`/`default` nameću zadane težine (bez paketa). Nepoznate vrijednosti se zanemaruju (konfiguracija se zadržava).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `X-OmniRoute-Budget`          | pozitivan broj (maksimalni iznos u USD po zahtjevu)                                                                                                                                                              | Čvrsto ograničenje troškova: kandidati čiji procijenjeni trošak premašuje ograničenje filtriraju se prije odabira. Ono što se dešava kada **svaki** kandidat premašuje ograničenje određuje `X-OmniRoute-Budget-Fallback` u nastavku.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (zadano, aliasi: `cheapest-viable`, `soft`) ili `strict` (aliasi: `block`, `hard`)                                                                                                                    | `cheapest`: vraća se na globalno najjeftinijeg kandidata iako on i dalje premašuje ograničenje (naslijeđeno ponašanje). `strict`: odbija izvršiti odabir — zahtjev se odmah prekida uz `HTTP 402` umjesto da neprimjetno prekorači budžet. Nepoznate vrijednosti se zanemaruju.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `X-OmniRoute-Effort`          | `auto` (ostale vrijednosti su rezervisane)                                                                                                                                                                       | Prilagodljivi budžet za razmišljanje: kada zahtjev **ne sadrži** polje za rezonovanje ni u jednom obliku (`reasoning_effort`, `reasoning`, `thinking`), pristupnik razrješava `auto` u `low`/`medium`/`high` na osnovu determinističkih signala iz strukture zahtjeva (dužina posljednje korisničke poruke, veličina konteksta do posljednje korisničke poruke, prethodni rezultati alata, dubina petlje alata). Signali su ograničeni na trenutni korak — sve nakon posljednje korisničke poruke se zanemaruje — tako da se svaki zahtjev u petlji alata razrješava na isti nivo (fiksiranje bez stanja po koraku, bez stanja sesije i bez eskalacije usred petlje koja bi narušila prefikse predmemorije prompta uzvodnog sistema). Eksplicitno klijentsko polje za rezonovanje uvijek ima prednost. Ograničeno je na zahtjeve čije se uzvodno usmjeravanje razrješava u oblik OpenAI Chat Completions (`targetFormat === FORMATS.OPENAI`) — `reasoning_effort` je polje u OpenAI obliku, pa zaglavlje nema efekta na zahtjev usmjeren prema Claudeu ili Geminiju (pogledajte `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). |

```bash
# Nametni najbrži profil, ograniči ovaj zahtjev na $0.05 i strogo ga blokiraj umjesto prekoračenja potrošnje
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Razrješavanje je čista funkcija (`open-sse/services/autoCombo/requestControls.ts`);
razriješene vrijednosti prosljeđuju se postojećim ulazima mehanizma `config.modePack` / `config.budgetCap` /
`config.budgetFallback`. Pohranjeni `config.budgetFallback` kombinacije ("strict" |
"cheapest") postavlja trajnu politiku; zaglavlje je nadjačava za jedan zahtjev.

## Sve strategije usmjeravanja

OmniRouteov kombinovani mehanizam podržava **22 strategije usmjeravanja** (definisane u `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Sam Auto Combo mehanizam izložen je pod strategijom `auto`; ostale su dostupne za sačuvane kombinacije.

| Strategy            | Description                                                                                                                                                                                                                                                                                                                                                                                                        |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Lista ciljeva poredanih prema prioritetu, s eksplicitno definisanim prioritetom                                                                                                                                                                                                                                                                                                                                    |
| `weighted`          | Proporcionalni nasumični odabir po zahtjevu na osnovu težine cilja; ostali ciljevi postaju rezervne opcije (pogledajte u nastavku)                                                                                                                                                                                                                                                                                 |
| `round-robin`       | Ciklično prolazi kroz ciljeve redoslijedom, u ljepljivim grupama (zadano 3 uspjeha po cilju; pogledajte u nastavku)                                                                                                                                                                                                                                                                                                |
| `context-relay`     | Redoslijed prema prioritetu uz sažetak primopredaje kada se razgovor premjesti na drugi nalog                                                                                                                                                                                                                                                                                                                      |
| `fill-first`        | Popunjava kvotu svakog cilja prije prelaska na sljedeći                                                                                                                                                                                                                                                                                                                                                            |
| `p2c`               | Odabire dva cilja i daje prednost onom koji je zdraviji i brži                                                                                                                                                                                                                                                                                                                                                     |
| `random`            | Novo Fisher-Yates nasumično miješanje za svaki zahtjev; uzastopni zahtjevi mogu započeti na istom cilju                                                                                                                                                                                                                                                                                                            |
| `least-used`        | Odabire cilj s najmanjim brojem zabilježenih zahtjeva u ovoj kombinaciji (po modelu + nalogu)                                                                                                                                                                                                                                                                                                                      |
| `cost-optimized`    | Prvo pokušava s najnižom kataloškom cijenom ulaznih tokena; nepoznate cijene idu na kraj (nije konačni trošak zahtjeva)                                                                                                                                                                                                                                                                                            |
| `reset-aware` ⭐    | Boduje preostalu sesijsku i sedmičnu kvotu zajedno s hitnošću resetovanja; ciljevi sa sličnim rezultatima se rotiraju                                                                                                                                                                                                                                                                                              |
| `reset-window`      | Daje prednost ciljevima čiji se prozor kvote najskorije resetuje                                                                                                                                                                                                                                                                                                                                                   |
| `expiry-first`      | Prvo troši nalog čija bi kvota inače istekla neiskorištena — cilj s najvećom preostalom kvotom i najbližim rokom resetovanja ide prvi                                                                                                                                                                                                                                                                              |
| `headroom`          | Odabire cilj s najvećim preostalim prostorom kvote                                                                                                                                                                                                                                                                                                                                                                 |
| `quota-weighted`    | Raspoređuje zahtjeve prema dostupnosti kvote i opterećenju zahtjevima u toku; čuva afinitet sesije                                                                                                                                                                                                                                                                                                                 |
| `strict-random`     | Promiješana špil po kombinaciji: svaka meta koristi se jednom prije ponovnog miješanja; posljednja meta iz jednog ciklusa nikada ne započinje sljedeći                                                                                                                                                                                                                                                             |
| `auto`              | Koristi bodovanje Auto Combo (sa 16 faktora) — **preporučeno**                                                                                                                                                                                                                                                                                                                                                     |
| `lkgp`              | Putanja posljednje poznate dobre veze (vezuje se za posljednjeg uspješnog pružaoca, a zatim se vraća na pravila)                                                                                                                                                                                                                                                                                                   |
| `context-optimized` | Prvo pokušava najveći poznati kontekstni prozor (razriješena ograničenja mogućnosti modela)                                                                                                                                                                                                                                                                                                                        |
| `cache-optimized`   | Daje prednost dostupnoj vezi koja će najvjerovatnije imati prefiks upita u kešu (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                          |
| `fusion` 🧬         | Paralelno prosljeđuje upit panelu modela, a zatim sintetizira jedan odgovor pomoću procjenjivača (pogledajte u nastavku)                                                                                                                                                                                                                                                                                           |
| `pipeline`          | Pokreće mete sekvencijalno, prosljeđujući izlaz svakog koraka kao ulaz sljedećeg koraka; vraća se samo konačni odgovor (#6396)                                                                                                                                                                                                                                                                                     |
| `jev`               | Lista prioriteta koju rangira korisnik; TypeSafe Jev odlučuje koji unosi će se pokrenuti za ovaj zahtjev. Pobjednik ide prvi, dok ostale odobrene mete zadržavaju vaš redoslijed. Opcionalno i plaća se: poziva se samo kada je `COMBO_JEV_STRATEGY_ENABLED` uključeno (podrazumijevano isključeno); svaki poziv šalje ograničeni izvod na api.typesafe.ai. Ako nije dostupno, vraća se na vaš redoslijed (#15276) |

⭐ = Novo u v3.8.0 · 🧬 = Novo u v3.8.36

Strategija `jev` izvršava plaćene TypeSafe pozive samo kada je `COMBO_JEV_STRATEGY_ENABLED` omogućeno.
Samo pohranjen TypeSafe ključ ne omogućava ovu opciju. Kada je zastavica isključena, kombinacija zadržava
redoslijed operatora bez izvršavanja tog poziva (`open-sse/services/combo/jevAsk.ts`).

### Semantika strategije `weighted`

`weighted` je **proporcionalni nasumični odabir po zahtjevu**
(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), a ne izjednačivač:

- Svaki zahtjev odabire **jedan** korak s vjerovatnoćom `weight / totalWeight`; preostali koraci
  poredani su opadajuće prema težini kao lanac za rezervno korištenje za taj zahtjev.
- Korak čija je težina `0` (ili nedostaje) **nikada se ne odabire** dok neki drugi korak ima
  težinu > 0 — može služiti samo kao rezerva nakon neuspjeha odabranog koraka. Tek kada su **sve**
  težine 0, odabir postaje uniforman.
- Koraci čije su sve mete nedostupne — prekidač pružaoca `OPEN`, period hlađenja veze, zaključavanje modela — uklanjaju se iz odabira prije nego što se on izvrši
  (`open-sse/services/combo/targetResolution.ts`), tako da jedan zdrav korak može privremeno pobijediti u svakom zahtjevu.
- `stickyWeightedLimit` (konfiguracija kombinacije, podrazumijevano `1` = isključeno) zadržava odabrani korak onoliko uzastopnih uspjeha koliko je navedeno prije ponovnog odabira.

Za strogu rotaciju koristite `round-robin`; jednake težine u strategiji `weighted` daju statističku — a ne strogu — ravnotežu.

### Agentski način rada cjevovoda

Kombinacija `pipeline` s najmanje dva modela može uključiti usmjeravanje planera/izvršioca pomoću
`config.agenticOrchestration.enabled`. Prva meta upravlja planiranjem i konačnim odgovorima;
druga meta emitira pozive alata izvorne za klijenta. OmniRoute prepoznaje nastavke s rezultatima alata iz protokola zahtjeva, pita planera da li je potreban još jedan krug alata i dinamički određuje izvršioca ili planera kao završni korak koji je vidljiv klijentu.

Opcionalni `config.agenticOrchestration.contextCompaction` primjenjuje zaseban budžet sadržaja prije svakog slanja planeru ili izvršiocu. Omogućite ga izričito:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Ovo su budžeti znakova serijaliziranog JSON-a koje odabire operator, a ne kontekstni prozori u tokenima niti zagarantovana ograničenja uzvodnog sistema. Tačni ID-ovi modela nadjačavaju podrazumijevanu vrijednost.
Iznad praga, sažimanje uklanja identične definicije alata, skraćuje prevelike dokaze alata pomoću sažetka i uklanja stare dovršene grupe historije prema ciljnom omjeru. Zadržava sistemske/upute razvojnog programera, najnoviji korisnički zahtjev, posljednji krug alata uključujući paralelne pozive/rezultate i vodeću Gemini uputu za usmjeravanje.
Upute najvišeg nivoa i postavke alata se zadržavaju. Oznaka izostavljanja bilježi uklonjenu historiju; ovo je determinističko skraćivanje, a ne semantički sažetak. Ako fiksirani kontekst i dalje premašuje budžet, zahtjev vraća 413 prije kontakta s modelom.
Kada je sažimanje isključeno ili je sadržaj ispod praga, zahtjev se prosljeđuje bez izmjena.

Pri nastavcima nakon rezultata alata, OmniRoute takođe zaustavlja izvršavanje kada dva uzastopna
dovršena kruga ponove iste pozive alata s nepromijenjenim rezultatima ili kada je svaki
eksplicitno označeni rezultat u dva uzastopna kruga neuspješan. Promijenjeni rezultati
omogućavaju ponovljene pozive (na primjer, anketiranje). Zaštita se resetuje pri novom
zahtjevu korisnika, grupiše paralelne pozive u jedan krug i podržava Anthropic, Chat Completions,
Responses i Gemini historije. Planer prima razlog i zadužen je za konačni odgovor čak i ako
zatraži još jedan krug alata.

Dodatni modeli nakon drugog cilja predstavljaju rezervne izvršioce, po redoslijedu. Neuspješan
HTTP odgovor ili transportni izuzetak prelazi na sljedećeg izvršioca, uz prenošenje iste odluke
planera i izvornih alata, ali s vlastitim upitom za korak tog izvršioca i razriješenom vezom.
Prvi uspješan odgovor vraća se nepromijenjen, uključujući SSE streaming; neuspjesi nakon početka
uspješnog streaminga ne mogu se ovdje ponovo pokušati. Ako svi izvršioci ne uspiju, vraća se
posljednji neuspjeh. Prekidi klijenta zaustavljaju slanje.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Izvršilac može emitovati više nezavisnih poziva u jednom odgovoru. Zavisni pozivi obrađuju se
u kasnijim klijentskim krugovima rezultata alata, pri čemu planer pregledava svaki rezultat.
`maxToolRounds` podrazumijevano iznosi `8` i prihvata vrijednosti od `1` do `32`; kada se dostigne
ta vrijednost, planer mora proizvesti najbolji mogući konačni odgovor. Interne odluke planera
baferuju se, dok odabrani odgovor prema klijentu zadržava izvornu preferencu streaminga.

### `round-robin` ljepljiva serija i proširenje naloga

Round-robin se izvršava u serijama, a ne po jedan zahtjev u svakom koraku:

- `stickyRoundRobinLimit` (combo konfiguracija, zatim `comboStickyRoundRobinLimit`, pa
  `settings.stickyRoundRobinLimit`, podrazumijevano **3**) zadržava isti cilj tokom tog broja
  uzastopnih uspjeha prije rotiranja. Postavite nadjačavanje combo vrijednosti na `1` za
  rotiranje nakon svakog zahtjeva. Uređivač comboa prikazuje efektivnu vrijednost i sloj iz
  kojeg potiče.
- `connectionAwareExpansion` (combo konfiguracija, zatim postavke, podrazumijevano **false**)
  proširuje svaki korak na nivou pružaoca u ciljeve po nalozima prije rotiranja. Strategije
  grupe B (priority, weighted, round-robin, random, p2c, least-used, cost-optimized, lkgp,
  fill-first, strict-random, context-optimized, cache-optimized, context-relay, fusion,
  pipeline, jev) zadržavaju prikaz na nivou pružaoca dok se ova opcija ne uključi. Uređivač
  comboa izlaže opcije naslijedi / uključeno / isključeno; opcija naslijedi koristi globalnu
  podrazumijevanu vrijednost (isključeno).
- Rutiranje lokalnosti keša upita (`promptCacheAffinityEnabled`, podrazumijevano **true**)
  mijenja redoslijed zakačenih veza tako da odgovarajući ključevi keša ostanu na jednom nalogu.
  Ima prednost nad round-robin i weighted rotiranjem kroz zakačene korake po nalozima.
  Isključite ga u Settings → Combo defaults ako vam je potrebno strogo rotiranje. Ne postoji
  nadjačavanje po combo konfiguraciji.

Za rotiranje kroz više naloga za jedan model preferirajte **jedan korak s dinamičkim nalogom**
(prazan `connectionId`, cijeli skup) s ljepljivim ograničenjem `1`, umjesto tri zakačena
`connectionId` koraka. Zakačeni koraci zajedno s afinitetom sabijaju se na isti nalog čak i
dok RR brojač napreduje.

### Zadržavanje obrazloženja (opcionalno uključivanje)

Podrazumijevano combo potvrđuje streaming cilj u trenutku kada njegov prvi događaj sadrži
obrazloženje. Cilj koji neko vrijeme obrazlaže, a zatim bude prekinut, već je potvrdio stream,
pa combo ne može uredno preći na drugi cilj. Zadržavanje zatvara tu prazninu za combo konfiguracije
koje to zatraže:

- Potrebna je zastavica funkcionalnosti `COMBO_REASONING_HOLDBACK_ENABLED` (podrazumijevano
  **off**) i `retainReasoningBeforeAnswer: true` u **vlastitoj** konfiguraciji comboa. Settings →
  Combo defaults nikada ne omogućavaju ovu opciju.
- Opseg: streaming zahtjev za Chat Completions s jednim izborom, s historijom u običnom tekstu
  (bez alata, rezultata alata ili medija), bez vezane sesije ili zakačenog modela i sa sekvencijalnim
  slanjem (bez hedginga i bez zaštićenog cilja prioriteta). Sve ostalo zadržava današnje
  ponašanje. Pokreće se unutar kapije prvog izlaza po cilju, pa je potrebno i vremensko ograničenje
  po cilju veće od `0`: kada je ograničenje onemogućeno, zadržavanje se ne primjenjuje
  (obrazloženje se streama uobičajeno), a izvršavač bilježi upozorenje koje navodi cilj.
- Dok cilj šalje samo obrazloženje, događaje uloga ili komentare, stream se zadržava. Prvi token
  odgovora, poziv alata, odbijanje, razlog završetka ili neprepoznati okvir potvrđuje ga i svaki
  zadržani bajt stiže klijentu jednom, redoslijedom kojim je primljen. Zadržava se najviše
  **64 KiB**, a preostali budžet prvog izlaza cilja i dalje se primjenjuje.
- Ako je cilj prekinut, istekne mu vrijeme ili prekorači ograničenje dok obrazlaže, combo prelazi
  na sljedeći cilj. Samo prekid ili istek vremena ostavljaju nacrt; prekoračenje nikada ne
  prosljeđuje nacrt. Nacrt se prosljeđuje samo cilju čiji je pružalac naveden u comboovom
  `reasoningCheckpointProviders`, kao nepouzdani JSON podaci u vodećoj sistemskoj poruci, uz
  uklonjene nizove koji liče na vjerodajnice. Cilj koji nije naveden ili zahtjev koji bi mogao
  pozvati alate dobija izvorno tijelo. Potpisano, šifrovano ili skriveno obrazloženje nikada
  nije dio nacrta.
- Nacrt postoji u memoriji samo tokom zahtjeva. Nikada se ne bilježi, a slanje koje ga
  prosljeđuje obrađuje se kao zahtjev bez bilježenja: nijedan zapis poziva, snimanje pipelinea
  niti zadržani sadržaj zahtjeva ne čuva tijelo koje ga prenosi (brojači upotrebe i ishodi se
  i dalje bilježe).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Nastavljanje prekinutog streama (opcionalno uključivanje)

Prethodno zadržavanje obrađuje prekid tokom obrazloženja. Prekid nakon što je dio odgovora
stigao klijentu drugačiji je slučaj: combo ga može nastaviti na sljedećem cilju.

- Potrebna je zastavica funkcije `COMBO_STREAM_CHECKPOINT_ENABLED` (podrazumijevano **isključena**),
  `resumeStreamFromCheckpoint: true` u **vlastitoj** konfiguraciji combo-a i neprazan
  `reasoningCheckpointProviders`; samo kasniji cilj navedenog pružaoca može preuzeti obradu.
  Nije potreban `retainReasoningBeforeAnswer`.
- Opseg je isti kao kod zadržavanja (streaming, Chat Completions s jednim izborom, historija u formatu običnog teksta, bez vezane sesije ili fiksiranog modela, sekvencijalno slanje).
- Jedna zamjena po prekidu, odobrena uobičajenim provjerama, koristi jedan slot od `maxGlobalAttempts`. Mora ponoviti tačno sidro iz isporučenog teksta; klijent zatim prima samo ono što slijedi. Bez podudarnog sidra ili u slučaju bilo kakvog neuspjeha, klijent zadržava svoj prefiks i dobija prvobitnu grešku.

Detalji, ograničenja i prednost u odnosu na nastavak prema istom cilju:
[`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Strategija Fusion

`fusion` je jedina strategija koja **ne** bira jedan cilj. Ona šalje upit
**svakom modelu u panelu paralelno**, a zatim konfigurabilni **model-sudija** sintetizira
jedan konačni odgovor iz svih odgovora panela. Preneseno iz izvornog projekta `decolua/9router`
(OpenRouterov Fusion dizajn); implementacija se nalazi u `open-sse/services/fusion.ts`.

Kako funkcionira:

0. **Zaobilaženje za zahtjeve s alatima** — zahtjev koji sadrži neprazan niz `tools`, pri čemu
   `tool_choice` nije izričito postavljen na `"none"`, potpuno preskače panel: usmjerava se direktno
   na jedan model (konfiguriranog sudiju ili `panel[0]`), uz neizmijenjeno prosljeđivanje
   `tools`/`tool_choice`. Članovi panela nemaju pristup alatima, a sudijina
   direktiva za sintetiziranje obeshrabruje emitiranje poziva alata, tako da klijenti koji koriste
   agente/pozivanje alata dobijaju stvarnu odluku o pozivu alata umjesto sintetizirane proze (#6771).
1. **Paralelno slanje** (samo zahtjevi bez alata) — upit se šalje svim modelima
   panela odjednom, uz prisilno isključeno strujanje i uklonjene alate (sudiji je potrebna potpuna
   proza za sintetiziranje).
2. **Prikupljanje uz kvorum i period počeka** — čim stigne `minPanel` odgovora, pokreće se kratki
   period počeka za modele koji kasne, nakon čega se fusion nastavlja sa svime što je prikupljeno.
   Time se ograničava utjecaj najsporijeg modela na ukupno vrijeme, unutar granica čvrstog vremenskog ograničenja.
3. **Sinteza sudije** — odgovori panela se anonimiziraju (`Source 1`, `Source 2`, … — tako
   da sudija procjenjuje sadržaj, a ne brend modela) i predaju sudiji, koji analizira
   konsenzus / kontradikcije / djelimičnu pokrivenost / jedinstvene uvide / slijepe tačke, a zatim
   piše **jedan** autoritativan odgovor. Poziv sudiji zadržava originalnu klijentovu
   zastavicu `stream` + alate, tako da strujanje i daljnja upotreba alata i dalje funkcioniraju.
4. **Postepena degradacija** — 0 odgovora panela → `503`; tačno 1 preživjeli odgovor → taj se odgovor
   vraća direktno (nema se šta objediniti); panel s jednim modelom odgovara direktno.

Član panela također može biti korak `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) koji referencira
drugi combo — razrješava se kao **jedan panel-glas u obliku crne kutije** (potpuno rekurzivno prosljeđivanje u
referencirani combo, a ne paralelno slanje vlastitim ciljevima tog comboa), uz istu zaštitu od dubine/ciklusa
koju već koristi svaka druga strategija koja obrađuje combo-ref (#6764).

### Konfiguracija

Konfigurira se u comboovom objektu `config` (bez migracije sheme — ponovo koristi postojeću
tabelu `combos`):

| Polje                                    | Tip      | Zadana vrijednost | Svrha                                                                                              |
| :--------------------------------------- | :------- | :---------------- | :------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | prvi model panela | Model koji sintetizira konačni odgovor                                                             |
| `config.fusionTuning.minPanel`           | `number` | `2`               | Broj uspješnih odgovora potrebnih prije pokretanja perioda počeka (ograničeno na `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`            | Koliko dugo čekati modele koji kasne nakon što se dostigne kvorum                                  |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`           | Apsolutna granica kako jedan zaglavljeni model ne bi mogao zaustaviti zahtjev                      |

Zadane vrijednosti nalaze se u `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Primjer

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Zatim ga pozovite kao bilo koji drugi combo: `{"model":"fusion-panel","messages":[...]}`.

## Virtualna Auto-Combo fabrika

Auto Combo mehanizam ne zahtijeva unaprijed definirane kombinacije. Umjesto toga, `open-sse/services/autoCombo/virtualFactory.ts` kreira kandidate u hodu:

1. Dohvata `getProviderConnections({ isActive: true })` (sve omogućene veze)
2. Filtrira one s važećim vjerodajnicama (API ključ ili OAuth token koji nije istekao putem `hasUsableOAuthToken()`)
3. Poredi ih s `getProviderRegistry()` radi dostupnosti modela i cijena
4. Za svaku n-torku `(provider, model, connection)` kreira `VirtualAutoComboCandidate`
5. Odabire `connection.defaultModel` (ili prvi model iz registra) kao odredište za prosljeđivanje
6. Boduje svakog kandidata koristeći 16-faktorski `scorePool()` i paket težina varijante
7. Vraća rezultirajući `AutoComboConfig` u memoriji za `handleComboChat()` — nikada se ne pohranjuje u bazu podataka

To znači da **dodavanje novog pružaoca s omogućenim `auto/*` automatski proširuje skup kandidata** — nije potrebno ručno uređivanje kombinacije. Virtualna kombinacija se ponovo kreira za svaki zahtjev, pa se novododane veze ili veze koje su ponovo postale ispravne odmah uzimaju u obzir.

## Samooporavak

- **Privremeno isključivanje**: Rezultat < 0.2 → isključeno na 5 min (progresivno odgađanje, maksimalno 30 min)
- **Uvažavanje prekidača kola**: OPEN → automatski isključeno; HALF_OPEN → probni zahtjevi
- **Režim incidenta**: >50% OPEN → onemogući istraživanje, maksimalno poveća stabilnost
- **Oporavak nakon perioda čekanja**: Nakon isključivanja, prvi zahtjev je „probni” sa skraćenim vremenom čekanja

## Bandit istraživanje

5% zahtjeva (podesivo) usmjerava se nasumičnim pružaocima radi istraživanja. Onemogućeno je u režimu incidenta.

## API

**Ne postoji namjenski `POST /api/combos/auto` endpoint** — Auto-Combo se koristi na dva načina:

1. **Bez konfiguracije (preporučeno):** Pošaljite bilo koji zahtjev za dovršavanje chata sa `model: "auto"` ili `model: "auto/<variant>"`. Virtuelna fabrika izrađuje combo za svaki zahtjev — bez perzistencije i bez potrebe za API pozivima.

2. **Perzistentni combo sa `strategy: "auto"`:** Kreirajte standardni combo putem `POST /api/combos` i postavite `strategy: "auto"` te `config.auto.weights` / `config.auto.candidatePool`. Koristi se isti mehanizam bodovanja; combo se pohranjuje u `combos` i može se ponovo koristiti prema ID-u.

Za otkrivanje, `GET /api/combos/auto` izlistava svaku varijantu sa razriješenim skupom kandidata, kao i `context_length` / `max_output_tokens` — MAX vrijednosti kroz prozore skupa kandidata. Klijenti (npr. opencode plugin) moraju oglašavati ove vrijednosti umjesto `0`: nulti kontekst u potpunosti onemogućava opencode automatsko sažimanje, omogućavajući sesijama da rastu sve dok gateway-ovo čišćenje historije ne uništi kontekst. MAX je sigurno oglašavati jer auto-combo predfilter konteksta preusmjerava prevelike zahtjeve kandidatima sa velikim prozorima.

```bash
# Korištenje bez konfiguracije (bez kreiranja combi-ja)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Perzistentni auto combo putem standardnog combos endpointa
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

### Strategije auto rutera

Perzistentni combo-i sa `strategy: "auto"` mogu postaviti `config.routerStrategy` (ili naslijeđeni `config.auto.routerStrategy`) na jednu od sljedećih vrijednosti:

- `rules` — zadano ponderisano bodovanje
- `score` — bira najviši konfigurisani ponderisani rezultat. Kod potpuno izjednačenih rezultata zadržava se konfigurisani redoslijed kandidata; postojeći `explorationRate` uzorkuje iz cijelog rangiranog skupa.
- `cost` / `eco` — najjeftiniji zdravi pružalac
- `latency` / `fast` — najniža p95 latencija uz penalizaciju pouzdanosti
- `sla-aware` / `sla` — daje prednost kandidatima koji zadovoljavaju p95 latenciju, stopu grešaka i opcionalne SLO-ove troškova
- `lkgp` — prvo koristi posljednjeg poznatog dobrog pružaoca
- `nadir` — pita Nadirov [decision API](https://getnadir.com) koji model iz skupa najbolje odgovara upitu; opcionalno, uz siguran prelazak na `rules` u slučaju greške
- `decision` — pita konfigurisani decider (TypeSafe System One, vaš vlastiti decision URL ili jedan od vlastitih modela combi-ja) koji model iz skupa odgovara zahtjevu; zaštićeno podrazumijevano isključenom zastavicom `COMBO_DECISION_ROUTER_ENABLED`, uz siguran prelazak na `rules` u slučaju greške

### Strategije rutera detaljno

Auto-combo mehanizam izlaže 7 priključivih implementacija **RouterStrategy** koje možete zamijeniti putem `config.routerStrategy` (ili naslijeđenog `config.auto.routerStrategy`). Svaka strategija bira jednog pružaoca iz skupa kandidata na osnovu `RoutingContext` (tip zadatka, naznake za alate/vid, procjena tokena, opcionalna SLA politika i opcionalni posljednji poznati dobar pružalac).

#### 1. `rules` (zadano) — ponderisano bodovanje sa 16 faktora

Obuhvata postojeći mehanizam bodovanja. Filtrira kandidate sa prekidačem kola u stanju `OPEN`, zatim pokreće `scorePool()` sa trenutnim tipom zadatka i `getTaskFitness()`, birajući pružaoca sa najvišim rezultatom.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Kada koristiti**: Zadano. Koristite kada želite uravnoteženu razmjenu između svih signala.

**Alias**: `rules` (bez aliasa)

---

#### 2. `cost` / `eco` — najjeftiniji zdravi pružalac

Sortira skup kandidata prema `costPer1MTokens` (uzlazno) i bira najjeftinijeg. Prvo filtrira kandidate u stanju `OPEN`.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Kada koristiti**: Radna opterećenja osjetljiva na troškove, paketna obrada ili pozadinski poslovi.

**Aliasi**: `cost`, `eco`

---

#### 3. `latency` / `fast` — najniža p95 latencija uz penalizaciju pouzdanosti

Sortira prema `p95LatencyMs + (errorRate * 1000)`. Penalizacija stope grešaka osigurava da nepouzdani pružaoci budu rangirani niže čak i kada im je nominalna latencija niska.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Kada koristiti**: Radna opterećenja osjetljiva na latenciju, kao što su chat u stvarnom vremenu, automatsko dovršavanje ili interaktivni asistenti za programiranje.

**Aliasi**: `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — usklađenost sa SLO-ovima latencije, grešaka i troškova

Boduje svakog kandidata prema tome koliko dobro zadovoljava konfigurisanu SLO politiku:

| Faktor             | Težina | Formula                                                |
| ------------------ | ------ | ------------------------------------------------------ |
| Ocjena latencije   | 35%    | `threshold / max(value, ε)`                            |
| Ocjena grešaka     | 35%    | `threshold / max(value, ε)`                            |
| Ocjena zdravlja    | 15%    | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)      |
| Ocjena troška      | 10%    | `threshold / max(value, ε)` ili inverzno normalizirano |
| Ocjena stabilnosti | 5%     | inverzno normalizirana standardna devijacija latencije |

Kada je `hardConstraints: true`, kandidati se sortiraju prvenstveno prema **ocjeni kršenja**
(koliko premašuju bilo koji SLO), a zatim prema složenoj ocjeni. U suprotnom se koristi samo
složena ocjena.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... ocjenjuje svakog kandidata prema politici: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA polja** (postavljena u konfiguraciji kombinacije):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**Kada koristiti**: Produkcijska opterećenja sa strogim ograničenjima latencije, stope grešaka ili troška.

**Alijasi**: `sla-aware`, `sla`

---

#### 5. `lkgp` — posljednji poznati dobar provajder prvi

Prvo pokušava koristiti **posljednjeg poznatog dobrog provajdera** (ako je postavljen), a zatim se vraća na strategiju
`rules`. Korisno za lijepljenje sesije — isti provajder obrađuje naknadne zahtjeve u razgovoru.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Vraćanje na strategiju rules
    return getStrategy("rules").select(pool, context);
  }
}
```

**Kada koristiti**: Razgovori u više koraka u kojima želite da isti provajder obrađuje
naknadne zahtjeve (npr. radi keširanja, kontinuiteta konteksta ili dosljednosti cijena).

**Alijas**: `lkgp` (bez alijasa)

---

#### 6. `nadir` — izbor modela svjestan upita putem Nadira

Svaka od prethodnih strategija rangira kandidate na osnovu vlastite telemetrije; nijedna ne čita
zahtjev. `nadir` šalje posljednju korisničku poruku i ID-ove modela iz skupa servisu za odlučivanje kompanije
[Nadir](https://getnadir.com) (`POST /v1/bucket`) i usmjerava zahtjev na model
koji Nadir odabere iz tog menija (`simple` → najjeftiniji sposoban model, `complex` →
najsavremeniji model). Vezu koja opslužuje taj model i dalje bira `rules`, tako da kvota,
zdravlje i trošak i dalje određuju koji se račun koristi.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` i `OMNIROUTE_NADIR_BASE_URL` predstavljaju rezervne vrijednosti iz okruženja za ta dva
niza. `baseUrl` je potreban samo za samostalno hostovani Nadir (završni `/v1` je prihvatljiv).
Pozivi bez ključa završavaju na Nadirovom anonimnom nivou, koji je ograničen po IP adresi. Sa ključem
([kreirajte ga](https://app.getnadir.com/dashboard/api-keys)), svaka odluka se
zapisuje na vašu Nadir kontrolnu tablu. Kompletno postavljanje i provjera:
[getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Šta napušta sistem: tekst posljednje korisničke poruke (prvih 16k znakova), ID-ovi
modela kandidata i oznaka kanala `source: "omniroute"`. Ne šalju se sistemski upit, historija, alati ni
zaglavlja.

Ponašanje pri grešci je „fail-open“: istek vremena (zadano 2000 ms), odgovor koji nije 2xx, nedostupan
host, neispravan odgovor ili odabir izvan skupa rješavaju se odlukom strategije
`rules`, a razlog dobija prefiks `NadirStrategy: fallback (…)`. Nakon neuspjelog poziva
strategija preskače mrežu na 30 s, tako da prekid rada uzrokuje jedno čekanje do isteka vremena svakih 30 s,
umjesto jednog po zahtjevu. Događaji usmjeravanja prijavljuju `strategy: "nadir"` samo kada je Nadir
stvarno donio odluku.

**Kada koristiti**: Saobraćaj različite složenosti u skupu koji obuhvata različite nivoe modela (mali, srednji
i najsavremeniji model), kada želite smanjiti troškove stalnog korištenja najsavremenijeg modela.

**Alijas**: `nadir` (bez alijasa)

---

#### 7. `decision` — priključivi donosilac odluka bira model

`decision` pita **donosioca odluka** koji model u skupu odgovara zahtjevu, zatim sužava
skup na taj model i prepušta strategiji `rules` da odabere vezu (kvota, zdravlje i trošak i dalje
biraju račun). Donosilac odluka postavlja se u bloku odluke kombinacije — `config.decision`
kada se postavke rutera nalaze na vrhu `config` (što upisuje kontrolna tabla), ili
`config.auto.decision` pored `config.auto.routerStrategy`:

| `decider`     | Ko odgovara                                                                                                               | Potrebno                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), zadani model `jev-latest`                              | `typesafe` konekcija ili ključ okruženja |
| `http`        | vaš vlastiti decider na `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) ili `"openai-chat"` (dovršavanja chata) | `baseUrl` + `model`; ključ opcionalan    |
| `combo-model` | jedan od vaših modela dobavljača, pozvan unutar procesa poput fusion suca                                                 | `model` kao `provider/model` (bez combo) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Polja (validiraju se strogom šemom prilikom spremanja i ponovo u vrijeme zahtjeva):

- `decider` — `systemone`, `http` ili `combo-model`.
- `model` — TypeSafe model, model za odlučivanje na vašem URL-u ili `provider/model` poziva
  combo-modela (do 200 znakova).
- `baseUrl` — samo za `http`: `http(s)` URL do 500 znakova, bez vjerodajnica,
  upita ili fragmenta. URL koji pokazuje na ovaj OmniRoute (loopback + `PORT`) se odbija.
- `wire` — samo za `http`: `systemone` (zadano) ili `openai-chat`.
- `connectionId` — pohranjena konekcija čiji se ključ koristi (samo unutar dozvoljenih konekcija
  API ključa pozivaoca). Bez njega, `systemone` čita `typesafe` konekciju, a svaki mrežni decider
  vraća se na `OMNIROUTE_DECISION_API_KEY`. Ne postoji polje `apiKey`: ključ se nikada ne pohranjuje u combo.
- `timeoutMs` — cijeli broj, 100–5000, zadano 2000.
- `minConfidence` — 0–1; odgovor s nižom pouzdanošću vraća se na `rules` (decider koji
  ne prijavi pouzdanost računa se kao 0).
- `descriptions` — do 50 stavki (ključ do 300, tekst do 1000 znakova), indeksiranih prema
  ID-u modela ili `provider/model`; za nedefinisane stavke generiše se opis na osnovu rangiranja troška.

**Oznaka.** `COMBO_DECISION_ROUTER_ENABLED` (zadano `false`) upravlja svakim deciderom. Dok je
isključena, `decision` combo ne čita vjerodajnice, ne upućuje poziv i rutira pomoću `rules`;
zapis navodi `fallback (disabled)`. Sam pohranjeni ključ je nikada ne uključuje. Combos bez bloka
za odlučivanje uopšte nisu pogođeni.

**Šta napušta okvir.** Šalju se samo tekst posljednje korisničke poruke (do 8000 znakova;
chat/Claude `messages` ili Responses `input`) i meni ID-ova modela s njihovim opisima. Nikada se
ne šalju sistemski upit, Responses `instructions`, alati, historija, zaglavlja ni podaci računa.
Mrežni pozivi prolaze kroz zaštitu izlaznog saobraćaja dobavljača, bez ponovnih pokušaja,
preusmjeravanja i uz ograničenje odgovora od 64 KB. Poziv `combo-model` je bez streaminga,
bez alata, s `temperature: 0` i budžetom od 256 tokena; odlučivanje pokrenuto unutar poziva
za odlučivanje se odbija.

**Ponašanje u slučaju greške** je otvoreno prema zadanim postavkama: svaki neuspjeh rješava se
odlukom `rules`, a razlog glasi `decision(<decider>): fallback (<reason>)`, pri čemu je `<reason>` jedan od
`disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`,
`invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`,
`low_confidence`, `single_option` ili `no_user_text`. Nakon isteka vremena, HTTP greške ili
mrežne greške krajnja tačka se preskače 30 s. Uspješan odabir glasi
`decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. URL, ključ,
upitnik ili tijelo izvornog odgovora nikada ne dospijevaju u zapis.

Graditelj combo konfiguracija prikazuje ova polja kada je strategija rutera `decision`, s
generisanim opisima kao rezervnim tekstom i dugmetom **Test decision** koje jednom poziva
`POST /api/combos/decision-preview` s nesačuvanim postavkama (ista oznaka).

**Kada koristiti**: saobraćaj mješovite težine kada želite da klasifikator po vašem izboru
odabere nivo za svaki zahtjev, a ne konkretno Nadir.

**Alias**: `decision` (bez aliasa)

---

### Prilagođene strategije rutera

Vlastitu implementaciju `RouterStrategy` možete registrovati putem javnog API-ja:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Zatim je koristite:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Vodič za odabir strategije rutera

| Slučaj upotrebe          | Strategija  | Razlog                                     |
| ------------------------ | ----------- | ------------------------------------------ |
| Uravnoteženo opterećenje | `rules`     | Zadano — uzima u obzir sve faktore         |
| Smanjivanje troška       | `cost`      | Uvijek bira najjeftiniju opciju            |
| Smanjivanje kašnjenja    | `latency`   | Bira najbržeg pouzdanog dobavljača         |
| Strogi SLO-ovi           | `sla-aware` | Filtrira prema pragovima p95/greške/troška |
| Višepotezni chat         | `lkgp`      | Vezivanje sesije                           |
| Mješovita težina         | `nadir`     | Bira nivo modela prema upitu               |
| Vlastiti klasifikator    | `decision`  | Vaš decider bira model                     |

Polja za SLA-aware:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Prikladnost za zadatke

Više od 30 modela ocijenjeno je kroz 6 vrsta zadataka (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Podržani su zamjenski obrasci (npr. `*-coder` → visoka ocjena za programiranje).

## Rekapitulacija automatskih varijanti

`AutoVariant` u `autoPrefix.ts` definiše **7 vrijednosti** (`coding`, `fast`, `cheap`, `offline`,
`smart`, `lkgp`, `chaos`). Zajedno s osnovnim `auto` (kojim `parseAutoPrefix()` upravlja kao
`variant: undefined`) i dva ravna slojna preklapanja `auto/subscription` i `auto/thrifty`
(`FLAT_TIER_OVERLAY_IDS` u `builtinCatalog.ts`), postoji **10 ravnih ID-ova modela**:

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`,
`auto/chaos`, `auto/subscription`, `auto/thrifty`

Osim njih, razrješavaju se i kompozicije `auto/<category>[:<tier>]`, ID-ovi porodica modela (na primjer
`auto/claude-opus`) te aliasi `auto/best-*` / `auto/pro-*` u `builtinCatalog.ts`.

## Kako se nivoi uklapaju u Auto-Combo

Funkcija bodovanja sa 16 faktora (`open-sse/services/autoCombo/scoring.ts`) tretira
pripadnost nivou kao dva signala: `tierPriority` (0.0476) i `tierAffinity` (0.0476). Pogledajte
kanonsku [tabelu faktora bodovanja](#how-it-works-persisted-auto-combos) iznad za kompletan
skup `DEFAULT_WEIGHTS` — prilagođavanja za svaki paket (ship-fast/cost-saver/quality-first/
offline-friendly) navedena su u tabeli „Profili težina po paketu“.

Sam nivo **ne** daje automatski prednost Nivou 1 — ako je latencija Nivoa 1 loša ili
odnos troškova i kvaliteta nije optimalan, Nivo 2 pobjeđuje. Da biste nametnuli redoslijed
nivoa, koristite combo strategiju `priority` i rasporedite pružaoce usluga prema nivou.

Da biste dali snažnu prednost Nivou 1 (pretplata), povećajte težinu `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Pogledajte [`docs/guides/TIERS.md`](../guides/TIERS.md) za definicije nivoa i klasifikaciju pružalaca usluga.

## Testiranje i pokrivenost

### Deterministička matrica odluka usmjeravanja (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` dokazuje odluku o usmjeravanju **decision** javnih
strategija koje pokriva, od početka do kraja kroz stvarni combo cjevovod s lažnim upstreamom.
Pokrivenost uključuje:

- 18 od 22 javne strategije u `ROUTING_STRATEGY_VALUES` (uređene, ponderisane, troškovne, kontekstualne,
  fuzione, …); `quota-weighted`, `cache-optimized`, `pipeline` i `jev` nisu obuhvaćene
  matricom i oslanjaju se na vlastite jedinične testove.
- `quota-share` (interno) od početka do kraja: DRR pravednost + smanjenje prioriteta zasićenih
  ciljeva putem stvarne spojne tačke `selectQuotaShareTarget` (`registerQuotaFetcher` / `setLKGP` /
  `__setHeadroomSaturationFetcherForTests`).
- `context-relay` pokrivenost univerzalnog preusmjeravanja preko svih brojeva ciljeva.

Ovaj skup testova se izvršava u CI-ju (`test:integration` job) s opcijama
`--test-concurrency=1` i `--test-force-exit`, tako da je determinističan i ne zahtijeva aktivne
vjerodajnice.

### Kontrolisani smoke test uživo (NIJE u CI-ju — stvarni provajderi)

| Komanda                                | Šta radi                                                                                                     |
| :------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Usmjeravanje u istom procesu kroz stvarne komponente s `RUN_COMBO_LIVE=1`; pravi snimak aktivne OmniRoute DB |
| `npm run test:combo:live:vps`          | HTTP pozivi prema aktivnom OmniRoute serveru (postavite `COMBO_LIVE_BASE_URL`)                               |
| `npm run test:combo:live:vps:failover` | Isto, s namjerno izazvanim scenarijima prebacivanja                                                          |

Ovi smoke testovi provjeravaju stvarnu putanju komunikacije (combo → provajder → završetak). Namjerno
su izostavljeni iz CI-ja jer zahtijevaju aktivne vjerodajnice i pristup VPS-u.

## Datoteke

| Datoteka                                                  | Svrha                                                                                                    |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | Funkcija za bodovanje s 16 faktora, `DEFAULT_WEIGHTS`, norma skupa                                       |
| `open-sse/services/autoCombo/taskFitness.ts`              | Pretraga prilagođenosti modela × zadatka                                                                 |
| `open-sse/services/autoCombo/engine.ts`                   | Logika odabira, bandit, ograničenje budžeta                                                              |
| `open-sse/services/autoCombo/selfHealing.ts`              | Isključivanje, probe, režim incidenta                                                                    |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 profila težina (ship-fast, cost-saver, quality-first, offline-friendly, reliability-first, chaos-mode) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Parser prefiksa `auto/` + 6 varijanti                                                                    |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Izrada `AutoComboConfig` u memoriji iz aktivnih konekcija                                                |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testna tačka za priključivanje za lažiranje registra provajdera                                          |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategije)                                                                |
| `src/sse/handlers/chat.ts`                                | Integracija: kratki spoj auto-prefiksa                                                                   |

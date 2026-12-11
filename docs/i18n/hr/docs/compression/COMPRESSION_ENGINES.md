# Compression Engines (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

Kompresija u OmniRouteu temelji se na ugovorima mehanizama. Način rada može izravno pokretati jedan mehanizam
(`caveman` ili `rtk`) ili deterministički složeni cjevovod koji redom izvršava više mehanizama.

## Načini rada

| Način rada   | Putanja mehanizma                                                                              | Namijenjeni unos                                  |
| ------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `off`        | nema                                                                                           | Točno očuvanje upita                              |
| `lite`       | Caveman lite pomoćnici                                                                         | Niskorizično uvijek uključeno čišćenje            |
| `standard`   | Caveman                                                                                        | Kondenzacija upita prirodnog jezika               |
| `aggressive` | Caveman + sažimači povijesti/alata                                                             | Duge sesije chata                                 |
| `ultra`      | Caveman + pomoćnici za obrezivanje                                                             | Oporavak ograničenja konteksta                    |
| `rtk`        | RTK                                                                                            | Izlaz terminala, shella, builda, testa i gita     |
| `omniglyph`  | OmniGlyph                                                                                      | Kontekst kao slika na izvornoj žici pružatelja    |
| `stacked`    | Cjevovod. Zadana postavka zahtjeva je `session-dedup -> lite`. `rtk -> caveman` je opcionalno. | Mješoviti zapisi alata i proza, maksimalna ušteda |

### OmniGlyph profili kompresije

`omniglyph` mehanizam (paket `omniglyph`, 1.4.0+) prihvaća imenovani semantički profil, postavljen
globalno putem `omniglyph.profile` u postavkama kompresije ili po koraku putem
konfiguracije koraka složenog cjevovoda:

| Profil        | Granica                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Zadano. Politika koju su mjerili objavljeni računi — sustav slika, dokumentacija alata i gusta povijest |
| `balanced`    | Zadržava živo stanje izvornim, štiti zadnjih 8 poteza, sažima stariju zatvorenu povijest                |
| `coding-safe` | Zadržava autoritet, sheme alata i izlaz alata uživo izvornim, štiti zadnjih 12 poteza                   |
| `passthrough` | Ruta bez transformacije; mehanizam se preskače                                                          |

Profil je **gornja granica, a ne donja**: `mergeCompressionProfileOptions` u paketu
odbija dopustiti pozivatelju da premosti ponovno otvaranje gubitničke trake koju je profil zatvorio,
tako da `preserveSystemPrompt: false` po koraku ne može ponovno omogućiti kompresiju sustava pod `coding-safe`.

Mjereno na ovoj bazi koda: `coding-safe` i `balanced` podižu `minCompressChars` na svoj
maksimum i zadržavaju sustav, sheme alata i rezultate alata izvornim, tako da sesija koja još
nije akumulirala povijest staje na `below_min_chars` i mehanizam ne transformira ništa.
Zato je zadana postavka `aggressive`, a ne najsigurniji profil.

Paket rješava vlastiti opseg modela i profil iz svoje konfiguracije okruženja.
OmniRoute nikada ne delegira odluku: adapter fiksira pristup modelu na najrestriktivniji
opseg paketa, tako da postavke host okruženja mogu samo suziti dopuštenu listu, nikada je
proširiti izvan OmniRouteovih izmjerenih računa.

## Registar mehanizama

Registar se nalazi u `open-sse/services/compression/engines/registry.ts`. Mehanizmi izlažu zajednički
ugovor:

- `id`: stabilni ID mehanizma, kao što je `caveman` ili `rtk`
- `apply(text, config)`: zastarjeli put izvršavanja koji upotrebljavaju složeni cjevovodi
- `compress(input, config)`: primarni put izvršavanja koji vraća tekst i statistiku
- `getConfigSchema()`: vraća strukturu valjane konfiguracije nalik JSON shemi
- `validateConfig(config)`: vraća `{ valid, errors[] }`

Registracija se izvodi pomoću `registerCompressionEngine(engine)` (ili `registerEngine` za napredne slučajeve),
koji prije prihvaćanja poziva `assertValidEngine()` i `validateConfig(defaultConfig)`.
Upotrijebite `unregisterCompressionEngine(id)` za uklanjanje mehanizma tijekom izvođenja.

`strategySelector.ts` registrira ugrađene mehanizme prije pokretanja kompresije. To omogućuje pretpregledu,
kompresiji tijekom izvođenja, složenom načinu rada, testovima i budućim mehanizmima da upotrebljavaju isti put izvršavanja.

### Kompresija MCP opisa (povezano)

Zaseban registar komprimira metapodatke opisa MCP alata na razini registra — pogledajte
`open-sse/mcp-server/descriptionCompressor.ts` i [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Ponovno upotrebljava
pravila Cavemana, ali djeluje na metapodacima alata, a ne na sadržaju zahtjeva.

### Dodatni ugrađeni mehanizmi

Uz Caveman, RTK i LLMLingua-2, registar uključuje nekoliko specijaliziranih mehanizama bez gubitaka /
strukturnih mehanizama (koje upotrebljavaju složeni cjevovodi, razvojno okruženje i testovi):

| Mehanizam     | Id              | Što radi                                                                                                                                                                                |
| ------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR           | `ccr`           | Content-Compress-Retrieve (H4): zamjenjuje velike susjedne blokove teksta referencama adresiranima sadržajem, tako da se ponovljeni/veliki blokovi šalju jednom, a zatim referenciraju. |
| headroom      | `headroom`      | SmartCrusher (H3 + N5): tablična kompakcija bez gubitaka homogenih sadržaja JSON polja u stupčani oblik `[N rows]`.                                                                     |
| ionizer       | `ionizer`       | Uzorkovanje redaka s početka/sredine/kraja za vrlo velike homogene blokove, uz pohranu izostavljene sredine kao CCR reference adresirane sadržajem.                                     |
| session-dedup | `session-dedup` | Deduplikacija između interakcija adresirana sadržajem (nadahnuta TokenMizerom): izostavlja tekst koji se već pojavio u ranijim interakcijama iste sesije.                               |

**Uputa protokola dohvaćanja CCR-a (#8033):** kada CCR prvi put zamijeni ≥1 blok u
zahtjevu, mehanizam dodaje na početak jednu idempotentnu poruku `system` (koja počinje
sentinelom `[CCR protocol]`) i poučava pozivatelja ugovoru oznaka → alat: što znači
oznaka `[CCR retrieve hash=<24hex> chars=N]`, da se hash mora kopirati doslovno
(svih 24 heksadecimalnih znakova — pogrešno kopirani hashovi vjerojatan su uzrok pogrešaka
"block not found") te da oznaka `[dedup:ref sha=...]` znači "pogledaj unatrag u povijest", a ne "pozovi
alat". Napomena se umeće **samo kada oglašeni `tools[]` pozivatelja dokazuje da on doista može
pristupiti `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` u
`open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — običan
pozivatelj kompatibilan s OpenAI-jem bez tog alata nikada ne prima uputu da pozove nešto
čemu ne može pristupiti. Idempotentnost se osigurava pretraživanjem povijesti poruka u potrazi za sentinelom
prije umetanja, tako da zahtjevi s više interakcija (koji ponovno reproduciraju prethodne poruke) ne gomilaju
napomenu jednom po interakciji.

## Caveman

Način rada Caveman usmjeren je na semantičko sažimanje obične proze:

- čuva blokove koda, URL-ove, JSON, putanje i strukturirane podatke
- uklanja poštapalice, ublažavajuće izraze, ponovljeni kontekst i opširne povezne formulacije
- podržava jezično prilagođene pakete pravila za datoteke u `open-sse/services/compression/rules/`
- ostaje dostupan putem naslijeđenih načina rada `standard`, `aggressive` i `ultra`

Površina nadzorne ploče nalazi se na `Dashboard -> Context & Cache -> Caveman`.

Izvorni Caveman navodi `~75%` manje izlaznih tokena, prosječnu uštedu izlaza od `65%` u referentnim testovima
s rasponom od `22-87%` te alat za kompresiju ulaza od `~46%`. OmniRoute upotrebljava broj
za ulaznu kompresiju Cavemana pri dokumentiranju kombiniranih ušteda na upitima/kontekstu; izlazni način
Cavemana ostaje zasebna značajka ponašanja odgovora.

## RTK

Način rada RTK usmjeren je na izlaz naredbi i alata:

- otkriva klase izlaza kao što su `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest,
  Cargo/Go testovi, TypeScript/Vite/Webpack međuverzije, ESLint, npm provjere/instalacije, Docker zapisnici,
  `find`/`grep` ljuske, tragovi stoga i generički zapisnici
- primjenjuje 49 JSON filtara iz `open-sse/services/compression/engines/rtk/filters/`
- podržava deklarativni cjevovod u stilu RTK-a: uklanjanje ANSI-ja, zamjenu, prečac za podudaranje izlaza,
  uklanjanje/zadržavanje redaka, skraćivanje po retku, skraćivanje početka/kraja/maksimalnog broja redaka i pričuvni sadržaj za prazan rezultat
- podržava projektne filtre uvjetovane povjerenjem u `.rtk/filters.json` i globalne filtre u
  `DATA_DIR/rtk/filters.json`
- uklanja ANSI sekvence, šum pokazatelja napretka, ponovljene retke i nekorisni tipski tekst
- čuva pogreške na temelju kojih se može djelovati, upozorenja, sažetke, promijenjene datoteke i završni kontekst
- po želji može zadržati redigirani neobrađeni izlaz za oporavak/otklanjanje pogrešaka putem autentificiranih
  ruta za upravljanje

Površina nadzorne ploče nalazi se na `Dashboard -> Context & Cache -> RTK`.

Operativne pojedinosti o prilagođenim filtrima, povjerenju, provjeri i oporavku neobrađenog izlaza nalaze se u
[`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

Izvorni RTK navodi uštedu od `60-90%` pri kompresiji izlaza naredbi. Primjer u njegovoj datoteci README prikazuje
kako se 30-minutna sesija Claude Codea smanjuje s `~118,000` tokena na `~23,900`, odnosno uštedu od `79.7%`.

## LLMLingua-2 (semantičko obrezivanje)

LLMLingua-2 način rada** semantički leksem podrezivanje** na prozi koristeći mali ONNX klasifikator tokena, nadopunjujući Caveman i RTK motore temeljene na pravilima:

- sažima prozu samo u nesustavnim porukama; ograđeni kodni blokovi i drugi sačuvani konstrukti nikad se ne mijenjaju
- pokreće `@atjsh/llmlingua-2` pozadinu (ONNX preko `@huggingface/transformers`) u radnoj niti, tako da zaključivanje modela nikada ne blokira petlju događaja zahtjeva
- je** koji se može složiti** (`stackPriority` 35): u naslaganom cjevovodu pokreće se nakon strukturnih motora (CCR, session-dedup, headroom, Caveman ), ali prije `ultra`, budući da je semantičko obrezivanje najučinkovitije na već strukturalno komprimiranom tekstu — npr. `rtk -> caveman -> llmlingua`
- **fail-otvara se pri bilo kojoj pogrešci** (nedostaju izborni deps, worker spawn, model load, inference ili timeout) → originalni tekst se vraća nepromijenjen, nikada greška

Položaj motora: `open-sse/services/compression/engines/llmlingua/`. Površina armaturne ploče je `Dashboard -> Context & Cache -> LLMLingua`.

### Modeli

Zadani model je**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, brzo). Veća točnost** BERT-baza** model (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) dostupan je preko polja konfiguracije motora `model`. `@huggingface/transformers` lijeno preuzima odabrani model iz HuggingFace Huba u `${DATA_DIR}/models/llmlingua` pri prvom pozivu (`modelStore.ts`); nadjačavanje `modelPath` konfiguracije usmjerava ga na lokalnu kopiju umjesto toga (izvanmrežne / zračne instalacije).

### Izborne ovisnosti i instalacija na zahtjev

LLMLingua runtime peer stack koji se može rezati je** neobavezan** . Dva paketa su deklarirana kao `optionalDependencies` u `package.json` i zadržana** vanjski** prema proizvodnoj izradi (`scripts/build/prepublish.ts` ih ne spaja):

| Paket                | Verzija (pin) | Bilješke                                   |
| -------------------- | ------------- | ------------------------------------------ |
| `@atjsh/llmlingua-2` | `2.0.5`       | Ulazni paket; ostale proglašava vršnjacima |
| `js-tiktoken`        | `^1.0.20`     | Tokenizator                                |

`@huggingface/transformers` je prikvačen na `^4.2.0` (dijeli se s lokalnom stazom ugrađivanja i također se prati u samostalni paket); `@atjsh/llmlingua-2@2.0.5` je jednak njemu sa `"^3.5.2 || ^4.0.0"`, tako da su podržani i Transformers.js v3 i v4. Od 2.0.4, `@atjsh/llmlingua-2` više ne zahtijeva `@tensorflow/tfjs`, koji je uklonio najvećeg pojedinačnog doprinositelja (TensorFlow.js) sa SLM stoga. Samo dva gornja paketa su ravnopravni SLM koji se mogu rezati. Standardni `npm install` (dev) automatski instalira dodatni stog osim ako su izostavljene neobavezne ovisnosti.

**Zašto na zahtjev:** paket koji je objavio npm, samostalni paket i otprema Docker slike** bez** ove deps ostati vitak. Kada su odsutni, radnička vrata ovisnosti (proba za rješavanje `@atjsh/llmlingua-2` u `worker.ts`) otkazuju i motor** fail-otvara tiho** — odabir LLMLingua postaje no-op (tekst se vraća nepromijenjen, greška nije zabilježena). Da biste ga aktivirali u smanjenom okruženju, instalirajte dodatni skup:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

Uklanjanje `@tensorflow/tfjs` (2.0.4 +) eliminira prethodno dominantnog ~ 800 MB doprinositelja — preostali trag je transformers.js + onnxruntime-node runtimes, plus TinyBERT model (~ 57 MB) preuzet pri prvoj upotrebi (ne putem npm-a).

Po okruženju:

- **Dev / `npm install`** — instaliran automatski osim ako ste prošli `--omit=optional` (ili `--no-optional`). Nikakva radnja nije potrebna.
- **Globalni npm (`npm i -g omniroute`) / samostalan** — pokrenite gornju instalacijsku naredbu unutar direktorija instaliranog paketa ili ponovno instalirajte bez izostavljanja opcijskih deps-ova.
- **Docker** — dodajte naredbu za instaliranje u izvedeni sloj slike; objavljena slika isporučuje se tanka po dizajnu.
- **VPS (PM2)** — instalirajte u `node_modules` aplikacije, zatim ponovno pokrenite proces kako bi radnik ponovno ispitao vrata.
- **Next.js samostalan (`npm run build` → `.build/next/standalone/server.js`)** . Naredba provjerava izvorne ovisnosti, gradi Next.js, zatim pokreće `scripts/build/colocate-standalone.mjs` nakon što je izgradnja uspjela. Skripta za kolokaciju povezuje radnu datoteku s esbuildom i kopira njene izborne ovisnosti u samostalno stablo jer ih Next.js praćenje izostavlja. Kolokacija je idempotentna, a motor se ne otvara kada nema njegovih ovisnosti.

**Provjerite je li aktivan:** s odabranim LLMLingua, stvarna proza se zapravo smanjuje (motor prestaje s otvaranjem), a prvi zahtjev pokreće preuzimanje modela u `${DATA_DIR}/models/llmlingua`. Vrata namjerno ispituju samo `@atjsh/llmlingua-2` — ostali peeri su samo ESM i `require.resolve` baca na njih čak i kada je prisutan — tako da se radnik i dalje ne otvara ako bilo koji peer stvarno nedostaje u `import()` vremenu.

## Složeni cjevovodi

Složeni način rada izvršava korake cjevovoda redom. Zadani redoslijed je:

```txt
rtk -> caveman
```

Upotrijebite ovo za sesije agenata za programiranje u kojima upit kombinira izlaz naredbi s tekstom
koji je napisao korisnik ili asistent. RTK najprije smanjuje opširne zapisnike alata, a zatim Caveman
sažima preostali prirodni jezik.

Koraci cjevovoda konfiguriraju se putem opcije `stackedPipeline` u postavkama sažimanja ili kroz
kombinacije sažimanja.

Kada oba mehanizma smanjuju isti prihvatljivi sadržaj, uštede se multipliciraju:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP filtar stabla pristupačnosti

Pametni MCP filtar stabla pristupačnosti sloj je sažimanja nakon izvršavanja koji se primjenjuje na
**rezultate alata**, a ne na upite ili kontekst. Namijenjen je opširnim sadržajima stabla
pristupačnosti i snimki preglednika koje vraćaju alati kao što su Playwright, computer-use i MCP
poslužitelji za automatizaciju preglednika.

### Što radi

1. **Uklanjanje šuma** — uklanja prazne generičke/tekstne unose (`- generic:`, `- text: ""`)
2. **Sažimanje susjednih elemenata** — kada je ≥ `collapseThreshold` (zadano 30) uzastopnih redaka
   strukturno ponovljeno, sažima ih na prvih `collapseKeepHead` (zadano 10) redaka + sažetak broja +
   posljednjih `collapseKeepTail` (zadano 5) redaka
3. **Očuvanje referenci** — sidra `[ref=eXX]` koja zahtijevaju Playwright/computer-use nikada se ne
   mijenjaju
4. **Strogo skraćivanje** — ako tekst nakon sažimanja i dalje premašuje `maxTextChars` (zadano
   50.000), skraćuje ga uz navigacijsku uputu kako bi agent mogao nastaviti s radom

### Lokacija mehanizma

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← ulazna točka smartFilterText()
  collapseRepeated.ts ← algoritam sažimanja susjednih elemenata
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Konfiguracija

Upravlja se putem `compression.mcpAccessibility` u globalnim postavkama (migracija 056). Zadana
konfiguracija:

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

Filtar se primjenjuje samo na sadržaje rezultata alata čiji je `type` `"text"` i čija duljina
premašuje `minLengthToProcess`. Ne utječe na sažimanje upita ni na sadržaje zahtjeva.

### Očekivane uštede

60–80% na rezultatima alata za snimke preglednika, ovisno o složenosti stranice. Algoritam sažimanja
ima složenost O(n) prema broju redaka i dodaje zanemarivo kašnjenje.

### Ovaj filtar u usporedbi s prethodno navedenim mehanizmima sažimanja

| Aspekt           | Caveman / RTK / Stacked   | MCP filtar pristupačnosti              |
| ---------------- | ------------------------- | -------------------------------------- |
| Cilj             | Upiti zahtjeva / kontekst | Rezultati MCP alata                    |
| Okidač           | Postavka načina sažimanja | `compression.mcpAccessibility.enabled` |
| Opseg            | Sve SSE poruke            | Samo rezultati alata                   |
| Referentna sidra | Nije primjenjivo          | Bezuvjetno se čuvaju                   |

---

## Kombinacije kompresije

Kombinacije kompresije imenovani su profili kompresije koji se mogu dodijeliti kombinacijama usmjeravanja:

- `compression_combos`: pohranjuje način rada, cjevovod, RTK konfiguraciju, jezičnu konfiguraciju i oznaku zadanog profila
- `compression_combo_assignments`: mapira kombinaciju kompresije na kombinaciju usmjeravanja
- integracija tijekom izvođenja razrješava dodijeljenu kombinaciju kompresije prije generičkih nadjačavanja kombinacije
- analitika uključuje `compression_combo_id` i `engine`

Lokacija na nadzornoj ploči: `Dashboard -> Context & Cache -> Compression Combos`.

## Preduvjeti / vodič za operatera (CCR & session-dedup)

CCR (`ccr`) i `session-dedup` zamjenjuju ili brišu tekst i ostavljaju a** marker** iza. Ovaj odjeljak je referenca operatera za spajanje klijenta, čitanje dva markera i dohvaćanje ili dijagnosticiranje izbrisanog sadržaja. Mehanika svakog motora opisana je gore; ovo je sloj "kako to pokrenuti".

### Prijevozi i krajnje točke

Do MCP poslužitelja koji izlaže CCR alate može se doći na tri načina. Zadana baza URL je `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Prijevoz                               | URL / naredba                           | Bilješke                                                                                                                              |
| -------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Streamable HTTP (klijent, preporučeno) | `http://localhost:20128/api/mcp/stream` | Krajnja točka s kojom trenutačni MCP klijenti razgovaraju.                                                                            |
| Legacy SSE singleton                   | `http://localhost:20128/api/mcp/sse`    | Stariji singleton prijevoz. To** zatvara** streamable sesije; koristite `streamable-http` klijente protiv `/api/mcp/stream`, ne ovog. |
| stdio                                  | `omniroute --mcp`                       | Za IDE MCP konfiguraciju koja pokreće proces. Ne postoji `--dev` zastavica; `omniroute --mcp` je stdio ulazna točka.                  |

### Razine pohrane (ono što preživi ponovno pokretanje)

CCR je a** dvoslojni** pohrana, ne samo u memoriji:

- **Vruća razina u memoriji** — po bloku cap 2 MiB, po principalu 16 MiB, globalno 64 MiB. Unosi su zadani na 24 h TTL (maksimalno 7 dana). Potpuno MCP dohvaćanje iz memorije ograničeno je na 256 KiB; sve što je veće i dalje je dostupno kroz ranged/grep modove.
- **Izdržljiva SQLite razina** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, uključeno prema zadanim postavkama) — podupire sloj u memoriji tako da blok preživi LRU izbacivanje, ponovno pokretanje ili povratno slijetanje na drugu instancu. Red zadržava TTL bloka, tako da blok nakon svog TTL nestaje s obje razine.

Tri čuvara drže izdržljivu razinu ograničenu — blok ostaje samo memorija kada:

1. blok je gotov** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. runtime je runtime u oblaku (bez lokalnog diska);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Dakle, "blok je nestao" nije sveobuhvatna priča o ponovnom pokretanju: blok sub-512 KB u lokalnom vremenu izvođenja koje nije u oblaku preživi ponovno pokretanje putem trajnog sloja dok se njegov TTL ne isprazni, pod uvjetom da je njegovo trajno pisanje uspjelo. To pisanje je najbolji pokušaj i izlazi izvan putanje zahtjeva: ispušta se dok je 1000 trajnih pisanja već na čekanju, pogreška SQLite pisanja se bilježi (`[ccr] durable persist failed`) i ne pokušava se ponovno, a rušenje prije pokretanja odgođenog pisanja također ga gubi. Takav blok ostaje samo u memoriji i nestaje nakon ponovnog pokretanja. Pogledajte [referencu okruženja](../reference/ENVIRONMENT.md) za varijablu.

### Dva markera

| Marker                                | Značenje                                                                                                                              | Što model treba učiniti                                                                                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `[CCR retrieve hash=<24hex> chars=N]` | Veliki blok je pohranjen sa sadržajnom adresom.                                                                                       | Nazovite `omniroute_ccr_retrieve` s** 24-hex hash kopirano doslovno** da biste dobili izvorni tekst natrag.                                                                                                  |
| `[dedup:ref sha=…]`                   | `session-dedup` elidirani tekst već poslan u ranijem krugu iste sesije. Ovo je** namjerni pogled unatrag** , a ne gubitak ili greška. | učiniti** ne** pozovite bilo koji alat i učinite** ne** pokušati ga "rekonstruirati". Prvo pojavljivanje teksta je kanonski prijepis; trenutni potez se nikada ne prepisuje, dedupira se na kasnijem potezu. |

`[dedup:ref]` pregled unatrag je namjerna protokolarna odluka — nema rekonstrukcije prije slanja. Tretirajte to kao "točno ovaj tekst je već bio emitiran ranije u ovoj sesiji."

### Preduvjeti klijenta

- **Ključ (stdio):** stdio pozivatelj ne nosi identitet po zahtjevu, pa se autentificira sa `OMNIROUTE_API_KEY` (postavljenim u `env` poslužitelja MCP ). Bez njega pozivatelj je anoniman i alati koji zahtijevaju principala mogu se pogoršati.
- **`tools[]` je preduvjet za ubrizgavanje.** Umetnuta je instrukcija protokola za dohvaćanje CCR (#8033).** samo** kada oglašeni `tools[]` zahtjeva dokaže da klijent zapravo može doseći `omniroute_ccr_retrieve`. Podudaranje je podudaranje zadnjeg segmenta omeđeno separatorom (`__`, `.`, `/`, `:`) — nikad goli podniz — tako da se ime u prostoru imena kao što je `mcp__gateway__omniroute_ccr_retrieve` i dalje računa. Odsutan ili nepodudarni `tools[]` znači da instrukcija _nije_ ubačena, prema dizajnu.
- **`codemode:false` (OpenCode klijenti).** OpenCode prema zadanim postavkama koristi Code Mode, koji oglašava samo svoje izvorne alate modelu i** ne radi** stavite MCP alate na izvorni `tools[]` popis. Postavite `codemode: false` na unos MCP poslužitelja tako da se reklamiraju `omniroute_ccr_*` alati. Ovo je a** klijent** postavka, a ne OmniRoute. OpenCode imenuje alat `<server>_<tool>`, tako da poslužitelj nazvan `omniroute` izlaže `omniroute_omniroute_ccr_retrieve`; `_` je jedan od odgovarajućih separatora, tako da se instrukcija CCR ubacuje pod tim imenom kada zahtjev nosi CCR marker.
- **ravnatelji.** Pohranjivanje i dohvaćanje su izolirani po autenticiranom principalu (po API ključu). Ključ vidi samo svoje blokove.

### Opseg po alatu

Provedba opsega uvijek je uključena za HTTP/SSE pozivatelje uskog opsega. Alati `omniroute_` CCR zahtijevaju:

| Alat                     | Opseg               |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Opseg koji nedostaje vraća an**MCP rezultat pogreške alata** (`isError: true`, ne HTTP 403 — `403 LOCAL_ONLY` je zasebna autentifikacija čuvara rute povratne petlje): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Minimalni daljinski ključ može držati `mcp:connect` (ovlašćuje `/api/mcp/` samo lokalno izdvajanje) plus specifični read/write opseg koji mu je potreban.

### Matrica klijenata

| Klijent             | Prijevoz                                        | Konfiguracija za korištenje                                                                                                                                                                                                                                   | `tools[]` reklamirao? (umetnuta instrukcija → CCR )                                                                                                                    |
| ------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude kod          | streamable-http                                 | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                             | Da — MCP-sposoban; ubrizgan.                                                                                                                                           |
| Cursor / Cline      | `stdio`** ili** `streamable-http`               | stdio: `omniroute --mcp` sa `OMNIROUTE_API_KEY` u `env`; ili udaljeni MCP unos koji pokazuje na `http://localhost:20128/api/mcp/stream` (pogledajte [Vodič za postavljanje → MCP konfiguracije klijenta](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Da — reklamira `omniroute_ccr_*` alate.                                                                                                                                |
| OpenCode            | streamable-http                                 | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, plus `codemode: false`                                                                                                                                                              | Alati reklamirani samo sa `codemode: false`; zatim ubrizgava, imenujući `omniroute_omniroute_ccr_retrieve` (pogledajte [preduvjete klijenta](#client-prerequisites) ). |
| OpenAI-kompatibilan | HTTP kompatibilan s OpenAI-jem (završeci chata) | standardni klijent za završetak chata protiv OpenAI-kompatibilne krajnje točke                                                                                                                                                                                | **Nikada** — jednostavnom OpenAI-kompatibilnom pozivatelju nikada se ne kaže da pozove alat, a instrukcija se ne ubacuje.                                              |

### Ograničenja dohvaćanja i označavanje stranica

rezultati teksta alata MCP su ošišani oko `mcpAccessibility.maxTextChars` (zadano `50000`). `full` dohvat bloka ograničen je na 256 KiB —** ne postoji neograničeno potpuno dohvaćanje** . Kada je `chars=N` bloka velik, prelistajte ga umjesto da povlačite cijelu stvar:

- Osnovno pravilo:**`chars > 40000` → koristi `mode`** , nikad goli pun.
- `mode:"grep"` — regex `pattern` podudara red po red, do 1000 odgovarajućih redaka (`unique: true` ispušta ponavljanja), najjeftinije za "pronađi jedan redak koji mi treba."
- `mode:"lines"` — raspon linija s indeksom 1; treba i `start` i `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` linije.
- `mode:"stats"` — broj linija, znakova i bajtova bez tijela.

Upotrijebite `mode:"lines"` sa `start`/`end` da hodate po dugačkom bloku stranica umjesto da tražite cijelu stvar odjednom.

### Imenovanje alata

Alat za dohvaćanje trenutačno se zove `omniroute_ccr_retrieve` (prefiks `omniroute_` zastarjelo je rješenje za sukobe imena između poslužitelja). Čišći naziv alata s ograničenim sufiksom i popravak za MCP JSON rezultate skraćeni srednji niz prate se kao uzvodni nastavak; ova stranica dokumentira samo trenutno, isporučeno ponašanje.

### Životni ciklus sesije

Streamable-HTTP sesije su u stanju mirovanja i poslužitelj ih žanje; prozor mirovanja postavlja `OMNIROUTE_MCP_SESSION_IDLE_MS` (zadano 5 minuta; navedeno imenom, a ne tvrdo kodiranom vrijednošću, tako da se ova stranica ne pomiče kada se promijeni). Simptom idle-reaped sesije je HTTP 404 sa `Unknown Mcp-Session-Id` — lijek je ponovno povezivanje ili ponovno pokretanje sesije,** ne** za rotiranje ključa, promjenu opsega ili preimenovanje alata.

## API sučelje

| Ruta                                   | Svrha                                                                     |
| -------------------------------------- | ------------------------------------------------------------------------- |
| `/api/settings/compression`            | Globalne postavke kompresije (uključuju konfiguraciju `mcpAccessibility`) |
| `/api/compression/preview`             | Pretpregled bilo kojeg načina kompresije                                  |
| `/api/compression/language-packs`      | Popis dostupnih jezičnih paketa Caveman                                   |
| `/api/context/caveman/config`          | Pseudonim za postavke Caveman                                             |
| `/api/context/rtk/config`              | Zadane vrijednosti i postavke RTK-a                                       |
| `/api/context/rtk/filters`             | Katalog RTK filtara                                                       |
| `/api/context/rtk/test`                | Krajnja točka za pretpregled/testiranje RTK-a                             |
| `/api/context/rtk/raw-output/[id]`     | Autentificirani oporavak redigiranog neobrađenog izlaza                   |
| `/api/context/combos`                  | CRUD za kombinacije kompresije                                            |
| `/api/context/combos/[id]/assignments` | CRUD za dodjelu kombinacija usmjeravanja                                  |
| `/api/context/analytics`               | Pseudonim za analitiku kompresije                                         |

Rute za upravljanje zahtijevaju autentifikaciju za upravljanje ili provjere pravila API ključa.

## MCP alati

Kompresija izlaže pet MCP alata:

| Alat                                | Opseg               | Svrha                                         |
| ----------------------------------- | ------------------- | --------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Postavke, analitika i statistika predmemorije |
| `omniroute_compression_configure`   | `write:compression` | Ažuriranje globalnih postavki                 |
| `omniroute_set_compression_engine`  | `write:compression` | Postavljanje načina rada i izbornog cjevovoda |
| `omniroute_list_compression_combos` | `read:compression`  | Popis kombinacija kompresije                  |
| `omniroute_compression_combo_stats` | `read:compression`  | Čitanje analitike kombinacija/mehanizama      |

## Opseg i izuzeci

**Ugradnje se nikada ne komprimiraju.** `open-sse/handlers/embeddings.ts` nikada ne poziva nijedan
mehanizam kompresije — tijela zahtjeva/odgovora prolaze izravno do izvršitelja bez izmjena.
To je trenutačno strukturno svojstvo (ugradnje i dovršavanja razgovora imaju odvojene rukovatelje), a ne
provjera tijekom izvođenja, no to znači da problem izobličenja vektora iz #8034 nema površinu izloženosti
u putanji ugradnji.

**Filtar izuzimanja po modelu/krajnjoj točki (#8034).** Za dovršavanja razgovora operator može navesti
ID-jeve modela / ciljeve `provider/model` koji se nikada ne smiju komprimirati — zaštitna mjera korisna ako
se kompresija kasnije poveže bliže putanji povezanoj s ugradnjama, a općenito je korisna
za svaki model kod kojeg je važan potpuno identičan upit na razini bajtova (determinističke evaluacije, prefiksi
osjetljivi na predmemoriju itd.).

- Polje postavki: `exclusions?: string[]` u globalnoj konfiguraciji kompresije
  (`GET`/`PUT /api/settings/compression`), trajno pohranjeno putem postojećeg prostora naziva `key_value` za kompresiju
  (`src/lib/db/compression.ts`) — bez nove tablice.
- Kartica nadzorne ploče: **Nadzorna ploča → Kompresija → Izuzeci**
  (`/dashboard/compression/exclusions`).
- Sintaksa uzorka: `*` je jedini zamjenski znak. Svaki drugi metaznak regularnog izraza u uzorku
  escapira se prije podudaranja, pa se `gpt-5.6` podudara samo s doslovnim nizom, a nikada s `gpt-5x6`
  (sigurno od ReDoS-a, ograničeno, bez ugniježđenih kvantifikatora). Uzorci se podudaraju bez obzira na veličinu slova
  i sa samostalnim ID-jem modela i s kompozitom `provider/model` — `gpt-5-6`, `openai/gpt-5-6`
  i `openai/*` svi funkcioniraju, a sam `*` izuzima svaki model.
- Podudaranje: `isCompressionExcluded()` / `normalizeCompressionExclusions()` u
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` provjerava izuzeti cilj
  odmah nakon razrješavanja postavki kompresije, **prije pokretanja bilo kojeg mehanizma**, i podudaranje tretira
  potpuno jednako kao da je kompresija globalno onemogućena — tijelo zahtjeva dokazivo je
  identično na razini bajtova. Preskakanje se bilježi putem `writeCompressionSkip(..., "excluded")` radi
  vidljivosti u analitici.
- Zadana vrijednost (prazan/nepostojeći popis): identično ponašanju prije #8034 — ništa nije izuzeto.

## Poznata ograničenja

- **LLMLingua-2 (SLM) zahtijeva da neobavezne ovisnosti budu smještene zajedno.** Radni proces pokreće se u
  produkcijskoj međuverziji samo kada su `@atjsh/llmlingua-2` i povezane ovisnosti smještene zajedno u
  `dist/node_modules` (pogledajte `scripts/build/colocateOptionals.mjs`, #4286). Bez njih
  mehanizam nastavlja rad bez obrade (vraća izvorni tekst). Razrješavanje radnog procesa više ne ovisi o
  `import.meta.url` (koji ne radi u samostalnom paketu) — kao osnovu koristi izvršni
  cwd / `argv[1]`.
- **Jezični paketi Caveman `de` / `fr` / `ja` djelomični su.** Isporučuju pravila `context` +
  `filler` + `structural`, ali ne i pakete `dedup` / `ultra`, pa intenzitet `ultra` nije
  snažniji od intenziteta `full` za te jezike (koriste samo vlastita pravila — nema
  prešutnog povratka na engleska pravila `dedup`/`ultra`, koja bi izobličila strani tekst).
  Paketi `en` / `es` / `id` / `pt-BR` potpuni su. Doprinosi datoteka `dedup.json` + `ultra.json`
  za djelomične pakete dobrodošli su.
- **Složena telemetrija navodi samo mehanizme koji su izvršili kompresiju.** Korak složenog kanala obrade čiji
  se mehanizam pokrenuo, ali je ostvario uštedu od 0 %, vraća `stats:null` i zato se ne prikazuje u
  `engineBreakdown` — nije ga moguće razlikovati od preskočenog koraka. Razlikovanje stanja
  „pokrenuto, 0 %” od „preskočeno” zahtijevalo bi promjenu modela raščlambe te je odgođeno.

## Provjera valjanosti

Ciljane provjere za ovo područje su:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```

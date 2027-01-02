# OmniRoute Auto-Combo Engine (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Za korisnike** : Tražite brz početak? Pogledajte [Auto-Combo korisnički priručnik](../getting-started/AUTO-COMBO-GUIDE.md) za jednostavna objašnjenja i primjere.

<!-- -->

> Samoupravljajući lanci modela s prilagodljivim bodovanjem + zero-config auto-routing

## Automatsko usmjeravanje bez konfiguracije (`auto/` prefiks)

Nije potrebno stvaranje kombinacije. Koristite `auto` ili `auto/` varijantu izravno u svom klijentu.

### Brzi primjeri

| Model ID            | Ponašanje                                                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | Modeli prihvatljivih pružatelja, LKGP strategija i uravnoteženi ponderi                                                                                                  |
| `auto/coding`       | Ponderi prve kvalitete za zadatke kodiranja                                                                                                                              |
| `auto/fast`         | Favorizira manju latenciju i zdrave pružatelje usluga                                                                                                                    |
| `auto/cheap`        | Ponderi uštede: ocjenjuje modele posljednjeg poznatog dobrog pružatelja usluga; cijena je najvažnija, ali to nije striktno prvo najjeftinije                             |
| `auto/subscription` | Samo kvota uključena u plan, potvrđena uživo; prazan bazen vraća HTTP 503, nikad naplaćenu zamjenu                                                                       |
| `auto/thrifty`      | pretplata → bez ključa → besplatno → jeftino → premium, jedna prečka u isto vrijeme; može naplatiti                                                                      |
| `auto/offline`      | Favorizira dostupnost kvota i zdravlje pružatelja usluga (`offline-friendly` paket); nije izvanmrežno zaključivanje — zahtjevi i dalje idu udaljenim pružateljima usluga |
| `auto/smart`        | Težine na prvom mjestu kvalitete sa stopom istraživanja od 10%.                                                                                                          |
| `auto/lkgp`         | Eksplicitni LKGP, s istim težinama kao zadani `auto`                                                                                                                     |
| `auto/chaos`        | Paralelna ploča s jednim modelom po pružatelju usluga, do pet prema zadanim postavkama, uz vraćanje jednog odgovora                                                      |

Varijante težine zadržavaju LKGP postojanost, tako da `fast` i `cheap` izražavaju preferencije umjesto da jamče najnižu latenciju ili cijenu na svaki zahtjev. Unutar posljednjeg poznatog dobrog pružatelja, samo rute koje imaju najveću cijenu daju bodove modelima; ostali koriste prvi u bazenu. `auto/chaos` upućuje više uzvodnih poziva. `auto/thrifty` može koristiti plaćeni kapacitet; vraćanje na kvotu plana ovisi o obnovljenoj podobnosti i hlađenju veze, a ne samo o vremenu resetiranja. Pogledajte [Usmjeravanje prvo pretplatom](./SUBSCRIPTION_LADDER.md).

Claude Code ima vlastiti redoslijed na običnom `auto`: Claude Sonnet dobiva do dva pokušaja, drugi na drugom računu ako postoji, a zatim se zahtjev nastavlja uobičajenim redoslijedom, počevši od drugog pružatelja usluga ako jedan odgovara zahtjevu. Sonnet model koji je premalen za zahtjev ili za koji se ne zna da čita svoje slike, ne ide prvi. Razgovor zadržava isti Sonnet model dok odgovara. Biranje a** Zadana automatska varijanta** osim "Last Known Good Provider" (Postavke → Routing) isključuje ovo, ali ta se zadana postavka odnosi na običan `auto` od svakog klijenta. Ostali klijenti i `auto/…` rute zadržavaju svoj red. Kada Vision Bridge premjesti zahtjev za sliku na model vizije, to je i dalje prvo.

### Kategorija × Sastav razine (`auto/<category>:<tier>`)

Odvojeni sufiksi u stilu OpenRoutera** kakva ruta** (kategorija) od** kako ga optimizirati** (razina), tako da ih možete slobodno sastavljati (#4235 faza B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **kategorije** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` zadržati modele koji mogu vidjeti; `reasoning` čuva reasoning/thinking modele. `coding` i `chat` ne dodaju filter mogućnosti. Kategorije koje nisu u chatu odabiru pondere kvalitete prije bilo kakvog nadjačavanja razine.
- **Razine** (odaberite težine bodovanja / filtar skupa): `fast` (brz brod) · `cheap` (alias `floor`, ušteda troškova) · `reliable` (zdravlje prekidača + stabilnost latencije) · `free` / `pro` (filtrirajte skup prema razini modela putem `classifyTier` — besplatne razine u odnosu na premium). `subscription` i `thrifty` primjenjuju [ljestvicu pretplate](./SUBSCRIPTION_LADDER.md) temeljenu na vezi.

| Primjer                | Odlučuje da                                                       |
| ---------------------- | ----------------------------------------------------------------- |
| `auto/coding:fast`     | prihvatljiv skup, težine niske latencije                          |
| `auto/coding:cheap`    | prihvatljiv skup, utezi za uštedu (alias `auto/coding:floor`)     |
| `auto/reasoning:pro`   | samo reasoning/thinking modeli, premium razina                    |
| `auto/vision`          | modeli sposobni za vid s utezima na prvom mjestu kvalitete        |
| `auto/multimodal:free` | modeli s mogućnošću multimodalnog korištenja, samo besplatni sloj |

Svaki važeći `auto/<category>[:<tier>]` rješava se na zahtjev; odabrani podskup se oglašava u `/v1/models` i nadzornoj ploči (`AUTO_SUFFIX_VARIANTS` u `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier filtriranje je** fail-closed prema zadanim postavkama** : ako nijedan prihvatljiv model ne odgovara, ruta se [odbija sa HTTP 503](#when-an-auto-route-is-refused-http-503). Filtar je `narrowPoolByCategoryTier` u `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` vraća naslijeđeni category/tier backback u puni skup kada filtar ne odgovara ničemu; ovo može odbaciti traženi nivo ili ograničenje mogućnosti. Filtri obitelji modela nikada ne koriste tu zamjenu, usmjeravanje samo uz pretplatu i dalje zahtijeva potvrđeni kapacitet uključen u plan, a ruta zatvorena postavkom operatera ili isključivanjem računa API ključa ostaje zatvorena.

### Obitelji modela i razine

`auto/<family>` čuva samo modele jedne obitelji, od bilo kojeg povezanog pružatelja usluga. Izuzetak je `auto/zai`, koji čuva modele z.ai providera. Obitelji su `MODEL_FAMILIES` u `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` i nadzorna ploča navode svaku obitelj koju povezani račun može poslužiti.

Neke obitelji su jedna linija šire obitelji:

| Šira obitelj  | čuva               | Jedan redak toga                                                 |
| ------------- | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`    | svaki GPT model    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini` | svaki Gemini model | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Obitelji Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` i `auto/claude-fable`) ne dijele modele.

Obitelj ima iste razine kao kategorija. Ruta zatim zadržava modele koji odgovaraju oba dijela:

| Primjer                     | Odlučuje da                                         |
| --------------------------- | --------------------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol modeli, samo na račune čiji plan ih pokriva |
| `auto/claude-opus:cheap`    | Claude Opus modeli, utezi za uštedu                 |
| `auto/gpt:free`             | GPT modeli, samo besplatni sloj                     |

Svaki važeći `auto/<family>:<tier>` rješava se na zahtjev, ali samo su gole obitelji navedene. Bez razine, obitelj koristi zadane težine. Kada nijedan povezani model ne odgovara, ruta se [odbija sa HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Inteligencija modela uživo:** Auto-routing fitness je informiran uživo** Arena ELO** ljestvice +** modeli.dev** podaci razine kada je zastavica `ARENA_ELO_SYNC_ENABLED` uključena (inače se vraća na statičku mapu fitnessa).

**Kako koristiti:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**Što se događa:**

1. OmniRoute otkriva `auto/` prefiks u `src/sse/handlers/chat.ts`
2. Pitanja za sve** aktivne veze pružatelja usluga** iz baze podataka
3. Primjenjuje filtre vjerodajnica, vidljivosti modela i prihvatljivosti
4. Gradi logičke provider/model kandidate od dostupnih modela, čuvajući popise dopuštenih računa koji ispunjavaju uvjete za slanje
5. Gradi a** virtualna kombinacija** u memoriji (nije pohranjeno u DB)
6. Rute pomoću strategije težine profila + LKGP odabrane varijante

Poznati modeli samo za pozivanje alata (ScaleDown Toolcall i Toolcall Fast na OpenRouter, ScaleDown Toolcall na Kilo Code) isključeni su iz automatski otkrivenih kandidata, uključujući zamjenu kataloga: ne mogu proizvesti konačni tekstualni odgovor. Izravni zahtjevi modela i eksplicitno konfigurirani kombinirani ciljevi ostaju dostupni.

**Ključna svojstva:**

- ✅** Uvijek uključeno:** Nema prebacivanja, nema stvaranja kombinacija, nije potrebna konfiguracija
- ✅** Dinamičan:** Automatski odražava trenutno povezane pružatelje
- ✅** Postojanost sesije:** LKGP osigurava da zadnji uspješni pružatelj ima prioritet
- ✅** Svjestan više računa:** Logični provider/model kandidati zadržavaju popise dopuštenih računa koji ispunjavaju uvjete
- ✅** Nije potrebna spremljena kombinacija:** Virtualna konfiguracija ostaje u memoriji; normalna metrika usmjeravanja i stanje vremena izvođenja mogu i dalje postojati

### Kada je `auto` ruta odbijena (HTTP 503)

Neke `auto` rute su** Zatvoreno** : kada ih nitko ne može poslužiti, OmniRoute odgovara HTTP 503 umjesto da popuni rutu iz ostatka aktivnog kataloga. Zahtjev ne stiže niti jednom pružatelju, a ni globalni rezervni model ne odgovara na njega. Prazna ruta je zatvorena kada:

- filtrira prema obitelji modela (`auto/glm`), prema sposobnosti (`auto/vision`) ili prema `free`/`pro` razini (`auto/coding:free`), ili je `auto/subscription`;
- postavka operatera odlučuje tko može služiti: `freeAccessPolicy: "strict"` uvijek radi, a `hidePaidModels`, popis vidljivosti modela i `excludeTosAvoid` rade kada preskoče model povezanog računa, čak i onaj koji je pauziran ili koji `auto` izostavlja;
- ključ API isključuje račun na tom kanalu (pogledajte sljedeći odjeljak).

Svaka druga prazna ruta i dalje se proširuje na aktivne veze.

Kada samo očitanje kvote koja nedostaje ostavi zatvorenu rutu praznom, zahtjev prvo traži kvotu, obnavljajući isteklu prijavu računa ako mora. Čeka do 2,5 sekunde, zatim ponovno provjerava rutu prije nego što bude odbijena.

Ruta zatvorena samo postavkom ili ključem, bez vlastitog filtra, također čeka da se zaključani model vrati, do 90 sekundi prema zadanim postavkama, ali samo za zaključavanja na koja [kombinacija čeka](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Zaključavanje koje je ostavio 429 od pružatelja bez ograničenja po modelu u OmniRoute (OpenAI ili Mistral, na primjer) nije jedno od njih. Za takvo zaključavanje i za pauzirani račun, odbijanje je trenutno i nosi preostalo vrijeme.

Poruka navodi razlog bez imenovanja računa. Razlog gleda samo na račune koje ključ može koristiti:

| Razlog                                                             | Što pomaže                                                                                                             |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Preostala kvota još nije poznata                                   | Pokušajte ponovno uskoro; ako se nastavi, ponovno se prijavite na račun                                                |
| Podudarni računi su pauzirani                                      | Pokušajte ponovno kada pauza završi                                                                                    |
| Podudarni računi nemaju preostalu kvotu                            | Pokušajte ponovno nakon resetiranja                                                                                    |
| Povezani računi pripadaju pružateljima s oznakom ToS "izbjegavati" | Uključite "Uključi pružatelje označene ToS: izbjegavaj automatski" na stranici Kombinacije ili izravno zatražite model |
| Trenutačne postavke usmjeravanja ili ključ ne ostavljaju nikoga    | Promijenite ih ili povežite drugi račun                                                                                |
| Nijedan povezani pružatelj ne odgovara                             | Spojite jednu ili upotrijebite drugu rutu                                                                              |

Kada je čekanje poznato, odgovor nosi `Retry-After`. `x-should-retry: false` govori klijentu da ne ponavlja zahtjev jer je čekanje nepoznato ili duže od 60 sekundi. Zahtjev za strujanje koji je čekao možda već ima otvorenu vezu: prima isti razlog kao i događaj pogreške, bez ovih zaglavlja.

Pseudonim modela `auto` rute dobiva isto odbijanje, isto čekanje na kvotu i iste isključene račune. Može se odmah odbiti ako bi sama ruta čekala zaključani model.

Korak pohranjene kombinacije se ne odbija: kada je njegova ruta prazna, sljedeći korak odgovara, a ako nijedan korak ne može, globalni rezervni model i dalje može. Običan `auto` korak prvo čeka kvotu; `auto/…` korak ne. Računi koje je ključ isključio iz rute ostaju izvan nje također kao korak i kao globalni rezervni model.

### Kontrola kandidata po ključu (#7819, razina 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = sufiks nakon `auto/` ili doslovno `auto` za osnovni kanal) je** samo za čitanje** krajnja točka koja navodi trenutni skup kandidata `auto/*` kanala ukrašen dostupnošću uživo, ponovno koristeći postojeća očitavanja otpornosti (nikad raw breaker `state`):

- osigurač prekidač — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- hlađenje veze — `rateLimitedUntil` / `testStatus` na riješenom `provider_connections` retku (status `unavailable` može trajati duže od pauze za oko minutu, dok rute već koriste račun)
- model zaključavanje — `isModelLocked(provider, connectionId, model)`

Svaki kandidat također nosi `excluded` zastavu ovog API ključa. Izuzeci se pohranjuju po ključu API-ja (`auto_candidate_overrides` tablica, migracija `128`) — OmniRoute je jedan stanar bez `users` tablice, tako da je `apiKeyId` najbliži stvarni identitet po pozivatelju — i nametnut je na prigušnoj točki skupa kandidata u `open-sse/services/autoCombo/virtualFactory.ts` putem čistog, jedinično testiranog `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`). Filter je** fail-open** : nepostavljeni apiKeyId/channel ili neuspjeh traženja DB ostavljaju skup nefiltriranim, tako da operator bez konfiguriranih nadjačavanja vidi bajt usmjeravanja identičan onome prije ove značajke. Nakon što ključ isključi račun na kanalu, prazan bazen ostaje prazan: zahtjev se [odbija](#when-an-auto-route-is-refused-http-503) umjesto da dođe do isključenog računa.

**Odgođeno za naknadni problem:** težine po kandidatu + eksplicitno sređivanje (Razina 3 — ulazi u postojeće putove weighted/priority strategije) i pričvršćivanje specifične `combo.ts` strategije po `auto/*` kanalu (Razina 4). Pogledajte #7819 plan za otvoreno pitanje trebaju li nadjačavanja ostati po ključu API-ja ili postati globalna s obzirom na model s jednim zakupcem.

**Iza kulisa:**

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

**Implementacijske datoteke:**

| File                                                      | Svrha                                                 |
| --------------------------------------------------------- | ----------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Parser prefiksa (`parseAutoPrefix`)                   |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Stvara virtualne `AutoComboConfig` objekte            |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testna kuka za ismijavanje registra pružatelja usluga |
| `src/sse/handlers/chat.ts`                                | Integracija: automatski prefiks kratkog spoja         |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` sustava                       |

## Postavke računa za spremljene automatske kombinacije

Inteligentni automatski uređivač nudi opciju** Postavke računa** odjeljak. Svaka veza može biti Preferirana, Normalna (zadano), Rezervirana ili Isključena. Višestruke veze mogu dijeliti razinu. Automatski odabire unutar prve prihvatljive razine, zadržavajući tamo svoje scoring/router ponašanje; neuspjeli pokušaji padaju na preostale konkretne račune, preferirani prije normalnog prije rezerve. Ova kombinacija nikada ne koristi izuzete veze.

Postavka je pohranjena kao `config.accountPreferences`, ključana vezom ID:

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

Izostavljena ili prazna karta zadržava postojeću rutu. Postavke ne omogućuju onemogućene veze, ne odobravaju pristup API-ključu, ne vraćaju kandidate blokirane kvotom niti zaobilaze provjere proračuna. Svaki je pokušaj ograničen na svoju konkretnu vezu, tako da rezervni račun ne može preskočiti razine iza kombiniranog usmjerivača. Postojeći afinitet sesije može zadržati kvalificirani račun; isključujući račun vezan za nativni red zaustavlja taj red umjesto tihe promjene računa.

Konfigurirane postavke koriste automatski put koji je svjestan računa: nevezani predmemorija konteksta, pametni cjevovod, kaos i prečaci u sjeni se ne šalju. Špekulativna zaštita je onemogućena za ove zahtjeve tako da se rezervni računi ne mogu natjecati s preferiranim. Druge kombinirane strategije ne tumače ovu postavku. Promjena kombinacije s Automatski zadržava spremljene postavke za kasnije vraćanje.

## Kombinirana imena koja odgovaraju stvarnom ID-u modela

Kombinacija čiji je `name` identičan ID-u golog modela (npr. kombinacija pod nazivom `gpt-5.5`) je** namjerni, podržani obrazac** , a ne greška: to je mehanizam za vraćanje dobavljača po ID-u modela dokumentiran u [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Budući da se rezolucija kombinacije provjerava prije razlučivanja golog ID-a modela (`getComboForModel()` u `src/sse/services/model.ts`), zahtjev za goli ID `gpt-5.5` usmjerava se kroz ciljeve kombinacije (npr. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) umjesto ravno do jednog pružatelja — ovo ponovno koristi prednost kombinacije prije ponovnog pisanja izgrađenu za [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) i regresijsko je testirano pomoću `tests/unit/responses-combo-resolution-3227.test.ts` i `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Stvaranje ili preimenovanje kombinacije u ime koje zasjenjuje pravi ID modela je** nikada odbijen** — bi to prekinulo ovaj dokumentirani tijek rada. Umjesto toga (#8530), `POST /api/combos` i `PUT /api/combos/[id]` pridružuju neblokirajuće polje `warning` odgovoru kada se (novo) ime sudari sa stvarnim ID-om modela:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Pri pokretanju, `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) također bilježi jednolinijski `[STARTUP]` upozorenje nabrajajući svaku postojeću kombinaciju koja zasjenjuje ID modela, tako da operateri koji ovo pogode slučajno (umjesto namjerno, po #6940) imaju signal. Pomoćnik u otkrivanju živi u `src/lib/combos/modelNameCollision.ts`.

## Pozivanje prilagođene kombinacije od klijenta

Postojane kombinacije (Postavke → kombinacije) koriste se samo kada klijent pošalje kombinaciju** točan naziv** u `model` polju — nema nejasnog ili djelomičnog podudaranja kombiniranog imena, niti je uključen `auto/` prefiks. Redoslijed razlučivanja (`getComboForModel()` u `src/sse/services/model.ts`):

1. točno podudaranje kombiniranog naziva (`model: "my-combo"`),
2. `combo/<name>` prefiks (`model: "combo/my-combo"`),
3. model → combo glob preslikavanja (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Dvije uobičajene zamke:

- **`auto` ne koristi vaše kombinacije.** `auto`/`auto/*` gradi vlastiti skup kandidata bez konfiguracije i samo konzultira postojane kombinacije ako je kombinacija doslovno nazvana `auto` (ne preporučuje se). Za usmjeravanje kroz kombinaciju, pošaljite točan naziv — a ne `auto`.
- **`openrouter/auto` je pravi plaćeni OpenRouter proizvod** ("Auto Best Available"), a ne OmniRoute alias. To je jedinstveni statički model unosa OpenRouter registra (`open-sse/config/providers/registry/openrouter/index.ts`) i naplaćuje se zasebno. Koristite Postavke → Usmjeravanje → Sakrij plaćene modele da biste ih isključili iz `auto` skupova.

Pogledajte [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) i [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) za izvornu zabunu u ovim dokumentima.

### Potvrđeno zamjensko preopterećenje za prioritetne kombinacije razgovora

Postavite `config.fallbackOnlyOnConfirmedOverload` na `true` na prioritetnoj kombinaciji s točno dva eksplicitna `kind: "model"` koraka. Postavka je prema zadanim postavkama isključena i ne mijenja ništa na drugim kombinacijama. Primjenjuje se pri izravnom pozivanju te kombinacije chata najviše razine, a ne na proširene ugniježđene reference kombinacije, druge rute krajnje točke ili zadane globalne kombinacije.

Drugi korak je prihvatljiv samo nakon odbijanja strukturiranog `provider_overloaded` od JSON kompatibilnog s OpenAI-om ili pogreške SSE prije izlaza. sam HTTP status, vjerodajnice koje nedostaju, pogreške u politici i proračunu te pogreške nakon sadržaja, obrazloženja ili poziva alata ne ispunjavaju uvjete. Kratka ograničena sonda tretira nepoznate formate kao nepodobne. Ova kombinacija nema globalnu zamjenu ili spekulativno slanje. Obje strane i dalje izvode normalnu autorizaciju, odabir veze i provjere pravila zahtjeva, tako da račun s ograničenom stopom prijenosa prelazi na sljedeći račun istog modela. Potvrđeno preopterećenje završava svoju dionicu odjednom, bez pokušaja drugih računa. Drugi model dobiva izvorne poruke, bez univerzalne bilješke o predaji ili sažetka.

### Odaberite kombinaciju iz upita

Kada je `PROMPT_TAG_ROUTING_ENABLED` uključen (isključen je prema zadanim postavkama), `[tag]` na početku korisničke poruke imenuje kombinaciju koja odgovara. Klijent zadržava jedan odabrani model, a osoba mijenja kombinacije dok upisuje:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Ovaj zahtjev ide u `audit-pro` combo, a pružatelj prima `review the patch`.

- Oznaka je kombinirano ime, sa ili bez `combo/`. Velika i mala slova računaju se samo ako dvije kombinacije imaju isto ime.
- Najnovija oznaka ostaje dok se ne upiše druga. Klijent mora poslati cijeli razgovor, kao što to rade klijenti agenta.
- Oznaka koja ne imenuje kombinaciju je običan tekst: `[see the docs]` ostaje u odzivniku. Kao i naziv neaktivne kombinacije, kombinacije bez modela chata ili one koju tipka API ne smije koristiti.
- Zahtjev mora tražiti kombinaciju ili `auto` rutu. Konkretni model uvijek pobjeđuje, čak i kada ga model → combo mapiranje šalje u combo.
- Prikvačeni ključ API, `X-Route-Model`, kuka prije zahtjeva, usmjeravanje zadatka ili pretraživanja weba i pravilo obrazloženja zadržavaju svoj izbor.
- Poruka koja je samo oznaka i dalje bira kombinaciju, ali zadržava svoj tekst jer neki pružatelji usluga odbijaju praznu poruku.

Svatko tko može napisati upit može odabrati bilo koju kombinaciju koju tipka API može koristiti. Ograničite kombinacije ključa kada drugi ljudi pišu upute.

<a id="how-it-works-persisted-auto-combos"></a>

## Kako to radi (trajne automatske kombinacije)

Auto-Combo Engine dinamički ocjenjuje provider/model kandidate koji koriste** 16 deklariranih faktora** (definirano u `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Zadani zbroj težina je `1.0`; prilagođene težine renormalizira `normalizeScoringWeights()`. Tri faktora prema zadanim postavkama imaju nultu težinu: `cacheAffinity`, `resetWindowAffinity` i `reliability`. Mod paketi daju `reliability` težinu `0.03`, ili `0.04` u `reliability-first`; `quality` nosi `0.03` prema zadanim postavkama i u `quality-first`, a `0.02` u drugim paketima. `cacheAffinity` također zabranjuje deduplikaciju prompt-cachea izvan ponderiranog rezultata.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Izvor: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regeneriraj putem `npm run docs:render-diagrams`). Naziv datoteke je povijesni; izvorni i prikazani dijagram prikazuju svih 16 faktora deklariranih u `DEFAULT_WEIGHTS`.

| Faktor                | Zadana težina | Opis                                                                                                                                                                                                                       |
| :-------------------- | :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429        | Preostala kvota/ograničenje brzine [0..1]                                                                                                                                                                                  |
| `health`              | 0.1605        | Ocjena zdravlja zbog prekidača (CLOSED= 1,0, HALF_OPEN= 0,5, OPEN= 0,0)                                                                                                                                                    |
| `costInv`             | 0.1429        | Inverzan** pomiješan** trošak (60% ulaz + 40% izlazna cijena tokena, normalizirano) — jeftinije = viši rezultat                                                                                                            |
| `latencyInv`          | 0.1143        | Inverzna p95 latencija normalizirana na skup — brži = viši rezultat                                                                                                                                                        |
| `taskFit`             | 0.0762        | Prilagođenost vrsti zadatka (kodiranje, pregled, planiranje, analiza, otklanjanje pogrešaka, dokumenti)                                                                                                                    |
| `stability`           | 0.0476        | Stabilnost temeljena na varijanci od standardne devijacije latencije — kandidat čije vrijeme odgovora varira ima niže rezultate                                                                                            |
| `tierPriority`        | 0.0476        | Prioritet razine računa — Ultra = 1.0, Pro = 0.67, standardni = 0.33, besplatni = 0.0                                                                                                                                      |
| `tierAffinity`        | 0.0476        | Srodnost između razine kandidata i razine preporučene u manifestu                                                                                                                                                          |
| `specificityMatch`    | 0.0476        | Podudaranje između specifičnosti zahtjeva (savjet manifesta) i razine modela                                                                                                                                               |
| `contextAffinity`     | 0.0476        | Srodnost između potrebe kontekstnog prozora zahtjeva i kontekstnog prozora modela                                                                                                                                          |
| `sessionAvailability` | 0.0476        | dostupnost OAuth sesije veze kandidata za ovu sesiju (`getOAuthSessionAvailability()`; ne-OAuth veze rezultat 1,0)                                                                                                         |
| `connectionDensity`   | 0.0476        | Raspodjela opterećenja na veze istog pružatelja usluga (protiv koncentracije)                                                                                                                                              |
| `cacheAffinity`       | 0.00          | Rendezvous-hash afinitet prema vezi koja najvjerojatnije već sadrži prompt-cache prefiks ovog zahtjeva (`open-sse/services/combo/promptCacheAffinity.ts`); onemogućeno prema zadanim postavkama (#8008)                    |
| `resetWindowAffinity` | 0.00          | Pristranost prema vezama čiji je prozor za resetiranje kvote povoljan (onemogućeno prema zadanim postavkama)                                                                                                               |
| `quality`             | 0.03          | Signal izlazne kvalitete vođen povratnim informacijama iz uređaja za praćenje kvalitete događaja usmjeravanja; kandidati bez zapažanja dobivaju neutralnih 0,5                                                             |
| `reliability`         | 0.00          | Promatrani udio uspjeha, `1 - failureRate`, iz 24 sata povijesti korištenja iza praga od deset uzoraka (inače metrika u stvarnom vremenu); kandidati bez zapažanja čitaju se kao 1.0. Onemogućeno prema zadanim postavkama |

Praćenje `quality` u memoriji (`open-sse/services/routing/quality.ts`) je prazno nakon hladnog ponovnog pokretanja, tako da svaki kandidat postiže neutralni `0.5` dok ne stignu prva promatranja.

> **Nečitljiva kvota (#15347).** Kada pružatelj ima dohvaćač kvote, ali ne vraća ništa čitljivo (neuspješno dohvaćanje, nedostajuće vjerodajnice, korištenje samo poruka ili neispravan snimak bez `windows` koji se može raščlaniti i bez konačnog `percentUsed`, uključujući `percentUsed: null`), kandidat postiže `0` na `quota` osi i njegov se konačni rezultat množi s `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0,5, `autoStrategy.ts`), istim uzorkom meke kazne kao kazna za status veze. Neuspjelo očitavanje upotrebe dokaz je o telemetriji, a ne o davatelju, tako da je rangirano striktno ispod bilo kojeg stvarnog očitanja, uključujući potvrđeno 100%-used, ali se nikada ne blokira ili izbacuje. Davatelj bez ograničenja javlja `unlimited: true` i ocjenjuje se kao puna kvota; pružatelj usluga bez registriranog dohvaćača kvota uopće nema izvor telemetrije i zadržava zadani `100`.

**Iznos:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` kako je deklarirano u `DEFAULT_WEIGHTS`; `normalizeScoringWeights()` prije bodovanja renormalizira utege koje konfigurira korisnik u distribuciju.

## Mod paketi

6 unaprijed definiranih profila težine u `open-sse/services/autoCombo/modePacks.ts`. Svaki paket izravno zamjenjuje zadane pondere kako bi se izbor usmjerio prema jednom cilju. Svaki paket već ima zbroj `1.0` (`0.9999` kako je ispisano na četiri decimale), tako da `normalizeScoringWeights()` nema ništa smisleno ispraviti kada je paket aktivan — vrijednosti u nastavku su, zaokružujući, one koje primjenjuje zapisničar.

| Faktor                | brodski brzi | ušteda troškova | kvaliteta na prvom mjestu | izvan mreže | pouzdanost-prvo | kaos-način |
| :-------------------- | :----------- | :-------------- | :------------------------ | :---------- | :-------------- | :--------- |
| `quota`               | 0.1133       | 0.1133          | 0.0752                    | **0.3324**  | 0.1133          | 0.0376     |
| `health`              | 0.2667       | 0.1810          | 0.1714                    | 0.2667      | **0.3524**      | **0.4000** |
| `costInv`             | 0.0276       | **0.3324**      | 0.0276                    | 0.0752      | 0.0181          | 0.0140     |
| `latencyInv`          | **0.3048**   | 0.0476          | 0.0476                    | 0.0476      | 0.0476          | 0.0186     |
| `taskFit`             | 0.0952       | 0.0952          | **0.3524**                | 0.0000      | 0.0952          | 0.1905     |
| `stability`           | 0.0000       | 0.0476          | 0.1429                    | 0.0952      | 0.1905          | 0.1714     |
| `tierPriority`        | 0.0376       | 0.0376          | 0.0276                    | 0.0376      | 0.0276          | 0.0040     |
| `tierAffinity`        | 0.0000       | 0.0000          | 0.0000                    | 0.0000      | 0.0000          | 0.0000     |
| `specificityMatch`    | 0.0000       | 0.0000          | 0.0000                    | 0.0000      | 0.0000          | 0.0000     |
| `contextAffinity`     | 0.0095       | 0.0000          | 0.0000                    | 0.0000      | 0.0000          | 0.0186     |
| `sessionAvailability` | 0.0476       | 0.0476          | 0.0476                    | 0.0476      | 0.0476          | 0.0476     |
| `resetWindowAffinity` | 0.0000       | 0.0000          | 0.0000                    | 0.0000      | 0.0000          | 0.0000     |
| `connectionDensity`   | 0.0476       | 0.0476          | 0.0476                    | 0.0476      | 0.0476          | 0.0476     |
| `quality`             | 0.02         | 0.02            | **0.03**                  | 0.02        | 0.02            | 0.02       |
| `reliability`         | 0.03         | 0.03            | 0.03                      | 0.03        | **0.04**        | 0.03       |

Bilješke:

- **Paketi nose `quality` i `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) i zamijeni mapu težine na veliko (`weights = pack`, ne spajanje). `DEFAULT_WEIGHTS` nosi `quality 0.03 / reliability 0`; odabir `balanced`/`default` zadržava te zadane postavke, odabir paketa koristi gornje vrijednosti paketa. Na hladnom skupu (još nema opažanja, dakle `quality 0.5` i `reliability 1`) ova dva faktora dodaju `+0.04` pod generičkim paketom (`0.03 + 0.01`), `+0.045` pod `quality-first` i `+0.05` pod `reliability-first`.
- `tierAffinity`, `specificityMatch` i `resetWindowAffinity` su eksplicitno `0` u svakom paketu.
- Naglasak svakog paketa na prvi pogled:
  - **brodski brzi** → latencyInv 0,3048 + zdravlje 0,2667 (niska latencija, zdrave veze)
  - **ušteda troškova** → costInv 0,3324 (dobitak najjeftinijih žetona)
  - **kvaliteta na prvom mjestu** → taskFit 0,3524 + stabilnost 0,1429 + kvaliteta 0,03, najviša od svih paketa (najbolji model za zadatak, dosljedan)
  - **izvan mreže** → kvota 0,3324 + zdravlje 0,2667 (maksimalni prostor za glavu bez obzira na speed/cost)
  - **pouzdanost-prvo** → zdravlje 0,3524 + stabilnost 0,1905 + pouzdanost 0,04, najviše od svih paketa (najmanje iznenađenja)
  - **kaos-način** → zdravlje 0,4000 + taskFit 0,1905 (paket težine `auto/chaos` dodjeljuje svojim članovima panela; paralelni fan-out ne očitava te težine i ovo nije profil ubrizgavanja greške, pogledajte [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Kontrole po zahtjevu (zaglavlja) — #6023 / #6024 / #6025 / #3470

Kombinacijom `auto` može se upravljati** po zahtjevu** putem tri zaglavlja, bez mijenjanja pohranjene konfiguracije kombinacije. Ovo se odnosi samo na `auto` strategiju i samo za zahtjev koji ih nosi; spremljeni `modePack`/`budgetCap`/`budgetFallback` kombinacije koriste se kada nema zaglavlja.

| Zaglavlje                     | prihvaća                                                                                                                                                                                                  | Učinak                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | unaprijed postavljeni alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) ili sirovi naziv paketa (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Nadjačava težine bodovanja za ovaj zahtjev. `balanced`/`default` nameće zadane težine (bez paketa). Nepoznate vrijednosti se zanemaruju (konfiguracija je sačuvana).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `X-OmniRoute-Budget`          | pozitivan broj (maks. USD po zahtjevu)                                                                                                                                                                    | Čvrsta gornja granica troškova: kandidati čiji procijenjeni trošak premašuje taj iznos filtriraju se prije odabira. Što se događa kada** svaki** kandidat premašuje to kontrolira `X-OmniRoute-Budget-Fallback` u nastavku.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (zadano, aliasi: `cheapest-viable`, `soft`) ili `strict` (aliasi: `block`, `hard`)                                                                                                             | `cheapest`: vraća se na globalno najjeftinijeg kandidata iako još uvijek premašuje ograničenje (naslijeđeno ponašanje). `strict`: odbija odabrati — zahtjev brzo ne uspijeva sa `HTTP 402` umjesto tihog prekomjernog trošenja. Nepoznate vrijednosti se zanemaruju.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `X-OmniRoute-Effort`          | `auto` (ostale vrijednosti pridržane)                                                                                                                                                                     | Na ciljevima OpenAI Chat Completions, pristupnik razrješava `auto` u `low`, `medium` ili `high` iz zadnje korisničke poruke, duljine konteksta i rezultata alata prije trenutnog poteza. Zanemaruje događaje nakon zadnje korisničke poruke kako bi napor bio stabilan u petlji alata. Eksplicitne klijentske kontrole imaju prednost. Objekt `reasoning` koji sadrži samo booleov `exclude` kontrolira vidljivost, tako da svaki kombinirani cilj još uvijek može primijeniti svoj napor. Gateway čuva `exclude` i dodaje `reasoning.effort` na ciljeve koji prihvaćaju taj objekt. Zaglavlje nema učinka na Claude ili Gemini ciljeve (pogledajte `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Na primjer, sa `reasoning: {"exclude": true}`, `-medium` primarni i `-xhigh` rezervni zahtijevaju skriveno razmišljanje, ali koriste različite razine napora. Slanje `reasoning: {"exclude": true, "effort": "low"}` zadržava `low` u oba pokušaja. Sama zastavica vidljivosti nikada ne uključuje zahtjev u adaptivni napor. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Rezolucija je čista funkcija (`open-sse/services/autoCombo/requestControls.ts`); razriješene vrijednosti unose postojeće `config.modePack` / `config.budgetCap` / `config.budgetFallback` ulaze motora. Pohranjeni `config.budgetFallback` kombinacije ("strogi" | "najjeftiniji") postavlja trajnu politiku; zaglavlje ga nadjačava za jedan zahtjev.

Za blagi proračun, koristi se isti skup prihvatljivih modela za početni izbor i ponovne pokušaje, bez obzira na strategiju usmjerivača. Ako barem jedan model odgovara, neuspjeli pokušaj ne spada u modele čiji procijenjeni trošak prelazi gornju granicu. Ako niti jedan od početnih kandidata ne odgovara, samo model(i) s najnižom procjenom ostaju u početnom redoslijedu ponovnog pokušaja. Inače prihvatljivi oporavak iste obitelji i dalje može koristiti brata ili sestru koji nije naveden u kombinaciji, ali samo s poznatom procjenom unutar gornje granice (ili ne višom od najniže procjene kada se primjenjuje meka zamjena). Sa strogim proračunom, oporavak također mora imati poznatu procjenu unutar gornje granice.

## Sve strategije usmjeravanja

OmniRoute kombinirani motor podržava** 22 strategije usmjeravanja** (deklarisano u `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Auto Combo motor sam je izložen pod `auto` strategijom; ostali su dostupni za trajne kombinacije.

| Strategija          | Opis                                                                                                                                                                                                                                                                                                                                                                                          |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Uređeni popis prvog cilja s eksplicitnim prioritetom                                                                                                                                                                                                                                                                                                                                          |
| `weighted`          | Proporcionalno nasumično izvlačenje po zahtjevu prema ciljnoj težini; ostali ciljevi postaju rezervni (vidi dolje)                                                                                                                                                                                                                                                                            |
| `round-robin`       | Kruži kroz ciljeve redom, u ljepljivim serijama (3 uspjeha po meti prema zadanim postavkama; vidi dolje)                                                                                                                                                                                                                                                                                      |
| `context-relay`     | Redoslijed prioriteta plus sažetak primopredaje kada se razgovor premjesti na drugi račun                                                                                                                                                                                                                                                                                                     |
| `fill-first`        | Ispunite kvotu svakog cilja prije prelaska na sljedeći                                                                                                                                                                                                                                                                                                                                        |
| `p2c`               | Isprobajte dvije mete i preferirajte zdraviju i bržu                                                                                                                                                                                                                                                                                                                                          |
| `random`            | Svježi Fisher-Yates shuffle po zahtjevu; uzastopni zahtjevi mogu započeti na istom cilju                                                                                                                                                                                                                                                                                                      |
| `least-used`        | Odaberite cilj s najmanje zabilježenih zahtjeva u ovoj kombinaciji (po modelu + računa)                                                                                                                                                                                                                                                                                                       |
| `cost-optimized`    | Prvo pokušajte s najnižom kataloškom cijenom input tokena; nepoznate cijene idu na kraju (nije konačna cijena zahtjeva)                                                                                                                                                                                                                                                                       |
| `reset-aware` ⭐    | Ocijenite preostalu sesiju i tjednu kvotu plus poništite hitnost; near-ties rotirati                                                                                                                                                                                                                                                                                                          |
| `reset-window`      | Dajte prednost ciljevima čiji se prozor kvote što prije resetira                                                                                                                                                                                                                                                                                                                              |
| `expiry-first`      | Potrošite račun čija bi kvota inače istekla neiskorišten prvi — najveći ostatak s najbližim rokom za ponovno postavljanje ide prvi                                                                                                                                                                                                                                                            |
| `headroom`          | Odaberite cilj s najviše preostale kvote                                                                                                                                                                                                                                                                                                                                                      |
| `quota-weighted`    | Distribuirati zahtjeve prema raspoloživosti kvota i opterećenju tijekom leta; sačuvaj afinitet sesije                                                                                                                                                                                                                                                                                         |
| `strict-random`     | Promiješani špil po kombinaciji: svaka se meta koristi jednom prije ponovnog miješanja; zadnji u jednom ciklusu nikada ne počinje sljedeći                                                                                                                                                                                                                                                    |
| `auto`              | Koristite Auto Combo bodovanje (16-faktor) —** preporučeno**                                                                                                                                                                                                                                                                                                                                  |
| `lkgp`              | Last-Known-Good Path (pričvršćuje se na posljednjeg uspješnog pružatelja usluga, zatim se vraća na pravila)                                                                                                                                                                                                                                                                                   |
| `context-optimized` | Prvo pokušajte s najvećim poznatim kontekstnim prozorom (riješena ograničenja mogućnosti modela)                                                                                                                                                                                                                                                                                              |
| `cache-optimized`   | Dajte prednost prihvatljivoj vezi koja će vjerojatno držati prefiks upita u predmemorij (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                             |
| `fusion` 🧬         | Paralelno se proširite na panel modela, a zatim sintetizirajte jedan odgovor putem suca (pogledajte dolje)                                                                                                                                                                                                                                                                                    |
| `pipeline`          | Pokretanje ciljeva uzastopno, spajajući izlaz svakog koraka u ulaz sljedećeg koraka; vraća se samo konačni odgovor (#6396)                                                                                                                                                                                                                                                                    |
| `jev`               | Lista preferencija rangiranih prema korisnicima; Jev priznaje koji se unosi pokreću za ovaj zahtjev. Prvo pobjednik, ostali drže svoj red. Plaća se: zove se samo kada je `COMBO_JEV_STRATEGY_ENABLED` uključen (zadano isključen); svaki poziv šalje ograničeni izvadak, ili upit za pretraživanje ili stranicu URL, na api.typesafe.ai. Vraća se vašoj narudžbi kada nije dostupan (#15276) |

⭐ = Novo u v3.8.0 · 🧬 = Novo u v3.8.36

Strategija `jev` čini plaćene TypeSafe pozive samo kada je `COMBO_JEV_STRATEGY_ENABLED` omogućen. Sam pohranjen TypeSafe ključ to ne omogućuje. S isključenom zastavicom, kombinacija zadržava nalog operatera bez upućivanja tog poziva (`open-sse/services/combo/jevAsk.ts`). Kada OmniRoute ne pronađe korisnički tekst za slanje, kombinacija također zadržava taj redoslijed bez poziva. Čita samo `messages`, `input` i `prompt`, tako da ovo pokriva ponovno rangiranje, zahtjev za ugradnjom čiji je `input` popis, sliku u razgovoru bez teksta i pretraživanje ili dohvaćanje stranice u kombinaciji koja je odabrala `jev` samo za chat.

Kombinacija također može odabrati `jev` za svoju `search` ili `web-fetch` rutu. Ta ruta šalje upit za pretraživanje ili stranicu URL na api.typesafe.ai, nikada rezultate ili tekst stranice. URL ide bez svoje korisničke informacije, svog fragmenta i parametara upita koji nisu na listi dopuštenih u `open-sse/services/combo/jevWebCapabilities.ts`; njegov se put šalje takav kakav jest. Pružatelj kojeg Jev odabere pokreće se prvi, a svaka druga meta ostaje u vašem redoslijedu kao zamjena.

### Kompatibilnost prioriteta i zahtjeva

`priority` počinje redoslijedom spremljenim u kombinaciji. To je osnovna linija, a ne obećanje da će se prvi konfigurirani cilj pokušati izvršiti za svaki zahtjev.

Na primjer, kratki zahtjev može zadržati spremljenu narudžbu, dok dugi zahtjev može prvo isprobati model nižeg ranga. Ako se procijeni da zahtjev premašuje poznato ograničenje konteksta cilja i ostaje više kandidata, filtar kompatibilnosti može promovirati ciljeve koji izgledaju kao da odgovaraju. Procjena može uključivati i ulazni i traženi izlazni proračun. Promovirani ciljevi zadržavaju svoj spremljeni redoslijed, a ciljevi s premalim ili nepoznatim kontekstnim prozorom slijede ih, također spremljenim redoslijedom. Premali ili nepoznati kontekstni prozor nije, sam po sebi, teško isključenje. Jedan slučaj još uvijek mijenja redoslijed ciljeva za prilagođavanje: kada je procjena iznad ručnog nadjačavanja konteksta, ali ne više od pet puta, prvi idu ciljevi za prilagođavanje s pohranjenim nadjačavanjem, zatim cilj za ručno nadjačavanje, a zatim ciljevi za prilagođavanje čije ograničenje dolazi samo iz kataloga. Pohranjeno nadjačavanje može doći iz automatskog otkrivanja modela kao i uređivanja operatera.

Kombinirana opcija `demoteZeroOutputHeadroom`, isključena prema zadanim postavkama, dopušta da zahtijevani izlaz također promijeni redoslijed. Kada je uključen, kada zahtjev traži obrazloženje, a poznata izlazna granica cilja za obrazloženje jednaka je `max_tokens`, kasniji ciljevi s poznatom većom gornjom granicom pokušavaju se prije njega, jer obrazloženje može iskoristiti cijeli proračun prije nego započne odgovor. Uključite ga u naprednim postavkama kombinacije ("Prvo isprobajte modele s više izlaznog prostora") ili je postavite u `config` kombinacije. Zadane postavke globalne kombinacije i davatelj nadjačavanja odbijaju.

Opcija samo mijenja redoslijed. Nikada ne podiže `max_tokens` klijenta, tako da sam šalje istu vrijednost cilju s većom gornjom granicom (`open-sse/services/reasoningTokenBuffer.ts`). Veći strop se koristi u dva slučaja:

- Zahtjev u formatu OpenAI ide do cilja u formatu Claude s budžetom za numeričko razmišljanje. Prevoditelj dodaje taj proračun u `max_tokens`, do ciljne granice (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` je postavljen iznad tražene vrijednosti. OmniRoute zatim podiže `max_tokens` na taj pod, do stropa mete.

Pet stvari ograničava promjenu:

- Cilj koji je postavljen za napredovanje samo nakon iscrpljenosti kvote zadržava svoje mjesto i nijedan kasniji cilj ne pomiče se ispred njega.
- U `weighted` kombinaciji, meta čiji korak ima težinu `0` nikada ne ide naprijed. Ostaje zamjena.
- Cilj s nepoznatim kontekstnim prozorom nikada ne prolazi onaj za koji se zna da odgovara.
- Nijedan cilj se ne pomiče iz jedne grupe konteksta u drugu. Kada se procijeni da zahtjev premašuje poznato ograničenje konteksta cilja, odgovarajući ciljevi s nadjačavanjem pohranjenog konteksta čine grupu koja ostaje ispred onih samo za katalog, čak i bez preostalog izlaznog prostora. `priority` i `auto` dijele grupe samo kada je procjena iznad ručnog nadjačavanja konteksta, ali ne više od pet puta (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` čuva spremljeni poredak.

Opcija nema učinka u `round-robin`, `jev`, `fusion` i `pipeline` kombinacijama. Također ne mijenja redoslijed unosa kombinacije koja pokreće ugniježđenu kombinaciju sa `nestedComboMode: "execute"`; ugniježđena kombinacija slijedi vlastitu postavku. U strategijama kao što su `cost-optimized`, `least-used` i `random`, afinitet prompt-cache pokreće se kasnije i može ponovno promijeniti redoslijed ciljeva. U `context-relay` to se događa samo kada klijent pošalje `prompt_cache_key`, na najvišoj razini ili u `metadata` (`open-sse/services/combo/targetResolution.ts`).

Zasebno, ako je `evalRouting` omogućen, nedavni rezultati evaluacije koji ispunjavaju uvjete mogu promijeniti redoslijed ciljeva prije pokretanja filtra kompatibilnosti.

Kada istražujete promjenu redoslijeda, usporedite ciljane ciljeve za stvarni zahtjev sa spremljenim popisom. Provjerite usmjeravanje vođeno eval-om, kao i kontekstne prozore i nadjačavanja ciljeva. Zapisnik `Trying model N/M` daje poziciju u redoslijedu pokušaja zahtjeva, a ne konfigurirani utor. Alat MCP `omniroute_simulate_route` prijavljuje zamjensko stablo s konfiguriranog popisa. Prihvaća procjenu tokena za izračun troškova, a ne tijelo zahtjeva i ne pokreće filtar kompatibilnosti zahtjeva uživo. Kratka sonda ili simulacija stoga mogu pokazati drugačiji redoslijed od dugog zahtjeva.

### `weighted` semantika

`weighted` je a** proporcionalno nasumično izvlačenje po zahtjevu** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), a ne ekvilajzer:

- Svaki zahtjev izvlači** jedan** korak s vjerojatnošću `weight / totalWeight`; preostali koraci su poredani prema silaznoj težini kao rezervni lanac za taj zahtjev.
- Korak čija je težina `0` (ili nedostaje) jest** nikad nacrtana** dok bilo koji drugi korak ima težinu > 0 — može poslužiti samo kao rezerva nakon što nacrtani korak ne uspije. Tek kada** sve** ponderi su 0 postaje li odabir ujednačen.
- Koraci čiji su svi ciljevi nedostupni prekidač — dobavljača `OPEN`, hlađenje veze, zaključavanje modela — uklanjaju se iz izvlačenja prije nego što se to dogodi (`open-sse/services/combo/targetResolution.ts`), tako da jedan zdravi korak može privremeno pobijediti na svakom zahtjevu.
- `stickyWeightedLimit` (kombinirana konfiguracija, zadana `1` = isključena) pričvršćuje nacrtani korak za toliko uzastopnih uspjeha prije ponovnog crtanja.

Za strogu rotaciju koristite `round-robin`; jednake težine na `weighted` daju statističku — ne strogu — ravnotežu.

### Način agentskog cjevovoda

Kombinacija `pipeline` s najmanje dva modela može se odlučiti za planner/executor usmjeravanje sa `config.agenticOrchestration.enabled`. Prva meta posjeduje planiranje i konačne odgovore; drugi cilj emitira izvorne klijentske pozive alata. OmniRoute detektira nastavak rezultata alata iz protokola zahtjeva, pita planera je li potrebna još jedna runda alata i dinamički čini ili izvršitelja ili planera posljednjim korakom okrenutim klijentu.

Izborni `config.agenticOrchestration.contextCompaction` primjenjuje zasebni proračun korisnog opterećenja prije svakog slanja planera ili izvršitelja. Omogućite ga eksplicitno:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Ovo su serijalizirani proračuni JSON znakova koje je odabrao operater, a ne kontekstni prozori tokena ili zajamčena uzvodna ograničenja. Točan model IDs nadjačava zadani. Iznad praga, sažimanje uklanja identične definicije alata, skraćuje predimenzionirane dokaze alata sa sažetkom i uklanja stare kompletne grupe povijesti prema ciljanom omjeru. Zadržava system/developer upute, najnoviji korisnički zahtjev, posljednju rundu alata uključujući paralelni calls/results i Gemini vodeće upute za usmjeravanje. Upute najviše razine i postavke alata su sačuvane. Oznaka za izostavljanje bilježi uklonjenu povijest; ovo je determinističko skraćivanje, a ne semantički sažetak. Ako prikvačeni kontekst i dalje premašuje proračun, zahtjev vraća 413 prije kontaktiranja modela. S onemogućenim sažimanjem ili ispod praga, zahtjev prolazi nepromijenjen.

Kod nastavka rezultata alata, OmniRoute također zaustavlja izvršenje kada dvije uzastopne završene runde ponavljaju iste pozive alata s nepromijenjenim rezultatima ili kada svaki eksplicitno označeni rezultat u dvije uzastopne runde nije uspio. Promijenjeni rezultati dopuštaju ponavljanje poziva (na primjer, prozivanje). Čuvar se resetira na novi zahtjev korisnika, grupira paralelne pozive u jedan krug i podržava Anthropic, dovršetke razgovora, odgovore i Gemini povijesti. Planer prima razlog i posjeduje konačni odgovor čak i ako zahtijeva još jedan krug alata.

Dodatni modeli nakon drugog cilja su naručene sigurnosne kopije izvršitelja. Neuspjeli HTTP odgovor ili iznimka prijenosa napreduje do sljedećeg izvršitelja, noseći istu odluku planera i izvorne alate, ali taj izvršitelj vlastiti korak koraka i razriješenu vezu. Prvi uspješni odgovor vraća se nepromijenjen, uključujući SSE streaming; kvarovi nakon uspješnog pokretanja toka ne mogu se ponovno pokušati ovdje. Ako svi izvršitelji ne uspiju, vraća se zadnji neuspjeh. Klijent prekida otpremu.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Izvršitelj može poslati više neovisnih poziva u jednom odgovoru. Zavisni pozivi se obrađuju u kasnijim obradama rezultata alata klijenta, pri čemu planer pregledava svaki rezultat. `maxToolRounds` je zadana vrijednost `8` i prihvaća `1`–`32`; kada se postigne, planer mora dati najbolji dostupni konačni odgovor. Interne odluke planera spremaju se u međuspremnik, dok odabrani odgovor okrenut klijentu čuva izvornu preferenciju strujanja.

### `round-robin` sticky batch i proširenje računa

Round-robin je grupiran, a ne jedan zahtjev po koraku:

- `stickyRoundRobinLimit` (kombinirana konfiguracija, zatim `comboStickyRoundRobinLimit`, zatim `settings.stickyRoundRobinLimit`, zadano** 3** ) zadržava istu metu toliko uzastopnih uspjeha prije rotiranja. Postavite nadjačavanje kombinacije na `1` za rotaciju s jednim zahtjevom. Kombinirani uređivač prikazuje efektivnu vrijednost i sloj iz kojeg je došla.
- `connectionAwareExpansion` (kombinirana konfiguracija, zatim postavke, zadano** lažno** ) proširuje svaki korak na razini pružatelja u ciljeve po računu prije rotacije. Strategije skupine B (prioritetne, ponderirane, kružne, nasumične, p2c, najmanje korištene, troškovno optimizirane, lkgp, prvo popuni, striktno nasumične, kontekstno optimizirane, predmemorije optimizirane, kontekstno relejne, fusion, cjevovod, jev) zadržavaju prikaz na razini pružatelja dok ovo nije uključeno. Kombo uređivač izlaže nasljeđivanje / uključivanje / isključivanje; nasljeđivanje koristi globalnu zadanu vrijednost (isključeno).
- Prompt-cache locality routing (`promptCacheAffinityEnabled`, zadano** pravi** ) mijenja redoslijed prikvačenih veza tako da odgovarajući ključevi predmemorije ostaju na jednom računu. Ima prednost nad kružnom i ponderiranom rotacijom preko prikvačenih koraka po računu. Isključite ga pod zadanim postavkama → Combo ako vam je potrebna stroga rotacija. Ne postoji nadjačavanje po kombinacijama.

Za rotaciju više računa na jednom modelu, radije** jedan korak dinamičkog računa** (prazan `connectionId`, cijeli bazen) s ljepljivim ograničenjem `1`, a ne tri prikvačena `connectionId` s. Prikvačeni koraci i afinitet skupljaju se na isti račun čak i dok RR brojač napreduje.

### Zadržavanje obrazloženja (uključivanje)

Prema zadanim postavkama kombinacija obvezuje cilj strujanja u trenutku kada njegov prvi događaj nosi obrazloženje. Meta koja razmišlja neko vrijeme, a zatim je presječena, već je predala stream, tako da kombinacija ne može čisto propasti. Zadržavanje zatvara tu prazninu za kombinacije koje to traže:

- Potrebna mu je zastavica značajke `COMBO_REASONING_HOLDBACK_ENABLED` (zadano** isključeno** ) i `retainReasoningBeforeAnswer: true` u kombinacijama** vlastiti** konfiguracija Postavke → Combo zadane postavke nikad ne odobravaju.
- Opseg: zahtjev za dovršetke chata za strujanje s jednim izborom s poviješću običnog teksta (bez alata, rezultata alata ili medija), bez vezane sesije ili prikvačenog modela i sekvencijalnog slanja (bez zaštite, bez zaštićenog cilja prioriteta). Bilo što drugo zadržava današnje ponašanje. Pokreće se unutar vrata prvog izlaza po cilju, tako da također treba vremensko ograničenje po cilju iznad `0`: s onemogućenim vremenskim ograničenjem zadržavanje se ne primjenjuje (strujanje obrazloženja kao i obično) i pokretač bilježi upozorenje koje imenuje cilj.
- Dok meta šalje samo obrazloženje, događaje uloga ili komentare, stream se zadržava. Prvi token odgovora, poziv alata, odbijanje, razlog završetka ili neprepoznati okvir predaje ga i svaki zadržani bajt dolazi do klijenta jednom, redom. Najviše** 64 KiB** zadržava se, a ciljni preostali proračun prvog izlaza i dalje se primjenjuje.
- Ako je meta presječena, istekne vrijeme ili premaši ograničenje tijekom razmišljanja, kombinacija se pomiče na sljedeću metu. Isto se događa kada se red zatvori na ograničenju izlaza (`finish_reason` `length` ili neobrađeni `max_tokens`) samo nakon obrazloženja: ništa od tog cilja ne dolazi do klijenta, a kada nijedan kasniji cilj ne odgovori, kombinacija vraća svoju agregiranu `502` pogrešku. Samo rez ili vremensko ograničenje ostavlja skicu; prekoračenje i ograničenje izlaza nikad naprijed. Skica se prosljeđuje samo cilju čiji je pružatelj naveden u kombinaciji `reasoningCheckpointProviders`, citiran kao nepouzdani JSON podatak u vodećoj poruci sustava s redigiranim nizovima u obliku vjerodajnica. Cilj koji nije na popisu ili zahtjev koji bi mogao pozvati alate dobiva izvorno tijelo. Potpisano, šifrirano ili skriveno obrazloženje nikada nije dio nacrta.
- Nacrt živi u memoriji samo za zahtjev. Nikada se ne bilježi, a otpremom koja ga prosljeđuje postupa se kao zahtjevom bez zapisivanja: bez zapisnika poziva, hvatanja cjevovoda ili zadržanog zahtjeva zadržava se tijelo koje ga prenosi (brojači upotrebe i ishodi još uvijek se bilježe).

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

### Nastavak izrezanog streama (uključenje)

Zadržavanje iznad rješava rez tijekom rasuđivanja. Sjecanje nakon što je dio odgovora stigao klijentu je drugačiji slučaj: kombinacija ga može nastaviti na sljedećoj meti.

- Potrebna mu je zastavica značajke `COMBO_STREAM_CHECKPOINT_ENABLED` (zadano** isključeno** ), `resumeStreamFromCheckpoint: true` u kombinacijama** vlastiti** config i `reasoningCheckpointProviders` koji nije prazan; samo kasniji cilj navedenog pružatelja može preuzeti. Ne treba `retainReasoningBeforeAnswer`.
- Opseg je isti kao i zadržavanje (streaming, dovršeci razgovora s jednim izborom, povijest običnog teksta, bez vezane sesije ili prikvačenog modela, sekvencijalno slanje).
- Jedna zamjena po rezu, koju dopuštaju normalna vrata, koristeći jedan utor `maxGlobalAttempts`. Mora odražavati točno sidro iz isporučenog teksta; klijent tada dobiva samo ono što slijedi. Bez odgovarajućeg sidra ili bilo kakvog kvara, klijent zadržava svoj prefiks i dobiva izvorni kvar.

Pojedinosti, ograničenja i prednost u odnosu na nastavak istog cilja: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

`fusion` je jedina strategija koja **ne** odabire jedan ciljni model. Ona šalje prompt
**svim panel modelima paralelno**, a zatim konfigurabilan **model suca** sintetizira
jedan konačni odgovor iz svih odgovora panela. Preneseno iz upstream repozitorija `decolua/9router`
(OpenRouterov Fusion dizajn); implementacija u `open-sse/services/fusion.ts`.

Kako radi:

0. **Zaobilaženje za zahtjeve s alatima** — zahtjev koji sadrži neprazan niz `tools` s
   `tool_choice` koji nije eksplicitno `"none"` potpuno preskače panel: usmjerava se izravno na
   jedan model (konfigurirani sudac, ili `panel[0]`) s `tools`/`tool_choice`
   proslijeđenima bez izmjena. Članovi panela nemaju pristup alatima, a sudčeva
   direktiva sinteze ne potiče emisiju poziva alata, pa agentski/klijenti koji koriste alate
   dobivaju pravu odluku o pozivu alata umjesto sintetiziranog teksta (#6771).
1. **Fan-out** (samo za zahtjeve bez alata) — prompt se šalje svim panel
   modelima odjednom, prisilno nestreaming s uklonjenim alatima (sucu trebaju potpuni
   tekstovi za sintezu).
2. **Prikupljanje s kvorumskom grejs-periodom** — čim pristigne `minPanel` odgovora, pokreće se kratki tajmer
   grejs-perioda za zaostale modele, a zatim fusion nastavlja s onim što je prikupljeno.
   Time se ograničava kazna najsporijeg modela na ukupno vrijeme, uz tvrdi vremenski limit.
3. **Sudačka sinteza** — odgovori panela se anonimiziraju (`Source 1`, `Source 2`, … — kako
   bi sudac vagao sadržaj, a ne naziv modela) i predaju sucu, koji analizira
   konsenzus / kontradikcije / djelomičnu pokrivenost / jedinstvene uvide / slijepe točke, a zatim
   piše **jedan** autoritativan odgovor. Sudački poziv zadržava originalni
   `stream` flag klijenta + alate, tako da streaming i downstream korištenje alata još uvijek rade.
4. **Postupna degradacija** — 0 odgovora panela → `503`; točno 1 preživjeli → taj odgovor
   se vraća izravno (nema što fuzionirati); panel s jednim modelom odgovara izravno.

Član panela može biti i korak `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) koji referencira
drugi combo — razrješava se kao **jedan black-box glas panela** (potpuni rekurzivni dispatch u
referencirani combo, a ne fan-out vlastitih ciljeva tog comba), s istom zaštitom od dubine/ciklusa
koju već koriste sve ostale strategije koje konzumiraju combo-ref (#6764).

### Konfiguracija

Konfigurira se na `config` blobu comba (bez migracije sheme — koristi postojeću
tablicu `combos`):

| Polje                                    | Tip      | Zadana vrijednost | Svrha                                                                                            |
| :--------------------------------------- | :------- | :---------------- | :----------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | prvi panel model  | Model koji sintetizira konačni odgovor                                                           |
| `config.fusionTuning.minPanel`           | `number` | `2`               | Uspješni odgovori potrebni prije pokretanja tajmera grejs-perioda (stisnuto na `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`            | Koliko dugo čekati na zaostale modele nakon što se dostigne kvorum                               |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`           | Apsolutni limit kako jedan zapeli model ne bi blokirao zahtjev                                   |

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

Zatim ga pozovite kao bilo koji combo: `{"model":"fusion-panel","messages":[...]}`.

## Virtualna Auto-Combo tvornica

Motor Auto Combo ne zahtijeva unaprijed definirane kombinacije. Umjesto toga, `open-sse/services/autoCombo/virtualFactory.ts` gradi kandidate u hodu:

1. Povlači `getProviderConnections({ isActive: true })` (sve omogućene veze)
2. Filtri prema onima s važećim vjerodajnicama (API ključ ili OAuth token koji nije istekao putem `hasUsableOAuthToken()`)
3. Unakrsne reference sa `getProviderRegistry()` za dostupnost modela + cijene
4. Za svaku torku `(provider, model, connection)`, gradi `VirtualAutoComboCandidate`
5. Odabire `connection.defaultModel` (ili prvi model registra) kao cilj slanja
6. Boduje svakog kandidata pomoću 16-faktorskog `scorePool()` i paketa težine varijante
7. Vraća rezultirajući `AutoComboConfig` u memoriji za `handleComboChat()` — nikada nije ustrajao na DB

Ovo znači** dodavanjem novog pružatelja usluga s uključenim `auto/*` automatski se proširuje skup kandidata** — nije potrebno ručno kombinirano uređivanje. Virtualna kombinacija se ponovno gradi po zahtjevu, tako da se novododane ili novoispravne veze odmah preuzimaju.

Kandidat za izgradnju ponovno koristi dekodirane sinkronizirane i prilagođene retke kataloga samo kada je trenutna SQLite vrijednost nepromijenjena. Ne sprema u predmemoriju skup kandidata, tako da se uređivanja i uklanjanja kataloga odražavaju na sljedeću verziju.

## Samo-oporavak

- **Privremeno isključenje**: Ocjena < 0.2 → isključeno na 5 min (progresivni backoff, maksimalno 30 min)
- **Svjesnost prekidača strujnog kruga**: OPEN → automatski isključen; HALF_OPEN → probe zahtjevi
- **Način incidenta**: >50% OPEN → onemogući istraživanje, maksimiziraj stabilnost
- **Oporavak nakon hlađenja**: Nakon isključenja, prvi zahtjev je "probe" sa smanjenim vremenskim ograničenjem

## Razbojničko istraživanje

5% zahtjeva (podesivo) usmjerava se nasumično odabranim pružateljima usluga radi istraživanja. Onemogućeno u načinu incidenta.

Razgovor koji već ima upotrebljiv račun ne sudjeluje u nasumičnim izvlačenjima: niti istraživanje niti rotacija između bliskih rezultata ga ne pomiču, jer potez košta uzvodnu predmemoriju upita. Ostaje na modelu na kojem je otvoren čak i kada je dostupan jeftiniji: cjenovna prednost drugog modela ne uračunava se u premještanje, a viša cijena i dalje se računa protiv tog modela. Mijenja model kada je rezultat drugog kandidata barem 0,1 viši bez te prednosti (na primjer, oba su mjerena, a drugi je mnogo brži), kada je njegov model iznad proračuna zahtjeva ili kada je njegov račun pauziran, izvan kvote ili izvan popisa API ključa. Model bez izmjerene latencije boduje se pretpostavljenom latencijom; kada se pretpostavi bilo koja strana te usporedbe, drugi se model ne računa kao brži od onog koji se koristi. Novi razgovori i dalje sudjeluju, kao i svaki zahtjev kada je `disableSessionStickiness` uključen. Ovo se odnosi na `rules` i `score` usmjerivače.

## API

Postoji** nema namjenske `POST /api/combos/auto` krajnje točke** — Auto-Combo se troši na dva načina:

1. **Zero-config (preporučeno):** Pošaljite bilo koji zahtjev za završetak razgovora sa `model: "auto"` ili `model: "auto/<variant>"`. Virtualna tvornica gradi kombinaciju po zahtjevu — bez upornosti, nisu potrebni API pozivi.

2. **Postojana kombinacija sa `strategy: "auto"`:** Stvorite običnu kombinaciju preko `POST /api/combos` i postavite `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Koristi se isti sustav bodovanja; kombinacija je pohranjena u `combos` i ID je može ponovno koristiti.

Za otkrivanje, `GET /api/combos/auto` navodi svaku varijantu sa svojim riješenim skupom kandidata plus `context_length` / `max_output_tokens` — MAX preko prozora skupa kandidata. Klijenti (npr. dodatak za otvoreni kod) moraju oglašavati ove vrijednosti umjesto `0`: nulti kontekst u potpunosti onemogućuje automatsko sažimanje otvorenog koda, dopuštajući sesijama da rastu sve dok čišćenje povijesti pristupnika ne uništi kontekst. MAX je siguran za reklamiranje jer predfiltar konteksta automatske kombinacije usmjerava prevelike zahtjeve kandidatima s velikim prozorima.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### Strategije automatskog rutera

Postojane `strategy: "auto"` kombinacije mogu postaviti `config.routerStrategy` (ili naslijeđeni `config.auto.routerStrategy`) na jedno od:

- `rules` — zadano ponderirano bodovanje
- `score` — odabire najviši konfigurirani ponderirani rezultat. Točne veze čuvaju konfigurirani redoslijed kandidata; postojeći `explorationRate` uzorci iz cijelog rangiranog skupa. Razgovor koji je u tijeku ostaje na svom modelu osim ako drugi ne dobije barem 0,1 višu ocjenu bez uračunavanja niže cijene.
- `cost` / `eco` — najjeftiniji zdravi pružatelj
- `latency` / `fast` — najniža p95 latencija s kaznom pouzdanosti
- `sla-aware` / `sla` — preferiraju kandidate koji zadovoljavaju p95 latenciju, stopu pogreške i izbornu cijenu SLOs
- `lkgp` — prvi posljednji poznati dobar pružatelj
- `nadir` — pitaj [Nadirovu](https://getnadir.com) odluku API koji model u skupu je potreban brzom; opt-in, fail-open na `rules`
- `decision` — pitajte konfiguriranog odlučivača (TypeSafe System One, vaša vlastita odluka URL ili jedan od vlastitih modela kombinacije) koji model u skupu odgovara zahtjevu; iza default-off `COMBO_DECISION_ROUTER_ENABLED` oznake, fail-open na `rules`

### Detaljne strategije usmjerivača

Auto-combo motor izlaže 7 priključnih**RouterStrategy** implementacije koje možete zamijeniti putem `config.routerStrategy` (ili naslijeđenog `config.auto.routerStrategy`). Svaka strategija odabire jednog pružatelja iz grupe kandidata, s obzirom na `RoutingContext` (vrsta zadatka, tool/vision savjeti, procjena tokena, izborna SLA politika, izborni zadnji poznati dobar pružatelj).

#### 1. `rules` (zadano) — 16-faktorsko ponderirano bodovanje

Zaokružuje postojeći sustav bodovanja. Filtrira `OPEN` kandidate za prekidače, zatim pokreće `scorePool()` s trenutnom vrstom zadatka i `getTaskFitness()`, birajući pružatelja s najboljim rezultatom.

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

**Kada koristiti** : Zadano. Koristite kada želite uravnoteženi kompromis između svih signala.

**Alias** : `rules` (bez pseudonima)

---

#### 2. `cost` / `eco` — najjeftiniji zdravi pružatelj

Razvrstava grupu kandidata prema `costPer1MTokens` (uzlazno) i odabire najjeftinije. Prvo filtrira `OPEN` kandidate.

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

**Kada koristiti** : radna opterećenja osjetljiva na troškove, skupna obrada ili pozadinski poslovi.

**Aliasi** : `cost`, `eco`

---

#### 3. `latency` / `fast` — najniža p95 latencija s kaznom pouzdanosti

Poredaj po `p95LatencyMs + (errorRate * 1000)`. Kazna za stopu pogreške osigurava da su nepouzdani pružatelji niže rangirani čak i ako je njihova nominalna latencija niska.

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

**Kada koristiti** : Radna opterećenja osjetljiva na kašnjenje kao što su chat u stvarnom vremenu, automatsko dovršavanje ili interaktivni pomoćnici kodiranja.

**Aliasi** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO usklađenost

Ocjenjuje svakog kandidata prema tome koliko dobro zadovoljava konfiguriranu SLO politiku:

| Faktor               | Težina | Formula                                                |
| -------------------- | ------ | ------------------------------------------------------ |
| Rezultat latencije   | 35%    | `threshold / max(value, ε)`                            |
| Rezultat pogreške    | 35%    | `threshold / max(value, ε)`                            |
| Zdravstveni rezultat | 15%    | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)      |
| Ocjena troškova      | 10%    | `threshold / max(value, ε)` ili inverzno normalizirano |
| Rezultat stabilnosti | 5%     | inverzna normalizirana latencija stddev                |

Kada je `hardConstraints: true`, kandidati su poredani prvenstveno prema** rezultat prekršaja** (koliko premašuju bilo koji SLO), zatim kompozitnim rezultatom. Inače je to samo kompozitni rezultat.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA polja** (postavljeno na kombiniranoj konfiguraciji):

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

**Kada koristiti** : Radna opterećenja proizvodnje sa strogom latencijom, stopom pogrešaka ili proračunom troškova.

**Aliasi** : `sla-aware`, `sla`

---

#### 5. `lkgp` — prvi posljednji poznati dobar pružatelj

Pokušava** posljednji poznati dobar pružatelj usluga** (ako je postavljeno) prvo, zatim se vraća na `rules` strategiju. Korisno za stalnost sesije — isti pružatelj obrađuje zahtjeve za praćenjem u razgovoru.

Kada cijena ima najveću težinu ( `cost-saver` paket ili prilagođene težine koje rade isto), ocjenjuje modele tog pružatelja i odabire najbolji. Brzina se računa samo kada svaki od tih modela ima izmjerenu latenciju. Razgovor ostaje na trenutnom modelu osim ako drugi jasno ne pobijedi. S bilo kojim drugim utezima, odabire prvi model u grupi.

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
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Kada koristiti** : Višestruki razgovori u kojima želite da isti pružatelj obrađuje naknadne zahtjeve (npr. za predmemoriju, kontinuitet konteksta ili dosljednost cijena).

**Alias** : `lkgp` (bez pseudonima)

---

#### 6. `nadir` — odabir modela s obzirom na odzivnik putem Nadira

Svaka gornja strategija rangira kandidate prema vlastitoj telemetriji; nitko od njih ne čita zahtjev. `nadir` šalje posljednji korisnički red plus ID-ove modela skupa [Nadirovoj](https://getnadir.com) odluci API (`POST /v1/bucket`) i usmjerava na model koji Nadir odabire iz tog izbornika (`simple` → najjeftiniji model, `complex` → granični). Vezu koja poslužuje taj model i dalje odabire `rules`, tako da kvota, zdravlje i cijena nastavljaju odlučivati koji račun.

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

`OMNIROUTE_NADIR_API_KEY` i `OMNIROUTE_NADIR_BASE_URL` su env backbackovi za dva niza. `baseUrl` je potreban samo za Nadir s vlastitim hostom ( `/v1` na kraju se tolerira). Pozivi bez ključa slijeću na Nadirovu anonimnu razinu, koja je ograničena brzinom po IP. Pomoću ključa ( [kreiraj ga](https://app.getnadir.com/dashboard/api-keys) ), svaka se odluka bilježi na nadzornoj ploči za Nadir i računa se kao zahtjev za Nadir: prvih 50 mjesečno je besplatno, a zatim svaka povlači naknadu po zahtjevu iz unaprijed plaćenog stanja ( [trenutna cijena](https://getnadir.com/pricing) ). Na prazan saldo Nadir odgovara HTTP 402, linija dnevnika nosi svoj `balance_empty` razlog, a kombinacija usmjerava sa `rules` dok ne nadopunite. Potpuna postavka i provjera: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Ono što napušta kutiju: tekst zadnje korisničke poruke (prvih 16k znakova), ID-ovi modela kandidata i oznaka `source: "omniroute"` kanala. Nema odziva sustava, povijesti, alata ili zaglavlja.

Ponašanje kod greške je otvoreno: vrijeme čekanja (zadano 2000 ms), non-2xx, nedostupan host, neispravan odgovor ili odabir izvan skupa rješava se odlukom `rules`, a razlog ima prefiks `NadirStrategy: fallback (…)`. Nakon neuspjelog poziva, strategija preskače mrežu na 30 s, tako da prekid košta jedno vremensko ograničenje po 30 s, a ne jedno po zahtjevu; nakon 401, 402 ili 403 (loš ključ ili prazan saldo) čeka 5 minuta. Događaji usmjeravanja javljaju `strategy: "nadir"` samo kada je Nadir stvarno napravio izbor.

**Kada koristiti** : promet mješovite težine na skupu koji obuhvaća razine modela (mali, srednji i granični model), gdje je uvijek granični trošak koji želite smanjiti.

**Alias** : `nadir` (bez pseudonima)

---

#### 7. `decision` — pluggable odlučujući odabir modela

`decision` pita a** odlučujući** koji model u skupu odgovara zahtjevu, zatim sužava skup na taj model i dopušta `rules` da izabere vezu (kvota, zdravlje i cijena i dalje biraju račun). Odlučivač je postavljen u bloku odluke kombinacije — `config.decision` kada se gumbi usmjerivača nalaze na vrhu `config` (ono što nadzorna ploča piše), ili `config.auto.decision` pored `config.auto.routerStrategy`:

| `decider`     | Tko odgovara                                                                                                                  | Potrebe                                        |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), zadani model `jev-latest`                                  | `typesafe` veza ili env ključ                  |
| `http`        | vaš vlastiti odlučujući na `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) ili `"openai-chat"` (završeci razgovora) | `baseUrl` + `model`; ključ po izboru           |
| `combo-model` | jedan od vaših modela pružatelja usluga, pozvan u proces kao sudac fuzije                                                     | `model` kao `provider/model` (bez kombinacije) |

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

Polja (potvrđena strogom shemom pri spremanju i ponovno u trenutku zahtjeva):

- `decider` — `systemone`, `http` ili `combo-model`.
- `model` — TypeSafe model, model odluke na vašem URL ili `provider/model` poziva kombiniranog modela (do 200 znakova).
- `baseUrl` — samo `http` : `http(s)` URL do 500 znakova, bez vjerodajnica, upita ili fragmenta. URL koji pokazuje na ovaj OmniRoute (povratna petlja + `PORT`) je odbijen.
- `wire` — samo `http` : `systemone` (zadano) ili `openai-chat`.
- `connectionId` — pohranjena veza čiji se ključ koristi (samo unutar dopuštenih veza pozivajućeg ključa API ). Bez toga, `systemone` čita `typesafe` vezu i svaki mrežni odlučujući se vraća na `OMNIROUTE_DECISION_API_KEY`. Ne postoji `apiKey` polje: ključ se nikada ne pohranjuje u kombinaciji.
- `timeoutMs` — cijeli broj, 100–5000, zadano 2000.
- `minConfidence` — 0–1; odgovor s nižim pouzdanjem vraća se na `rules` (odlučivač koji prijavljuje da nema povjerenja računa se kao 0).
- `descriptions` — do 50 unosa (ključ do 300, tekst do 1000 znakova), ključano prema ID-u modela ili `provider/model`; nepostavljeni unosi dobivaju generirani opis ranga troškova.

**Zastava.** `COMBO_DECISION_ROUTER_ENABLED` (zadano `false`) zatvara svaki odlučujući. Dok je isključena, `decision` kombinacija ne čita vjerodajnice, ne upućuje pozive i usmjerava sa `rules`; zapisnik kaže `fallback (disabled)`. Sam pohranjeni ključ nikada ga ne uključuje. To uopće ne utječe na kombinacije bez bloka odluke.

**Što napušta kutiju.** Samo tekst zadnje korisničke poruke (do 8000 znakova; chat/Claude `messages` ili Odgovori `input`) i izbornik ID modela s njihovim opisima. Nikada upit sustava, odgovori `instructions`, alati, povijest, zaglavlja ili podaci o računu. Mrežni pozivi prolaze kroz izlaznu zaštitu pružatelja usluga bez ponovnih pokušaja, bez preusmjeravanja i ograničenjem odgovora od 64 KB. `combo-model` poziv je bez strujanja, bez alata, `temperature: 0`, s proračunom od 256 tokena; odluka započeta unutar poziva odluke je odbijena.

**Ponašanje pri neuspjehu** je fail-open: svaki kvar rješava `rules` odluku, a razlog glasi `decision(<decider>): fallback (<reason>)`, sa `<reason>` jednim od `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` ili `no_user_text`. Nakon vremenskog ograničenja, HTTP pogreške ili mrežne pogreške krajnja se točka preskače 30 s. Uspješan izbor glasi `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Nijedan URL, ključ, prompt ili uzvodno tijelo ne dolazi do dnevnika.

Combo builder prikazuje ova polja kada je strategija usmjerivača `decision`, s generiranim opisima kao rezerviranim mjestima i** Test odluka** gumb koji jednom poziva `POST /api/combos/decision-preview` s nespremljenim postavkama (ista oznaka).

**Kada koristiti** : promet s mješovitom težinom gdje želite da razinu izabere po zahtjevu klasifikator koji odaberete, a ne posebno Nadir.

**Alias** : `decision` (bez pseudonima)

---

### Prilagođene strategije usmjerivača

Možete registrirati vlastitu `RouterStrategy` implementaciju putem javnog API:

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

Zatim ga upotrijebite:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Vodič za odabir strategije usmjerivača

| Slučaj upotrebe                | Strategija  | Razlog                                    |
| ------------------------------ | ----------- | ----------------------------------------- |
| Uravnoteženo radno opterećenje | `rules`     | Zadana — uzima u obzir sve faktore        |
| Minimizirajte troškove         | `cost`      | Uvijek bira najjeftinije                  |
| Smanjite latenciju             | `latency`   | Bira najbržeg pouzdanog pružatelja usluga |
| Strogi SLOs                    | `sla-aware` | Filtrira prema p95/error/cost pragovima   |
| Višestruki chat                | `lkgp`      | Ljepljivost sesije                        |
| Mješovita težina               | `nadir`     | Odabire razinu modela po upitu            |
| Vlastiti klasifikator          | `decision`  | Osoba koja odlučuje odabire model         |

SLA-svjesna polja:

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

## Prikladnost zadataka

30+ modela ocijenjeno u 6 vrsta zadataka (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Podržava uzorke s džokerima (npr. `*-coder` → visoka ocjena za kodiranje).

## Auto Variants Recap

`AutoVariant` u `autoPrefix.ts` izjavljuje** 7 vrijednosti** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together s golim `auto` (kojima `parseAutoPrefix()` upravlja kao `variant: undefined`) i dva ravna slojna sloja `auto/subscription` i `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` u `builtinCatalog.ts`), postoje** 10 ravni model IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Osim toga, `auto/<category>[:<tier>]` i [`auto/<family>[:<tier>]`](#model-families-and-tiers) sastavi i `auto/best-*` / `auto/pro-*` aliasi u `builtinCatalog.ts` također rješavaju.

## Kako se razine uklapaju u Auto-Combo

Funkcija bodovanja sa 16 faktora (`open-sse/services/autoCombo/scoring.ts`) tretira pripadnost razini kao dva signala: `tierPriority` (0.0476) i `tierAffinity` (0.0476). Pogledajte prethodno navedenu kanonsku [tablicu faktora bodovanja](#how-it-works-persisted-auto-combos) za cijeli skup `DEFAULT_WEIGHTS` — nadjačavanja po paketu (ship-fast/cost-saver/quality-first/offline-friendly) navedena su u tablici „Profili težina po paketu”.

Sama razina **ne** daje automatski prednost Razini 1 — ako je latencija Razine 1 loša ili je omjer troška i kvalitete neoptimalan, pobjeđuje Razina 2. Kako biste nametnuli redoslijed razina, upotrijebite strategiju kombinacije `priority` i rasporedite pružatelje usluga prema razini.

Kako biste dali veliku prednost Razini 1 (pretplata), povećajte težinu `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Definicije razina i klasifikaciju pružatelja usluga potražite u dokumentu [`docs/guides/TIERS.md`](../guides/TIERS.md).

## Testiranje i pokrivenost

### Deterministička matrica odlučivanja o usmjeravanju (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` dokazuje usmjeravanje** odluka** javnih strategija koje pokriva od kraja do kraja kroz stvarni kombinirani cjevovod s ismijanim uzvodno. Pokrivenost uključuje:

- 18 od 22 javne `ROUTING_STRATEGY_VALUES` strategije (poređene, ponderirane, trošak, kontekst, fuzija, …); `quota-weighted`, `cache-optimized`, `pipeline` i `jev` nisu korišteni matricom i oslanjaju se na vlastite jedinične testove.
- `quota-share` (unutarnji) end-to-end: DRR pravednost + zasićenost deprioritizacija preko stvarnog `selectQuotaShareTarget` spoja (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` univerzalna pokrivenost primopredaje za svaki ciljni broj.

Ovaj paket radi u CI (`test:integration` posao) sa `--test-concurrency=1` i `--test-force-exit` tako da je deterministički i ne zahtijeva aktivne vjerodajnice.

### Gated live smoke (NOT u CI — pravi pružatelji)

| Naredba                                | Što radi                                                                          |
| :------------------------------------- | :-------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Stvarno usmjeravanje u procesu sa `RUN_COMBO_LIVE=1`; snimke uživo OmniRoute DB   |
| `npm run test:combo:live:vps`          | HTTP poziva protiv živog OmniRoute poslužitelja (postavite `COMBO_LIVE_BASE_URL`) |
| `npm run test:combo:live:vps:failover` | Isto, s namjernim scenarijima prelaska u grešku                                   |

Ovi dimni testovi provode pravi put žice (combo → provider → completion). Oni su namjerno isključeni iz CI jer zahtijevaju live vjerodajnice i VPS pristup.

---

## Datoteke

| File                                                      | Svrha                                                                                                                              |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16-faktorska bodovna funkcija, `DEFAULT_WEIGHTS`, skupna norma                                                                     |
| `open-sse/services/autoCombo/taskFitness.ts`              | Pregled fitnessa zadatka modela ×                                                                                                  |
| `open-sse/services/autoCombo/engine.ts`                   | Logika odabira, bandit, limit proračuna                                                                                            |
| `open-sse/services/autoCombo/selfHealing.ts`              | Isključenje, sonde, način incidenta                                                                                                |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 profila težine (brza isporuka, ušteda troškova, kvaliteta na prvom mjestu, izvanmrežni, pouzdanost na prvom mjestu, način kaosa) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefiks parser + 6 varijanti                                                                                               |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Gradi `AutoComboConfig` u memoriji iz živih veza                                                                                   |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testna kuka za ismijavanje registra pružatelja usluga                                                                              |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategije)                                                                                          |
| `src/sse/handlers/chat.ts`                                | Integracija: auto-prefiks kratki spoj                                                                                              |

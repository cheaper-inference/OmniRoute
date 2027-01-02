# OmniRoute Auto-Combo Engine (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Za korisnike** : Tražite brzi početak? Pogledajte [Auto-Combo korisnički priručnik](../getting-started/AUTO-COMBO-GUIDE.md) za jednostavna objašnjenja i primjere.

<!-- -->

> Lanci modela koji se sami upravljaju s prilagodljivim bodovanjem + automatskim usmjeravanjem bez konfiguracije

## Automatsko usmjeravanje bez konfiguracije (`auto/` prefiks)

Nije potrebno kreiranje kombinacije. Koristite `auto` ili `auto/` varijantu direktno u svom klijentu.

### Brzi primjeri

| Model ID            | Ponašanje                                                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | Modeli prihvatljivih dobavljača, LKGP strategija i uravnoteženi ponderi                                                                          |
| `auto/coding`       | Ponderi kvaliteta na prvom mjestu za zadatke kodiranja                                                                                           |
| `auto/fast`         | Pogoduje manjem kašnjenju i zdravim dobavljačima                                                                                                 |
| `auto/cheap`        | Ponderi za uštedu troškova: boduje modele poslednjeg poznatog dobrog provajdera; cijena teži najviše, ali to nije stroga najjeftinija-prva vrsta |
| `auto/subscription` | Samo kvota uključena u plan, potvrđeno uživo; prazan bazen vraća HTTP 503, nikada naplaćeni rezervni                                             |
| `auto/thrifty`      | pretplata → bez ključa → besplatno → jeftino → premium, jedna po jedna stepenica; može naplatiti                                                 |
| `auto/offline`      | Favorizira dostupnost kvota i zdravlje provajdera (`offline-friendly` paket); ne offline inference — zahtjevi i dalje idu udaljenim provajderima |
| `auto/smart`        | Ponderi na prvom mjestu sa stopom istraživanja od 10%.                                                                                           |
| `auto/lkgp`         | Eksplicitno LKGP, sa istim težinama kao zadani `auto`                                                                                            |
| `auto/chaos`        | Paralelni panel sa jednim modelom po provajderu, do pet podrazumevano, vraća jedan odgovor                                                       |

Varijante težine zadržavaju LKGP ljepljivost, tako da `fast` i `cheap` izražavaju preferencije umjesto da garantuju najnižu latenciju ili cijenu na svaki zahtjev. Unutar posljednjeg poznatog dobrog provajdera, samo rute koje imaju najveću težinu ocjenjuju modele; ostali koriste prvu u bazenu. `auto/chaos` obavlja više upstream poziva. `auto/thrifty` može koristiti plaćeni kapacitet; povratak na kvotu plana ovisi o obnovljenoj podobnosti i hlađenju veze, a ne samo o vremenu resetovanja. Pogledajte [Pretplata na prvom mjestu](./SUBSCRIPTION_LADDER.md).

Claude Code ima sopstveni redosled na običnom `auto`: Claude Sonnet dobija do dva pokušaja, drugi na drugom nalogu ako postoji, a zatim se zahtev nastavlja uobičajenim redosledom, počevši od drugog provajdera ako jedan odgovara zahtevu. Sonnet model koji je premali za zahtjev ili se ne zna da čita njegove slike, ne ide prvi. Razgovor zadržava isti Sonnet model dok odgovara. Picking a** Zadana automatska varijanta** osim "Last Known Good Provider" (Postavke → Routing) isključuje ovo, ali to podrazumevano se odnosi na obični `auto` od svakog klijenta. Ostali klijenti i `auto/…` rute održavaju svoj red. Kada Vision Bridge pomjeri zahtjev za sliku na model vizije, to je i dalje na prvom mjestu.

### Kategorija × Nivo sastav (`auto/<category>:<tier>`)

Odvojeni sufiksi u OpenRouter stilu** kakva ruta** (kategorija) od** kako ga optimizirati** (nivo), tako da ih možete slobodno sastaviti (#4235 faza B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategorije** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` zadržavaju modele sposobne za vid; `reasoning` zadržava reasoning/thinking modele. `coding` i `chat` ne dodaju filter sposobnosti. Kategorije koje nisu u ćaskanju biraju pondere na prvom mjestu prije bilo kakvog nadjačavanja nivoa.
- **Tiers** (odaberite bodovne težine/filter bazena): `fast` (brz brod) · `cheap` (alias `floor`, ušteda troškova) · `reliable` (zdravlje prekidača + stabilnost kašnjenja) · `free` / `pro` (filtrirajte bazen prema nivou modela preko `classifyTier` — slobodnog nivoa u odnosu na premium). `subscription` i `thrifty` primjenjuju [ljestvicu pretplate](./SUBSCRIPTION_LADDER.md) zasnovanu na vezi.

| Primjer                | Odlučuje da                                                             |
| ---------------------- | ----------------------------------------------------------------------- |
| `auto/coding:fast`     | prihvatljiv skup, ponderi niske latencije                               |
| `auto/coding:cheap`    | prihvatljivi skup, utezi za uštedu troškova (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Samo reasoning/thinking modeli, premium nivo                            |
| `auto/vision`          | modeli s mogućnošću vida s utezima na prvom mjestu                      |
| `auto/multimodal:free` | multimodalni modeli, samo besplatni nivo                                |

Bilo koji važeći `auto/<category>[:<tier>]` rješava se na zahtjev; odabrani podskup se oglašava u `/v1/models` i kontrolnoj tabli (`AUTO_SUFFIX_VARIANTS` u `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier filtriranje je** fabrički zatvoreno** : ako se nijedan prihvatljiv model ne podudara, ruta se [odbija sa HTTP 503](#when-an-auto-route-is-refused-http-503). Filter je `narrowPoolByCategoryTier` u `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` vraća naslijeđeni category/tier rezervni na puni bazen kada filter ništa ne odgovara; ovo može odbaciti traženi nivo ili ograničenje sposobnosti. Filteri porodice modela nikada ne koriste tu rezervnu opciju, rutiranje samo za pretplatu i dalje zahtijeva provjereni kapacitet uključen u plan, a ruta zatvorena postavkama operatera ili isključivanjem računa API ključa ostaje zatvorena.

### Model porodice i nivoi

`auto/<family>` zadržava samo modele jedne porodice, bilo kojeg povezanog provajdera. Izuzetak je `auto/zai`, koji zadržava modele z.ai provajdera. Porodice su `MODEL_FAMILIES` u `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` i kontrolna tabla navode svaku porodicu koju povezani račun može poslužiti.

Neke porodice su jedna linija šire porodice:

| Šira porodica | Čuva               | Jedan njegov red                                                 |
| ------------- | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`    | svaki GPT model    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini` | svaki Gemini model | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Claude porodice (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` i `auto/claude-fable`) ne dijele modele.

Porodica uzima iste nivoe kao kategorija. Ruta zatim zadržava modele koji odgovaraju oba dijela:

| Primjer                     | Odlučuje da                                           |
| --------------------------- | ----------------------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol modeli, samo na računima čiji plan ih pokriva |
| `auto/claude-opus:cheap`    | Claude Opus modeli, utezi koji štede troškove         |
| `auto/gpt:free`             | GPT modeli, samo besplatni nivo                       |

Bilo koji važeći `auto/<family>:<tier>` rješava se na zahtjev, ali su navedene samo gole porodice. Bez nivoa, porodica koristi zadane težine. Kada nijedan povezani model ne odgovara, ruta se [odbija sa HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Inteligencija modela uživo:** auto-routing fitness je informiran uživo** Arena ELO** rankings +** models.dev** podaci o nivou kada je `ARENA_ELO_SYNC_ENABLED` zastavica uključena (inače se vraća na statičku mapu fitnesa).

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

**šta se dešava:**

1. OmniRoute otkriva `auto/` prefiks u `src/sse/handlers/chat.ts`
2. Sve upite** aktivne veze provajdera** iz baze podataka
3. Primjenjuje akreditive, vidljivost modela i filtere podobnosti
4. Izrađuje logične provider/model kandidate iz dostupnih modela, zadržavajući prihvatljive liste dozvoljenih naloga za slanje
5. Gradi a** virtuelna kombinacija** u memoriji (nije pohranjeno u DB)
6. Rute koje koriste profil težine odabrane varijante + LKGP strategiju

Poznati modeli samo za pozivanje alata (ScaleDown Toolcall i Toolcall Fast na OpenRouter, ScaleDown Toolcall na Kilo Code) isključeni su iz automatski otkrivenih kandidata, uključujući rezervni katalog: ne mogu proizvesti konačni tekstualni odgovor. Direktni zahtjevi modela i eksplicitno konfigurirani kombinirani ciljevi ostaju dostupni.

**Ključna svojstva:**

- ✅** Uvijek uključeno:** Bez prebacivanja, bez kreiranja kombinacije, nije potrebna konfiguracija
- ✅** dinamično:** Automatski odražava trenutne povezane provajdere
- ✅** Lepljivost sesije:** LKGP osigurava da je posljednji uspješan provajder prioritet
- ✅** Svjestan više računa:** Logički provider/model kandidati zadržavaju kvalifikovane liste dozvoljenih naloga
- ✅** Nije potrebna sačuvana kombinacija:** Virtuelna konfiguracija ostaje u memoriji; normalna metrika usmjeravanja i stanje vremena izvođenja mogu i dalje postojati

### Kada je `auto` ruta odbijena (HTTP 503)

Neke `auto` rute su** zatvoreno** : kada ih niko ne može poslužiti, OmniRoute odgovara HTTP 503 umjesto da ispuni rutu iz ostatka aktivnog kataloga. Zahtjev ne stiže ni do jednog provajdera, a ni globalni rezervni model ne odgovara za njega. Prazna ruta je zatvorena kada:

- filtrira prema porodici modela (`auto/glm`), po mogućnostima (`auto/vision`) ili prema `free`/`pro` nivou (`auto/coding:free`), ili je `auto/subscription`;
- postavka operatera odlučuje ko može poslužiti: `freeAccessPolicy: "strict"` uvijek radi, a `hidePaidModels`, lista vidljivosti modela i `excludeTosAvoid` rade kada preskoče model povezanog naloga, čak i onaj koji je pauziran ili koji `auto` izostavlja;
- API ključ isključuje nalog na tom kanalu (pogledajte sljedeći odjeljak).

Svaka druga prazna ruta se i dalje proširuje na aktivne veze.

Kada samo očitavanje nedostajuće kvote ostavi zatvorenu rutu praznom, zahtjev prvo traži kvotu, obnavljajući istekle prijave na račun ako je potrebno. Čeka do 2,5 sekunde, a zatim ponovo provjerava rutu prije nego što bude odbijena.

Ruta zatvorena samo postavkom ili ključem, bez vlastitog filtera, također čeka da se zaključani model vrati, do 90 sekundi prema zadanim postavkama, ali samo za brave na koje [kombinacija čeka](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Zaključavanje koje je ostavio 429 od provajdera bez ograničenja po modelu u OmniRoute (OpenAI ili Mistral, na primjer) nije jedno od njih. Za takvo zaključavanje i za pauzirani račun, odbijanje je trenutno i nosi preostalo vrijeme.

Poruka navodi razlog bez imenovanja računa. Razlog gleda samo na račune koje ključ može koristiti:

| Razlog                                                             | Šta pomaže                                                                                                                        |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Preostala kvota još nije poznata                                   | Pokušajte ponovo uskoro; ako se nastavi, ponovo se prijavite na račun                                                             |
| Podudarni računi su pauzirani                                      | Pokušajte ponovo kada se pauza završi                                                                                             |
| Podudarni računi nemaju preostalu kvotu                            | Pokušajte ponovo nakon resetiranja                                                                                                |
| Povezani računi pripadaju provajderima označenim ToS "izbjegavati" | Uključite "Uključi provajdere označene ToS: izbjegavajte u auto" na stranici Kombinovane kombinacije ili direktno zatražite model |
| Trenutne postavke rutiranja ili ključ ne ostavljaju nikoga         | Promijenite ih ili povežite drugi račun                                                                                           |
| Nema podudaranja povezanog provajdera                              | Povežite jednu ili koristite drugu rutu                                                                                           |

Kada je čekanje poznato, odgovor nosi `Retry-After`. `x-should-retry: false` govori klijentu da ne ponavlja zahtjev jer je čekanje nepoznato ili duže od 60 sekundi. Zahtjev za strimovanje koji je čekao možda već ima otvorenu vezu: prima isti razlog kao i događaj greške, bez ovih zaglavlja.

Model alias `auto` rute dobiva isto odbijanje, isto čekanje za kvotu i iste isključene račune. Može se odmah odbiti tamo gdje bi sama ruta čekala zaključani model.

Korak pohranjene kombinacije se ne odbija: kada je njegova ruta prazna, odgovara sljedeći korak, a ako nijedan korak ne može, globalni rezervni model i dalje može. Običan `auto` korak prvo čeka kvotu; `auto/…` korak ne. Računi ključa isključenog iz rute ostaju van njega i kao korak i kao globalni rezervni model.

### Kontrola kandidata po ključu (#7819, nivo 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = sufiks nakon `auto/`, ili bukvalno `auto` za osnovni kanal) je** samo za čitanje** krajnja tačka koja navodi trenutnu grupu kandidata `auto/*` kanala ukrašenu dostupnošću uživo, ponovo koristeći postojeće čitanje otpornosti (nikada sirovi prekidač `state`):

- provajderski prekidač — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- hlađenje veze — `rateLimitedUntil` / `testStatus` na riješenom redu `provider_connections` (status `unavailable` može potrajati pauzu za oko minut, dok rute već koriste račun)
- model lockout — `isModelLocked(provider, connectionId, model)`

Svaki kandidat također nosi `excluded` zastavicu ovog API ključa. Izuzimanja se pohranjuju po ključu API-ja (`auto_candidate_overrides` tabela, migracija `128`) — OmniRoute je jednokupac bez `users` tablice, tako da je `apiKeyId` najbliži stvarni identitet po pozivaocu — i primjenjuje se na prigušnoj tački skupa kandidata u `open-sse/services/autoCombo/virtualFactory.ts` putem čistog, jedinično testiranog `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`). Filter je** fail-open** : poništeni apiKeyId/channel ili DB neuspjeh pretraživanja ostavljaju spremište nefiltriranim, tako da operator bez konfigurisanih nadjačavanja vidi rutiranje identično bajtu prije ove funkcije. Jednom kada ključ isključi nalog na kanalu, prazan bazen ostaje prazan tamo: zahtjev se [odbija](#when-an-auto-route-is-refused-http-503) umjesto da stigne do isključenog računa.

**Odloženo na naknadno pitanje:** po-kandidatu težine + eksplicitno uređenje (Nivo 3 — ulazi u postojeće puteve strategije weighted/priority ) i pričvršćivanje specifične `combo.ts` strategije po `auto/*` kanalu (Nivo 4). Pogledajte #7819 plan za otvoreno pitanje o tome da li zaobilaženja treba da ostanu po-API-ključu ili da postanu globalna s obzirom na model sa jednim zakupcem.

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

**Fajlovi implementacije:**

| File                                                      | Svrha                                             |
| --------------------------------------------------------- | ------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Parser prefiksa (`parseAutoPrefix`)               |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Kreira virtualne `AutoComboConfig` objekte        |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Test hook za ismijavanje registra provajdera      |
| `src/sse/handlers/chat.ts`                                | Integracija: kratki spoj sa automatskim prefiksom |
| `src/shared/constants/providers.ts`                       | unos sistema `SYSTEM_PROVIDERS.auto`              |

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

## Pozivanje prilagođene kombinacije od klijenta

Trajne kombinacije (Postavke → Combos) se koriste samo kada klijent pošalje kombinaciju** tacno ime** u polju `model` — nema nejasnog ili djelimičnog podudaranja imena kombinacije, kao ni `auto/` prefiksa. Redoslijed rezolucije (`getComboForModel()` u `src/sse/services/model.ts`):

1. tačno podudaranje combo-name (`model: "my-combo"`),
2. `combo/<name>` prefiks (`model: "combo/my-combo"`),
3. model → combo glob mapiranja (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Dvije uobičajene zamke:

- **`auto` ne koristi vaše kombinacije.** `auto`/`auto/*` izgrađuje vlastiti skup kandidata sa nultom konfiguracijom i konsultuje trajne kombinacije samo ako je kombinacija doslovno nazvana `auto` (ne preporučuje se). Za rutiranje kroz kombinaciju, pošaljite njeno tačno ime — ne `auto`.
- **`openrouter/auto` je stvarno plaćeni OpenRouter proizvod** ("Automatsko najbolje dostupno"), a ne OmniRoute alias. To je jedinstveni statički model unosa OpenRouter registra (`open-sse/config/providers/registry/openrouter/index.ts`) i posebno se naplaćuje. Koristite Postavke → Routing → Sakrij plaćene modele da ga isključite iz `auto` skupova.

Vidite [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) i [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) za originalnu zbrku u ovim dokumentima.

### Potvrđeno zamjensko opterećenje za prioritetne kombinacije razgovora

Postavite `config.fallbackOnlyOnConfirmedOverload` na `true` na prioritetnoj kombinaciji sa tačno dva eksplicitna `kind: "model"` koraka. Postavka je isključena prema zadanim postavkama i ne mijenja ništa na drugim kombinacijama. Primjenjuje se kada direktno pozivate tu kombinaciju chata najvišeg nivoa, a ne na proširene ugniježđene kombinirane reference, druge rute krajnje točke ili globalne zadane kombinacije.

Drugi korak je prihvatljiv samo nakon strukturiranog odbijanja `provider_overloaded` iz JSON-a kompatibilnog s OpenAI-om ili SSE greške prije izlaza. Samo status HTTP, nedostajuće vjerodajnice, greške u politici i budžetu i greške nakon sadržaja, obrazloženja ili poziva alata se ne kvalificiraju. Kratko ograničena sonda tretira nepoznate formate kao neprikladne. Ova kombinacija nema globalnu zamjenu ili špekulativno slanje. Obje noge i dalje vrše normalnu autorizaciju, odabir veze i provjere politike zahtjeva, tako da se račun s ograničenom stopom predaje sljedećem računu istog modela. Potvrđeno preopterećenje odmah završava svoju nogu, bez pokušaja s drugim računima. Drugi model dobija originalne poruke, bez univerzalne beleške o predaji ili sažetka.

### Izaberite kombinaciju iz odzivnika

Kada je `PROMPT_TAG_ROUTING_ENABLED` uključen (podrazumevano je isključen), `[tag]` na početku korisničke poruke imenuje kombinaciju koja odgovara. Klijent zadržava jedan model odabran, a osoba mijenja kombinacije dok kuca:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Ovaj zahtjev ide u `audit-pro` kombinaciju, a provajder prima `review the patch`.

- Oznaka je kombinovano ime, sa ili bez `combo/`. Velika i mala slova se računaju samo kada dvije kombinacije imaju isto ime inače.
- Najnovija oznaka se drži dok se ne otkuca druga. Klijent mora poslati cijeli razgovor, kao što to rade klijenti agenta.
- Oznaka koja ne imenuje kombinaciju je običan tekst: `[see the docs]` ostaje u promptu. Kao i ime neaktivne kombinacije, kombinacije bez modela chata ili one koju API ključ možda ne koristi.
- Zahtjev mora tražiti combo ili `auto` rutu. Konkretan model uvijek pobjeđuje, također kada ga kombinirano mapiranje modela → šalje u kombinaciju.
- Zakačeni API ključ, `X-Route-Model`, pre-request hook, usmjeravanje zadataka ili web pretraživanja i pravilo obrazloženja zadržavaju svoj izbor.
- Poruka koja je samo oznaka i dalje bira kombinaciju, ali zadržava svoj tekst, jer neki provajderi odbijaju praznu poruku.

Svako ko može napisati prompt može odabrati bilo koju kombinaciju koju API ključ može koristiti. Ograničite kombinacije ključa kada drugi ljudi pišu upite.

<a id="how-it-works-persisted-auto-combos"></a>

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

## Mode Packs

6 unaprijed definiranih profila težine u `open-sse/services/autoCombo/modePacks.ts`. Svaki paket zamjenjuje zadane težine direktno radi pristrasnosti odabira prema jednom cilju. Svaki paket se već zbroji u `1.0` (`0.9999` kao što je odštampano sa četiri decimale), tako da `normalizeScoringWeights()` nema ništa smisleno za ispravljanje — je paket aktivan.

| Faktor                | brod-brz   | ušteda troškova | kvalitet na prvom mestu | offline-friendly | pouzdanost na prvom mestu | haos-mod   |
| :-------------------- | :--------- | :-------------- | :---------------------- | :--------------- | :------------------------ | :--------- |
| `quota`               | 0.1133     | 0.1133          | 0.0752                  | **0.3324**       | 0.1133                    | 0.0376     |
| `health`              | 0.2667     | 0.1810          | 0.1714                  | 0.2667           | **0.3524**                | **0.4000** |
| `costInv`             | 0.0276     | **0.3324**      | 0.0276                  | 0.0752           | 0.0181                    | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476          | 0.0476                  | 0.0476           | 0.0476                    | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952          | **0.3524**              | 0.0000           | 0.0952                    | 0.1905     |
| `stability`           | 0.0000     | 0.0476          | 0.1429                  | 0.0952           | 0.1905                    | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376          | 0.0276                  | 0.0376           | 0.0276                    | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000          | 0.0000                  | 0.0000           | 0.0000                    | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000          | 0.0000                  | 0.0000           | 0.0000                    | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000          | 0.0000                  | 0.0000           | 0.0000                    | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476          | 0.0476                  | 0.0476           | 0.0476                    | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000          | 0.0000                  | 0.0000           | 0.0000                    | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476          | 0.0476                  | 0.0476           | 0.0476                    | 0.0476     |
| `quality`             | 0.02       | 0.02            | **0.03**                | 0.02             | 0.02                      | 0.02       |
| `reliability`         | 0.03       | 0.03            | 0.03                    | 0.03             | **0.04**                  | 0.03       |

napomene:

- **Paketi nose `quality` i `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) i zamijenite mapu težine na veliko (`weights = pack`, a ne spajanje). `DEFAULT_WEIGHTS` nosi `quality 0.03 / reliability 0`; odabir `balanced`/`default` zadržava te zadane postavke, odabir paketa koristi vrijednosti paketa iznad. Na hladnom bazenu (još nema zapažanja, dakle `quality 0.5` i `reliability 1`) ova dva faktora dodaju `+0.04` pod generički paket (`0.03 + 0.01`), `+0.045` pod `quality-first` i `+0.05` pod `reliability-first`.
- `tierAffinity`, `specificityMatch` i `resetWindowAffinity` su eksplicitno `0` u svakom paketu.
- Naglasak svakog pakovanja na prvi pogled:
  - **brod-brz** → latencyInv 0,3048 + zdravlje 0,2667 (niska latencija, zdrave veze)
  - **ušteda troškova** → costInv 0,3324 (pobjeda najjeftinijih tokena)
  - **kvalitet na prvom mestu** → taskFit 0,3524 + stabilnost 0,1429 + kvaliteta 0,03, najviši od bilo kojeg paketa (najbolji model za zadatak, dosljedan)
  - **offline-friendly** → kvota 0,3324 + zdravlje 0,2667 (maksimalni prostor za glavu bez obzira na speed/cost)
  - **pouzdanost na prvom mestu** → zdravlje 0,3524 + stabilnost 0,1905 + pouzdanost 0,04, najviše od svih paketa (najmanje iznenađenja)
  - **haos-mod** → health 0,4000 + taskFit 0,1905 (paket težine `auto/chaos` dodeljuje svojim članovima panela; paralelno odvajanje ne čita ove težine, a ovo nije profil ubrizgavanja greške, pogledajte [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Kontrole po zahtjevu (zaglavlja) — #6023 / #6024 / #6025 / #3470

`auto` combo se može upravljati** po zahtjevu** preko tri zaglavlja, bez mutiranja pohranjene konfiguracije kombinacije. Oni se odnose samo na `auto` strategiju i samo na zahtjev koji ih nosi; sačuvane kombinacije `modePack`/`budgetCap`/`budgetFallback` se koriste kada je zaglavlje odsutno.

| Header                        | Prihvata                                                                                                                                                                                                       | Efekat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | unaprijed postavljeni pseudonim (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) ili naziv sirovog paketa (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Poništava bodovne težine za ovaj zahtjev. `balanced`/`default` forsira zadane težine (bez pakovanja). Nepoznate vrijednosti se zanemaruju (konfiguracija je sačuvana).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `X-OmniRoute-Budget`          | pozitivan broj (maks. USD po zahtjevu)                                                                                                                                                                         | Tvrdi plafon troškova: kandidati čiji procijenjeni trošak ga premašuju filtriraju se prije odabira. Šta se dešava kada** svaki** kandidat ga premašuje kontrolira `X-OmniRoute-Budget-Fallback` ispod.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (zadano, pseudonim: `cheapest-viable`, `soft`) ili `strict` (pseudonim: `block`, `hard`)                                                                                                            | `cheapest`: vraća se na globalno najjeftinijeg kandidata iako i dalje premašuje ograničenje (naslijeđeno ponašanje). `strict`: odbija odabrati — zahtjev ne uspijeva brzo sa `HTTP 402` umjesto tihog prekomjernog trošenja. Nepoznate vrijednosti se zanemaruju.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `X-OmniRoute-Effort`          | `auto` (ostale vrijednosti rezervirane)                                                                                                                                                                        | Na OpenAI ciljevima Završetaka ćaskanja, gateway razrješava `auto` u `low`, `medium` ili `high` iz posljednje korisničke poruke, dužine konteksta i rezultata alata prije trenutnog skretanja. Ignoriše događaje nakon posljednje korisničke poruke kako bi napor bio stabilan u petlji alata. Eksplicitne kontrole klijenta imaju prednost. `reasoning` objekat koji sadrži samo logički `exclude` kontroliše vidljivost, tako da svaki kombinovani cilj i dalje može da primeni svoj napor. Gateway čuva `exclude` i dodaje `reasoning.effort` na ciljeve koji prihvaćaju taj objekt. Zaglavlje nema efekta na Claude ili Gemini ciljeve (pogledajte `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Na primjer, sa `reasoning: {"exclude": true}`, primarni `-medium` i rezervni `-xhigh` zahtijevaju skriveno rezonovanje, ali koriste različite razine napora. Slanje `reasoning: {"exclude": true, "effort": "low"}` zadržava `low` u oba pokušaja. Sama zastavica vidljivosti nikada ne uključuje zahtjev za prilagođavanje. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Rezolucija je čista funkcija (`open-sse/services/autoCombo/requestControls.ts`); riješene vrijednosti hrane postojeće `config.modePack` / `config.budgetCap` / `config.budgetFallback` ulaze motora. Pohranjeni `config.budgetFallback` kombinacije ("strogi" | "najjeftiniji") postavlja trajnu politiku; zaglavlje ga nadjačava za jedan zahtjev.

Za blagi budžet, isti skup kvalifikovanih modela koristi se za početni izbor i ponovne pokušaje, bez obzira na strategiju rutera. Ako barem jedan model odgovara, neuspjeli pokušaj ne pada na modele čija procijenjena cijena premašuje plafon. Ako nijedan od početnih kandidata ne odgovara, samo model(i) s najnižom procjenom ostaju u početnom redoslijedu ponovnog pokušaja. Inače prihvatljivi oporavak iste porodice i dalje može koristiti brata ili sestru koji nije naveden u kombinaciji, ali samo s poznatom procjenom unutar gornje granice (ili ne višom od najniže procjene kada se primjenjuje meka rezerva). Uz strogi budžet, oporavak također mora imati poznatu procjenu unutar gornje granice.

## Sve strategije rutiranja

OmniRoute combo engine podržava** 22 strategije rutiranja** (deklarirano u `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Sam Auto Combo motor je izložen pod `auto` strategijom; ostali su dostupni za trajne kombinacije.

| Strategija          | Opis                                                                                                                                                                                                                                                                                                                                                                                              |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `priority`          | Uređena lista prvog cilja s eksplicitnim prioritetom                                                                                                                                                                                                                                                                                                                                              |
| `weighted`          | Proporcionalno nasumično izvlačenje po zahtjevu prema ciljnoj težini; ostali ciljevi postaju rezervni (vidi dolje)                                                                                                                                                                                                                                                                                |
| `round-robin`       | Prolazite kroz ciljeve redom, u lepljivim serijama (3 uspjeha po meti prema zadanim postavkama; pogledajte dolje)                                                                                                                                                                                                                                                                                 |
| `context-relay`     | Prioritetni redoslijed plus sažetak primopredaje kada se razgovor premjesti na drugi račun                                                                                                                                                                                                                                                                                                        |
| `fill-first`        | Popunite kvotu svakog cilja prije nego što pređete na sljedeći                                                                                                                                                                                                                                                                                                                                    |
| `p2c`               | Probajte dvije mete i preferirajte zdraviju, bržu                                                                                                                                                                                                                                                                                                                                                 |
| `random`            | Fresh Fisher-Yates shuffle po zahtjevu; uzastopni zahtjevi mogu započeti na istom cilju                                                                                                                                                                                                                                                                                                           |
| `least-used`        | Odaberite cilj s najmanje zabilježenih zahtjeva u ovoj kombinaciji (po modelu + računa)                                                                                                                                                                                                                                                                                                           |
| `cost-optimized`    | Prvo isprobajte najnižu katalošku cijenu input-tokena; nepoznate cijene idu zadnje (ne konačan trošak zahtjeva)                                                                                                                                                                                                                                                                                   |
| `reset-aware` ⭐    | Bodovanje preostale sesije i sedmične kvote plus hitnost resetovanja; bliske veze rotiraju                                                                                                                                                                                                                                                                                                        |
| `reset-window`      | Dajte prednost ciljevima čiji se prozor kvote resetuje prije                                                                                                                                                                                                                                                                                                                                      |
| `expiry-first`      | Potrošite račun čija bi kvota inače istekla neiskorišten prvi — prvi ide najveći ostatak s najbližim rokom za ponovno postavljanje                                                                                                                                                                                                                                                                |
| `headroom`          | Odaberite cilj s najvećim brojem preostalih kvota                                                                                                                                                                                                                                                                                                                                                 |
| `quota-weighted`    | Distribuirati zahtjeve prema dostupnosti kvote i opterećenju u letu; sačuvati afinitet sesije                                                                                                                                                                                                                                                                                                     |
| `strict-random`     | Promiješani špil po kombinaciji: svaka meta se koristi jednom prije ponovnog mijenjanja; posljednji u jednom ciklusu nikada ne počinje sljedeći                                                                                                                                                                                                                                                   |
| `auto`              | Koristite Auto Combo bodovanje (16 faktora) —** preporučeno**                                                                                                                                                                                                                                                                                                                                     |
| `lkgp`              | Last-Known-Good Path (zakači posljednjeg uspješnog provajdera, a zatim se vraća na pravila)                                                                                                                                                                                                                                                                                                       |
| `context-optimized` | Prvo isprobajte najveći poznati prozor konteksta (riješene granice mogućnosti modela)                                                                                                                                                                                                                                                                                                             |
| `cache-optimized`   | Preferirajte odgovarajuću vezu koja će vjerovatno držati prefiks prompta u kešu (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                         |
| `fusion` 🧬         | Razdvojite se na panel modela paralelno, a zatim sintetizirajte jedan odgovor preko sudije (pogledajte dolje)                                                                                                                                                                                                                                                                                     |
| `pipeline`          | Pokreni ciljeve sekvencijalno, povezujući izlaz svakog koraka u ulaz sljedećeg koraka; vraća se samo konačni odgovor (#6396)                                                                                                                                                                                                                                                                      |
| `jev`               | Lista preferencija rangiranih korisnika; Jev priznaje koji unosi se kandiduju za ovaj zahtev. Pobjednik prvi, ostali čuvaju narudžbu. Plaćeno: poziva se samo kada je `COMBO_JEV_STRATEGY_ENABLED` uključen (podrazumevano isključeno); svaki poziv šalje ograničeni izvod, ili upit za pretraživanje ili stranicu URL, na api.typesafe.ai. Vraća se na vašu narudžbu kada nije dostupan (#15276) |

⭐ = Novo u v3.8.0 · 🧬 = Novo u v3.8.36

`jev` strategija obavlja plaćene TypeSafe pozive samo kada je `COMBO_JEV_STRATEGY_ENABLED` omogućen. Pohranjeni TypeSafe ključ ga sam po sebi ne omogućava. Sa isključenom zastavicom, kombinacija zadržava nalog operatera bez upućivanja tog poziva (`open-sse/services/combo/jevAsk.ts`). Kada OmniRoute ne pronađe korisnički tekst za slanje, kombinacija takođe zadržava taj redosled bez poziva. Čita samo `messages`, `input` i `prompt`, tako da ovo pokriva ponovno rangiranje, zahtjev za ugrađivanje čiji je `input` lista, sliku u razgovoru bez teksta i pretragu ili preuzimanje stranice u kombinaciji koja je odabrala `jev` samo za ćaskanje.

Kombinacija također može odabrati `jev` za svoju `search` ili `web-fetch` rutu. Ta ruta šalje upit za pretraživanje ili stranicu URL na api.typesafe.ai, nikada rezultate ili tekst stranice. URL ide bez svojih korisničkih informacija, njegovog fragmenta i parametara upita koji nisu na listi dozvoljenih u `open-sse/services/combo/jevWebCapabilities.ts`; njegov put se šalje takav kakav jeste. Provajder kojeg Jev odabere pokreće prvi, a svaki drugi cilj ostaje u vašoj narudžbi kao rezervni.

### Kompatibilnost prioritetnog naloga i zahtjeva

`priority` počinje redoslijedom sačuvanim u kombinaciji. To je osnovna linija, a ne obećanje da će prvi konfigurirani cilj biti pokušan za svaki zahtjev.

Na primjer, kratki zahtjev može zadržati sačuvanu narudžbu, dok dugi zahtjev može prvo isprobati niže rangirani model. Ako se procijeni da zahtjev premašuje poznato ograničenje konteksta cilja i ostane više kandidata, filter kompatibilnosti može promovirati ciljeve koji izgledaju kao da odgovaraju. Procjena može uključivati i ulazni i traženi izlazni budžet. Promovirani ciljevi zadržavaju svoj sačuvani redoslijed, a ciljevi s nedovoljno veličinom ili nepoznatim kontekstnim prozorom ih prate, također u spremljenom redoslijedu. Mali ili nepoznati kontekstni prozor sam po sebi nije teško isključenje. Jedan slučaj još uvijek mijenja redoslijed ciljeva prilagođavanja: kada je procjena iznad ručnog poništavanja konteksta, ali ne više od pet puta, prvo idu ciljevi prilagođavanja sa pohranjenim nadjačavanjem, zatim taj cilj ručnog nadjačavanja, a zatim ciljevi prilagođavanja čije ograničenje dolazi samo iz kataloga. Pohranjeno poništavanje može doći iz automatskog otkrivanja modela kao i iz uređivanja operatora.

Kombinovana opcija `demoteZeroOutputHeadroom`, podrazumevano isključena, dozvoljava da traženi izlaz takođe promeni redosled. Kada je uključen, kada zahtjev traži obrazloženje i poznati izlazni plafon ciljnog cilja za obrazloženje je jednak `max_tokens`, kasniji ciljevi sa poznatim većim limitom se isprobavaju prije njega, jer razmišljanje može koristiti cijeli budžet prije nego što odgovor počne. Uključite ga u naprednim postavkama kombinacije ("Prvo isprobajte modele s više izlazne prostorije") ili je postavite u `config` kombinacije. Globalna kombinacija podrazumevana i provajder nadjačava to odbija.

Opcija mijenja samo redoslijed. Nikada ne podiže `max_tokens` klijenta, tako da sam po sebi šalje istu vrijednost cilju sa većim plafonom (`open-sse/services/reasoningTokenBuffer.ts`). Veći plafon se koristi u dva slučaja:

- Zahtjev u OpenAI formatu ide do cilja u formatu Claude sa proračunom za numeričko razmišljanje. Prevoditelj dodaje taj budžet u `max_tokens`, do gornje granice cilja (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` je postavljen iznad tražene vrijednosti. OmniRoute zatim podiže `max_tokens` do tog poda, do plafona mete.

Pet stvari ograničavaju promjenu:

- Cilj postavljen da napreduje samo po iscrpljenju kvote zadržava svoje mjesto i nijedan kasniji cilj se ne pomiče ispred njega.
- U `weighted` kombinaciji, meta čiji korak ima težinu `0` nikada se ne kreće naprijed. Ostaje rezervni.
- Cilj sa nepoznatim kontekstnim prozorom nikada ne prolazi kroz onaj za koji se zna da odgovara.
- Nijedan cilj se ne pomiče iz jedne kontekstne grupe u drugu. Kada se procijeni da zahtjev premašuje poznato ograničenje konteksta cilja, ciljevi uklapanja sa pohranjenim kontekstom nadjačavaju grupu koja ostaje ispred onih samo u katalogu, čak i bez izlazne prostorije. `priority` i `auto` dijele grupe samo kada je procjena iznad ručnog zaobilaženja konteksta, ali ne više od pet puta (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` čuva sačuvanu narudžbu.

Opcija nema efekta u `round-robin`, `jev`, `fusion` i `pipeline` kombinacijama. Također ne mijenja redoslijed unosa kombinacije koja pokreće ugniježđenu kombinaciju sa `nestedComboMode: "execute"`; ugniježđena kombinacija slijedi vlastitu postavku. U strategijama kao što su `cost-optimized`, `least-used` i `random`, afinitet prompt-cache-a se pokreće kasnije i može ponovo poređati ciljeve. U `context-relay` to se dešava samo kada klijent pošalje `prompt_cache_key`, na najvišem nivou ili u `metadata` (`open-sse/services/combo/targetResolution.ts`).

Odvojeno, ako je `evalRouting` omogućen, prihvatljivi rezultati nedavne evaluacije mogu promijeniti redoslijed ciljeva prije nego što se pokrene filter kompatibilnosti.

Kada istražujete promjenu redoslijeda, uporedite pokušane ciljeve za stvarni zahtjev sa sačuvanom listom. Provjerite rutiranje vođeno evalom, kao i kontekstne prozore ciljeva i zaobilaženja. `Trying model N/M` dnevnik daje poziciju u redoslijedu pokušaja zahtjeva, a ne konfigurirani slot. Alat MCP `omniroute_simulate_route` izvještava o rezervnom stablu sa konfigurirane liste. Prihvata procjenu tokena za izračun troškova, a ne tijelo zahtjeva i ne pokreće filter kompatibilnosti zahtjeva uživo. Kratka sonda ili simulacija stoga mogu pokazati drugačiji redoslijed od dugog zahtjeva.

### `weighted` semantika

`weighted` je a** proporcionalno nasumično izvlačenje po zahtjevu** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), a ne ekvilajzer:

- Svaki zahtjev izvlači** jedan** korak sa vjerovatnoćom `weight / totalWeight`; preostali koraci su poređani po opadajućoj težini kao rezervni lanac za taj zahtjev.
- Korak čija je težina `0` (ili nedostaje) je** nikad nacrtana** dok svaki drugi korak ima težinu > 0 — on može poslužiti samo kao rezerva nakon što nacrtani korak ne uspije. Samo kada** sve** težine su 0 da li selekcija postaje uniformna.
- Koraci čiji su svi ciljevi nedostupni prekidač — provajdera `OPEN`, hlađenje veze, zaključavanje modela — uklanjaju se iz izvlačenja prije nego što se to dogodi (`open-sse/services/combo/targetResolution.ts`), tako da jedan zdrav korak može privremeno pobijediti svaki zahtjev.
- `stickyWeightedLimit` (kombinovana konfiguracija, podrazumevani `1` = isključen) zakači izvučeni korak za toliko uzastopnih uspeha pre ponovnog crtanja.

Za strogu rotaciju koristite `round-robin`; jednake težine na `weighted` daju statističku — a ne strogu — ravnotežu.

### Agentski način rada

`pipeline` kombinacija sa najmanje dva modela može se odlučiti za planner/executor rutiranje sa `config.agenticOrchestration.enabled`. Prvi cilj posjeduje planiranje i konačne odgovore; drugi cilj emituje pozive alata koji su izvorni klijentu. OmniRoute otkriva nastavke rezultata alata iz protokola zahtjeva, pita planera da li je potrebna još jedna runda alata i dinamički čini izvršioca ili planera posljednjim korakom okrenutim prema klijentu.

Opciono `config.agenticOrchestration.contextCompaction` primjenjuje poseban proračun korisnog opterećenja prije svakog slanja planera ili izvršitelja. Omogućite to eksplicitno:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Ovo su serijalizirani budžeti JSON znakova koje bira operater, a ne kontekstni prozori tokena ili zajamčena ograničenja uzvodne struje. Tačan model IDs nadjačava zadani. Iznad praga, sabijanje uklanja identične definicije alata, obrezuje dokaze prevelikog alata sa sažetkom i uklanja stare kompletne grupe istorije prema ciljnom omjeru. Zadržava system/developer instrukcije, posljednji korisnički zahtjev, posljednju rundu alata uključujući paralelni calls/results i Gemini vodeću instrukciju rutiranja. Instrukcije najvišeg nivoa i postavke alata su sačuvane. Oznaka propusta bilježi uklonjenu historiju; ovo je determinističko skraćivanje, a ne semantički sažetak. Ako zakačeni kontekst i dalje premašuje budžet, zahtjev vraća 413 prije kontaktiranja modela. Kada je zbijanje onemogućeno ili ispod praga, zahtjev prolazi kroz nepromijenjen.

Na nastavkama rezultata alata, OmniRoute također zaustavlja izvršenje kada dvije uzastopne završene runde ponavljaju iste pozive alata sa nepromijenjenim rezultatima, ili kada svaki eksplicitno označen rezultat u dvije uzastopne runde nije uspio. Promijenjeni rezultati dozvoljavaju ponovljene pozive (na primjer, anketiranje). Zaštitnik se resetuje na novi zahtev korisnika, grupiše paralelne pozive u jednu rundu i podržava Anthropic, dovršavanja razgovora, odgovore i Gemini istorije. Planer prima razlog i posjeduje konačni odgovor čak i ako zatraži još jednu rundu alata.

Dodatni modeli nakon drugog cilja su naređeni izvršiocima rezervnih kopija. Neuspeli HTTP odgovor ili izuzetak transporta napreduje do sledećeg izvršioca, noseći istu odluku planera i izvorne alate, ali sopstveni korak tog izvršioca i rešenu vezu. Prvi uspješan odgovor se vraća nepromijenjen, uključujući SSE streaming; neuspjesi nakon uspješnog pokretanja prijenosa ne mogu se ponoviti ovdje. Ako svi izvršioci ne uspiju, vraća se zadnji neuspjeh. Klijent prekida slanje zaustavljanja.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Izvršilac može emitovati više nezavisnih poziva u jednom odgovoru. Zavisni pozivi se obrađuju u kasnijim zaokretima alata-rezultata klijenta, pri čemu planer pregleda svaki rezultat. `maxToolRounds` podrazumevano je `8` i prihvata `1`–`32`; kada se postigne, planer mora dati najbolji dostupni konačni odgovor. Odluke internog planera se čuvaju u međuspremniku, dok odabrani odgovor okrenut klijentu čuva originalnu preferenciju striminga.

### `round-robin` sticky batch i proširenje naloga

Round-robin je grupni, a ne jedan zahtjev po koraku:

- `stickyRoundRobinLimit` (kombo konfiguracija, zatim `comboStickyRoundRobinLimit`, zatim `settings.stickyRoundRobinLimit`, default** 3** ) zadržava isti cilj za toliko uzastopnih uspjeha prije rotacije. Postavite kombo nadjačavanje na `1` za rotaciju jednog zahtjeva. Kombinovani uređivač prikazuje efektivnu vrijednost i iz kojeg sloja dolazi.
- `connectionAwareExpansion` (kombinovana konfiguracija, zatim podešavanja, podrazumevano** false** ) proširuje svaki korak na nivou dobavljača u ciljeve po nalogu prije rotacije. Strategije grupe B (prioritetne, ponderisane, round-robin, nasumične, p2c, najmanje korišćene, optimizovane za troškove, lkgp, prvo popunjavanje, strogo nasumične, optimizovane za kontekst, optimizovane za predmemoriju, relej konteksta, fuzija, cevovod, jev) zadržavaju prikaz na nivou dobavljača dok se ovo ne uključi. Kombinovani uređivač izlaže nasleđivanje / uključivanje / isključivanje; inherit koristi globalno zadano (isključeno).
- Prompt-cache lokalno usmjeravanje (`promptCacheAffinityEnabled`, default** istina** ) preuređuje zakačene veze tako da odgovarajući ključevi keša ostaju na jednom računu. Ima prednost u odnosu na kružnu i ponderisanu rotaciju kroz zakačene korake po računu. Isključite ga pod Settings → Combo defaults ako vam je potrebna stroga rotacija. Ne postoji per-combo nadjačavanje.

Radije za rotaciju više naloga na jednom modelu** jedan korak dinamičkog računa** (prazno `connectionId`, cijeli bazen) sa ljepljivim limitom `1`, a ne sa tri pričvršćena `connectionId` s. Zakačeni koraci plus afinitet se skupljaju na isti račun čak i dok RR brojač napreduje.

### Zadržavanje obrazloženja (uključivanje)

Prema zadanim postavkama, kombinacija urezuje cilj za striming u trenutku kada njegov prvi događaj nosi obrazloženje. Cilj koji neko vrijeme razmišlja, a zatim se isječe, već je urezao stream, tako da kombinacija ne može propasti. Zadržavanje zatvara taj jaz za kombinacije koje to traže:

- Potrebna mu je zastavica funkcije `COMBO_REASONING_HOLDBACK_ENABLED` (podrazumevano** off** ) i `retainReasoningBeforeAnswer: true` u kombinacijama** vlastiti** config. Postavke → Combo zadane postavke to nikada ne odobravaju.
- Opseg: zahtjev za striming, sa jednim izborom Završetaka ćaskanja s istorijom u obliku običnog teksta (bez alata, rezultata alata ili medija), bez vezane sesije ili zakačenog modela i uzastopno slanje (bez hedžinga, bez zaštićenog cilja prioriteta). Sve ostalo zadržava današnje ponašanje. Pokreće se unutar kapije prvog izlaza po cilju, tako da mu je također potrebno vremensko ograničenje za cilj iznad `0`: sa isključenim timeoutom, zadržavanje se ne primjenjuje (razmišljanje teče kao i obično) i pokretač bilježi upozorenje koje imenuje cilj.
- Dok cilj šalje samo obrazloženje, događaje uloge ili komentare, stream se održava. Prvi token odgovora, poziv alata, odbijanje, razlog završetka ili neprepoznati okvir ga urezuju i svaki zadržani bajt stiže do klijenta jednom, po redu. Najviše** 64 KiB** se održava, a ciljni preostali budžet za prvi učinak i dalje se primjenjuje.
- Ako je cilj prekinut, istekne ili premaši ograničenje tokom razmišljanja, kombinacija se pomiče na sljedeću metu. Isto se dešava kada se krug zatvori na izlaznoj granici (`finish_reason` `length`, ili sirovi `max_tokens`) samo nakon rezonovanja: ništa od tog cilja ne stiže do klijenta, a kada nijedan kasniji cilj ne odgovori, kombinacija vraća svoju agregiranu `502` grešku. Samo rez ili timeout ostavljaju propuh; overflow i izlazno ograničenje nikada ne prosljeđuje jedan. Nacrt se prosljeđuje samo cilju čiji je provajder naveden u `reasoningCheckpointProviders` kombinacije, citiran kao nepouzdani JSON podaci u vodećoj sistemskoj poruci sa redigovanim nizovima u obliku vjerodajnice. Cilj koji nije naveden, ili zahtjev koji bi mogao pozvati alate, dobiva originalno tijelo. Potpisano, šifrirano ili skriveno obrazloženje nikada nije dio nacrta.
- Nacrt ostaje u memoriji samo za zahtjev. Nikada se ne evidentira, a otprema koja ga prosljeđuje se rukuje kao zahtjev bez evidencije: bez evidencije poziva, hvatanja cjevovoda ili zadržanog tereta zahtjeva zadržava tijelo koje ga nosi (brojači korištenja i rezultati se i dalje bilježe).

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

### Nastavak isječenog toka (uključite se)

Gornji zastoj se bavi rezom tokom rasuđivanja. Rez nakon što je dio odgovora stigao do klijenta je drugačiji slučaj: kombinacija ga može nastaviti na sljedećoj meti.

- Potrebna mu je zastavica funkcije `COMBO_STREAM_CHECKPOINT_ENABLED` (podrazumevano** off** ), `resumeStreamFromCheckpoint: true` u kombinacijama** vlastiti** config i neprazan `reasoningCheckpointProviders`; samo kasniji cilj navedenog provajdera može preuzeti. Ne treba `retainReasoningBeforeAnswer`.
- Opseg je isti kao i zadržavanje (striming, dovršavanje ćaskanja sa jednim izborom, istorija otvorenog teksta, bez vezanih sesija ili zakačenog modela, sekvencijalno slanje).
- Jedna zamjena po rezu, dozvoljena normalnim vratima, koristeći jedan utor `maxGlobalAttempts`. Mora odjeknuti tačno sidro iz dostavljenog teksta; klijent tada prima samo ono što slijedi. Bez odgovarajućeg sidra, ili u slučaju bilo kakvog kvara, klijent zadržava svoj prefiks i dobiva originalni kvar.

Detalji, ograničenja i prednost nad nastavkom istog cilja: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

## Virtualna tvornica Auto-Combo

Motor Auto Combo ne zahtijeva unaprijed definirane kombinacije. Umjesto toga, `open-sse/services/autoCombo/virtualFactory.ts` gradi kandidate u hodu:

1. Povlači `getProviderConnections({ isActive: true })` (sve omogućene veze)
2. Filtrira prema onima s važećim vjerodajnicama (API ključ ili OAuth token koji nije istekao putem `hasUsableOAuthToken()`)
3. Unakrsne reference sa `getProviderRegistry()` za dostupnost modela + cijene
4. Za svaki tuple `(provider, model, connection)`, gradi `VirtualAutoComboCandidate`
5. Bira `connection.defaultModel` (ili prvi model registra) kao cilj otpreme
6. Boduje svakog kandidata koristeći `scorePool()` od 16 faktora i paket težine varijante
7. Vraća rezultirajuću `AutoComboConfig` u memoriji za `handleComboChat()` — nikad nije postojao na DB

Ovo znači** dodavanje novog provajdera sa uključenim `auto/*` automatski proširuje skup kandidata** — nije potrebno ručno kombinovano uređivanje. Virtuelna kombinacija se ponovo gradi po zahtjevu, tako da se novododane ili novo-zdrave veze odmah preuzimaju.

Graditelj kandidata ponovo koristi dekodirane sinkronizirane i prilagođene redove kataloga samo kada je trenutna vrijednost SQLite nepromijenjena. Ne kešira skup kandidata, tako da se uređivanja i uklanjanja kataloga odražavaju na sljedećoj verziji.

## Samooporavak

- **Privremeno isključivanje**: Rezultat < 0.2 → isključeno na 5 min (progresivno odgađanje, maksimalno 30 min)
- **Uvažavanje prekidača kola**: OPEN → automatski isključeno; HALF_OPEN → probni zahtjevi
- **Režim incidenta**: >50% OPEN → onemogući istraživanje, maksimalno poveća stabilnost
- **Oporavak nakon perioda čekanja**: Nakon isključivanja, prvi zahtjev je „probni” sa skraćenim vremenom čekanja

## Bandit Exploration

5% zahtjeva (podesivo) se usmjerava na slučajne provajdere radi istraživanja. Onemogućeno u režimu incidenta.

Konverzacija koja već ima upotrebljiv nalog ne učestvuje u nasumičnom izvlačenju: ni istraživanje ni rotacija između bliskih rezultata ga ne pomeraju, jer pomeranje košta uzvodni keš prompta. Ostaje na modelu na kojem je otvoren čak i kada je dostupan jeftiniji: cjenovna prednost drugog modela se ne računa za njegovo pomicanje, a viša cijena se i dalje računa u odnosu na taj model. Mijenja model kada je rezultat drugog kandidata barem 0,1 veći bez te prednosti (na primjer, oba su izmjerena, a drugi je mnogo brži), kada je njegov model iznad budžeta zahtjeva, ili kada je njegov račun pauziran, izvan kvote ili izvan liste API ključa. Model bez izmjerene latencije se boduje sa pretpostavljenom; kada se pretpostavi bilo koja strana tog poređenja, drugi model se ne računa kao brži od onog koji se koristi. Novi razgovori i dalje učestvuju, kao i svaki zahtjev kada je `disableSessionStickiness` uključen. Ovo se odnosi na `rules` i `score` rutere.

## API

Postoji** nema namjenske krajnje `POST /api/combos/auto`** — Auto-Combo se troši na dva načina:

1. **Zero-config (preporučeno):** Pošaljite bilo koji zahtjev za završetak razgovora sa `model: "auto"` ili `model: "auto/<variant>"`. Virtuelna fabrika pravi kombinaciju po zahtevu — bez postojanosti, nema potrebe za API pozivima.

2. **Trajna kombinacija sa `strategy: "auto"`:** Napravite redovnu kombinaciju preko `POST /api/combos` i postavite `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Koristi se isti motor za bodovanje; kombinacija je pohranjena u `combos` i ID.

Za otkrivanje, `GET /api/combos/auto` navodi svaku varijantu sa svojim riješenim skupom kandidata plus `context_length` / `max_output_tokens` — MAX preko prozora grupe kandidata. Klijenti (npr. dodatak za opencode) moraju reklamirati ove vrijednosti umjesto `0`: nulti kontekst u potpunosti onemogućuje automatsko sažimanje otvorenog koda, puštajući sesije da rastu sve dok čišćenje historije gatewaya ne uništi kontekst. MAX je siguran za reklamiranje jer predfilter konteksta auto-kombo usmjerava prevelike zahtjeve kandidatima s velikim prozorima.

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

Trajne `strategy: "auto"` kombinacije mogu postaviti `config.routerStrategy` (ili naslijeđeni `config.auto.routerStrategy`) na jedno od:

- `rules` — zadano ponderirano bodovanje
- `score` — bira najviši konfigurisani ponderisani rezultat. Tačne veze čuvaju konfigurisani redosled kandidata; postojeći `explorationRate` uzorci iz pune rangirane grupe. Razgovor koji je u toku ostaje na svom modelu osim ako drugi ne postigne barem 0,1 više bez računanja niže cijene.
- `cost` / `eco` — najjeftiniji zdrav provajder
- `latency` / `fast` — najniža p95 latencija sa kaznom pouzdanosti
- `sla-aware` / `sla` — preferiraju kandidate koji zadovoljavaju p95 kašnjenje, stopu greške i opcionu cijenu SLOs
- `lkgp` — prvi poznati dobar provajder
- `nadir` — pitajte [Nadirovu](https://getnadir.com) odluku API koji model u bazenu je potreban; opt-in, fail-open za `rules`
- `decision` — pitajte konfigurirani odlučivač (TypeSafe System One, vaša vlastita odluka URL ili jedan od vlastitih modela kombinacije) koji model u grupi odgovara zahtjevu; iza zastave `COMBO_DECISION_ROUTER_ENABLED` default-off, neuspješno otvaranje za `rules`

### Detaljne strategije rutera

Auto-combo motor izlaže 7 priključnih**RouterStrategy** implementacije koje možete zamijeniti putem `config.routerStrategy` (ili naslijeđenog `config.auto.routerStrategy`). Svaka strategija bira jednog provajdera iz grupe kandidata, dajući `RoutingContext` (tip zadatka, tool/vision nagoveštaji, procena tokena, opciona SLA politika, opcioni poslednji poznati-dobri provajder).

#### 1. `rules` (podrazumevano) — 16-faktorski ponderisano bodovanje

Omotava postojeći mehanizam za bodovanje. Filtrira kandidate za `OPEN` prekidače, zatim pokreće `scorePool()` s trenutnim tipom zadatka i `getTaskFitness()`, birajući provajdera s najboljim rezultatom.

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

**Kada koristiti** : Podrazumevano. Koristite kada želite uravnotežen kompromis za sve signale.

**Alias** : `rules` (bez pseudonima)

---

#### 2. `cost` / `eco` — najjeftiniji zdrav provajder

Sortira grupu kandidata po `costPer1MTokens` (uzlazno) i bira najjeftinije. Prvo filtrira `OPEN` kandidate.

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

**Kada koristiti** : Radna opterećenja osjetljiva na troškove, grupna obrada ili poslovi u pozadini.

**Aliasi** : `cost`, `eco`

---

#### 3. `latency` / `fast` — najniža latencija p95 sa kaznom pouzdanosti

Sortiraj prema `p95LatencyMs + (errorRate * 1000)`. Kazna za stopu greške osigurava da su nepouzdani provajderi niže rangirani čak i ako je njihova nominalna latencija mala.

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

**Kada koristiti** : Radna opterećenja osjetljiva na kašnjenje kao što su ćaskanje u realnom vremenu, autodovršavanje ili interaktivni pomoćnici za kodiranje.

**Aliasi** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO usklađenost

Boduje svakog kandidata po tome koliko dobro zadovoljava konfigurisanu SLO politiku:

| Faktor               | Težina | Formula                                                |
| -------------------- | ------ | ------------------------------------------------------ |
| Rezultat kašnjenja   | 35%    | `threshold / max(value, ε)`                            |
| Rezultat greške      | 35%    | `threshold / max(value, ε)`                            |
| Zdravstveni rezultat | 15%    | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)      |
| Ocena troškova       | 10%    | `threshold / max(value, ε)` ili inverzno normalizirano |
| Skor stabilnosti     | 5%     | inverzna normalizirana latencija stddev                |

Kada `hardConstraints: true`, kandidati se sortiraju prvenstveno po** rezultat prekršaja** (koliko daleko premašuju bilo koji SLO), zatim prema kompozitnom rezultatu. Inače je to samo kompozitni rezultat.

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

**SLA polja** (podešeno na combo konfiguraciji):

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

**Kada koristiti** : Proizvodna radna opterećenja sa strogim kašnjenjem, stopom grešaka ili budžetima troškova.

**Aliasi** : `sla-aware`, `sla`

---

#### 5. `lkgp` — prvi poznati dobar provajder

Pokušava** posljednji poznati dobar provajder** (ako je postavljeno) prvo, zatim se vraća na `rules` strategiju. Korisno za ljepljivost sesije — isti provajder obrađuje zahtjeve za praćenje u razgovoru.

Kada cijena ima najveću težinu ( `cost-saver` paket ili prilagođene težine koje rade isto), ona boduje modele tog dobavljača i bira najbolji. Brzina se računa samo jednom kada svaki od tih modela ima izmjerenu latenciju. Razgovor ostaje po svom trenutnom modelu osim ako drugi jasno ne pobijedi. Uz bilo koju drugu težinu, odabire prvi model u bazenu.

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

**Kada koristiti** : Višestruki razgovori u kojima želite da isti provajder obrađuje naknadne zahtjeve (npr. za keširanje, kontinuitet konteksta ili konzistentnost cijena).

**Alias** : `lkgp` (bez pseudonima)

---

#### 6. `nadir` — izbor modela koji je svestan brze upotrebe preko Nadira

Svaka gore navedena strategija rangira kandidate po sopstvenoj telemetriji; niko od njih ne čita zahtjev. `nadir` šalje posljednje skretanje korisnika plus ID-ove modela bazena [Nadirovoj](https://getnadir.com) odluci API (`POST /v1/bucket`) i rute do modela koji Nadir odabere iz tog izbornika (`simple` → najjeftiniji model, `complex` → granični). Konekciju koja opslužuje taj model još uvijek bira `rules`, tako da kvota, zdravlje i trošak odlučuju koji račun.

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

`OMNIROUTE_NADIR_API_KEY` i `OMNIROUTE_NADIR_BASE_URL` su env rezervni za dva niza. `baseUrl` je potreban samo za samo-hostovani Nadir (završni `/v1` se toleriše). Pozivi bez ključa dolaze na Nadirov anonimni nivo, koji je ograničen na stopu po IP. Sa ključem ( [kreirajte ga](https://app.getnadir.com/dashboard/api-keys) ), svaka odluka se evidentira na vašoj Nadir kontrolnoj tabli i računa se kao Nadir zahtjev: prvih 50 mjesečno je besplatno, a zatim svaka povlači naknadu po zahtjevu iz unaprijed plaćenog stanja ( [trenutna cijena](https://getnadir.com/pricing) ). Na praznom saldu Nadir odgovara HTTP 402, linija dnevnika nosi svoj `balance_empty` razlog, a kombinovane rute sa `rules` dok ne dopunite. Potpuno podešavanje i verifikacija: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Ono što ostavlja okvir: tekst posljednje korisničke poruke (prvih 16.000 znakova), ID-ovi modela kandidata i `source: "omniroute"` oznaka kanala. Nema sistemskih prompta, istorije, alata ili zaglavlja.

Ponašanje neuspjeha je otvaranje pri kvaru: vremensko ograničenje (podrazumevano 2000 ms), non-2xx, nedostupni host, neispravan odgovor ili odabir izvan spremišta rješava se na `rules` odluku, a razlog ima prefiks `NadirStrategy: fallback (…)`. Nakon neuspjelog poziva, strategija preskače mrežu na 30 s, tako da prekid košta jedan timeout u 30 s, a ne jedan po zahtjevu; nakon 401, 402 ili 403 (loš ključ ili prazan saldo) čeka 5 minuta. Događaji rutiranja prijavljuju `strategy: "nadir"` samo kada je Nadir zaista napravio izbor.

**Kada koristiti** : promet mješovite težine na grupi koja se proteže na nivoe modela (mali, srednji i granični model), gdje je uvijek granica trošak koji želite smanjiti.

**Alias** : `nadir` (bez pseudonima)

---

#### 7. `decision` — pluggable odlučivač bira model

`decision` pita a** odlučujući** koji model u grupi odgovara zahtjevu, zatim sužava skup na taj model i dopušta `rules` da izabere vezu (kvota, zdravlje i trošak i dalje biraju račun). Odlučujući se postavlja u blok odlučivanja kombinacije — `config.decision` kada se ruterska dugmad nalaze na vrhu `config` (ono što kontrolna ploča piše), ili `config.auto.decision` pored `config.auto.routerStrategy`:

| `decider`     | Ko odgovara                                                                                                                | Potrebe                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), zadani model `jev-latest`                               | `typesafe` vezu ili env ključ                  |
| `http`        | vaš vlastiti odluči na `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) ili `"openai-chat"` (završetak razgovora) | `baseUrl` + `model`; ključ opciono             |
| `combo-model` | jedan od modela vašeg provajdera, pozvan u procesu kao sudija za fuziju                                                    | `model` kao `provider/model` (bez kombinacije) |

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

Polja (potvrđena strogom šemom prilikom spremanja i ponovo u vrijeme zahtjeva):

- `decider` — `systemone`, `http` ili `combo-model`.
- `model` — TypeSafe model, model odluke na vašem URL ili `provider/model` poziva kombiniranog modela (do 200 znakova).
- `baseUrl` — samo `http` : `http(s)` URL do 500 znakova, bez vjerodajnica, upita ili fragmenta. URL koji pokazuje na ovaj OmniRoute (loopback + `PORT`) je odbijen.
- `wire` — samo `http` : `systemone` (zadano) ili `openai-chat`.
- `connectionId` — pohranjena veza čiji se ključ koristi (samo unutar dozvoljenih veza pozivajućeg API ključa). Bez toga, `systemone` čita `typesafe` vezu i svaki mrežni odlučivač se vraća na `OMNIROUTE_DECISION_API_KEY`. Ne postoji polje `apiKey` : ključ se nikada ne pohranjuje u kombinaciji.
- `timeoutMs` — cijeli broj, 100–5000, zadano 2000.
- `minConfidence` — 0–1; odgovor sa nižom pouzdanošću se vraća na `rules` (odlučivač koji prijavljuje nepouzdanje računa se kao 0).
- `descriptions` — do 50 unosa (ključ do 300, tekst do 1000 znakova), unesenih po ID-u modela ili `provider/model`; nepostavljeni unosi dobijaju generisani opis ranga troškova.

**Zastava.** `COMBO_DECISION_ROUTER_ENABLED` (podrazumevano `false`) otvara svakog odlučujućeg. Dok je isključena, `decision` kombinacija ne čita akreditive, ne upućuje pozive i usmjerava sa `rules`; dnevnik kaže `fallback (disabled)`. Pohranjeni ključ ga nikada ne uključuje. Kombinacije bez bloka odlučivanja uopće nisu pogođene.

**Šta ostavlja kutiju.** Samo tekst posljednje korisničke poruke (do 8000 znakova; chat/Claude `messages` ili Odgovori `input`) i meni ID-ova modela sa njihovim opisima. Nikada sistemski prompt, odgovori `instructions`, alati, istorija, zaglavlja ili podaci o nalogu. Mrežni pozivi prolaze kroz odlaznu zaštitu provajdera bez ponovnih pokušaja, bez preusmjeravanja i ograničenja odgovora od 64 KB. `combo-model` poziv je ne-streaming, bez alata, `temperature: 0`, sa budžetom od 256 tokena; odluka započeta unutar poziva za odlučivanje je odbijena.

**Ponašanje kod neuspjeha** je otvoren za grešku: svaki neuspjeh rješava se odlukom `rules`, a razlog glasi `decision(<decider>): fallback (<reason>)`, sa `<reason>` jednim od `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion` ili `low_confidence`, `single_option` `no_user_text` Nakon isteka vremena, HTTP greške ili mrežne greške krajnja tačka se preskače na 30 s. Uspješan odabir glasi `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Nijedan URL, ključ, prompt ili uzvodno tijelo ne dopire do dnevnika.

Kombinovani graditelj prikazuje ova polja kada je strategija rutera `decision`, sa generisanim opisima kao čuvarima mesta i** Odluka o testiranju** dugme koje poziva `POST /api/combos/decision-preview` jednom sa nesačuvanim postavkama (ista oznaka).

**Kada koristiti** : promet mješovite težine gdje želite da se nivo po zahtjevu odabere od strane klasifikatora koji odaberete, a ne posebno Nadira.

**Alias** : `decision` (bez pseudonima)

---

### Prilagođene strategije rutera

Možete registrirati vlastitu implementaciju `RouterStrategy` putem javnog API:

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

Zatim ga koristite:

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

| Slučaj upotrebe                 | Strategija  | Razlog                                  |
| ------------------------------- | ----------- | --------------------------------------- |
| Izbalansirano radno opterećenje | `rules`     | Default — uzima u obzir sve faktore     |
| Minimizirajte troškove          | `cost`      | Uvek bira najjeftinije                  |
| Minimizirajte kašnjenje         | `latency`   | Bira najbržeg pouzdanog provajdera      |
| Strogi SLOs                     | `sla-aware` | Filtrira prema p95/error/cost pragovima |
| Chat sa više krugova            | `lkgp`      | Lepljivost sesije                       |
| Mješovita težina                | `nadir`     | Bira nivo modela po upitu               |
| Vlastiti klasifikator           | `decision`  | Vaš odlučivač bira model                |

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

## Prikladnost za zadatke

Više od 30 modela ocijenjeno je kroz 6 vrsta zadataka (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Podržani su zamjenski obrasci (npr. `*-coder` → visoka ocjena za programiranje).

## Auto Variants Recap

`AutoVariant` u `autoPrefix.ts` deklarira** 7 vrijednosti** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together sa golim `auto` (kojim `parseAutoPrefix()` rukuje kao `variant: undefined`) i dva ravna sloja preklapanja `auto/subscription` i `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` u `builtinCatalog.ts`), postoje** 10 ravni model IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Osim toga, `auto/<category>[:<tier>]` i [`auto/<family>[:<tier>]`](#model-families-and-tiers) kompozicije i `auto/best-*` / `auto/pro-*` aliasi u `builtinCatalog.ts` također se rješavaju.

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

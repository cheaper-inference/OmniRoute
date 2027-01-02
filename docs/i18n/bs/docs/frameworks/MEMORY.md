# Memory System (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/MEMORY.md) · 🇪🇹 [am](../../../am/docs/frameworks/MEMORY.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/MEMORY.md) · 🇦🇿 [az](../../../az/docs/frameworks/MEMORY.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/MEMORY.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/MEMORY.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/MEMORY.md) · 🇩🇰 [da](../../../da/docs/frameworks/MEMORY.md) · 🇩🇪 [de](../../../de/docs/frameworks/MEMORY.md) · 🇬🇷 [el](../../../el/docs/frameworks/MEMORY.md) · 🇪🇸 [es](../../../es/docs/frameworks/MEMORY.md) · 🇪🇪 [et](../../../et/docs/frameworks/MEMORY.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/MEMORY.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/MEMORY.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/MEMORY.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/MEMORY.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/MEMORY.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/MEMORY.md) · 🇮🇱 [he](../../../he/docs/frameworks/MEMORY.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/MEMORY.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/MEMORY.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/MEMORY.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/MEMORY.md) · 🇮🇩 [id](../../../id/docs/frameworks/MEMORY.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/MEMORY.md) · 🇮🇹 [it](../../../it/docs/frameworks/MEMORY.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/MEMORY.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/MEMORY.md) · 🇰🇭 [km](../../../km/docs/frameworks/MEMORY.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/MEMORY.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/MEMORY.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/MEMORY.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/MEMORY.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/MEMORY.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/MEMORY.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/MEMORY.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/MEMORY.md) · 🇲🇲 [my](../../../my/docs/frameworks/MEMORY.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/MEMORY.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/MEMORY.md) · 🇳🇴 [no](../../../no/docs/frameworks/MEMORY.md) · 🇮🇳 [or](../../../or/docs/frameworks/MEMORY.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/MEMORY.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/MEMORY.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/MEMORY.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/MEMORY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/MEMORY.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/MEMORY.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/MEMORY.md) · 🇱🇰 [si](../../../si/docs/frameworks/MEMORY.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/MEMORY.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/MEMORY.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/MEMORY.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/MEMORY.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/MEMORY.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/MEMORY.md) · 🇮🇳 [te](../../../te/docs/frameworks/MEMORY.md) · 🇹🇭 [th](../../../th/docs/frameworks/MEMORY.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/MEMORY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/MEMORY.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/MEMORY.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/MEMORY.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/MEMORY.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/MEMORY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/MEMORY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/MEMORY.md)

---

> **Izvor istine:** `src/lib/memory/` i `src/app/api/memory/`

OmniRoute pruža trajnu konverzacijsku memoriju vezanu za API ključ (i
opcionalno ID sesije). Memorija se automatski izdvaja iz LLM odgovora
pomoću laganog podudaranja regex obrazaca i ubacuje u naredne zahtjeve kao
početna sistemska poruka (ili prva korisnička poruka za pružaoce koji
odbijaju sistemsku ulogu).

> **Memorija je podrazumijevano ISKLJUČENA (v3.8.30+).** `DEFAULT_MEMORY_SETTINGS.enabled` je
> sada `false` (`src/lib/memory/settings.ts`). Omogućavanje memorije ubacuje do
> `maxTokens` (~2k) preuzetog konteksta u **svaki** zahtjev za razgovor, što se
> naplaćuje — neočekivan trošak za nove instalacije i klijente koji upravljaju
> vlastitim kontekstom. Eksplicitno je uključite u **Postavke → Memorija** (kartica
> `MemorySkillsTab` prikazuje upozorenje o trošku tokena kada je memorija omogućena).
> Klijent može isključiti memoriju za pojedinačni zahtjev pomoću zaglavlja zahtjeva
> `x-omniroute-no-memory` (`true`/`1`/`yes`) — pogledajte tabelu zaglavlja zahtjeva u
> [API_REFERENCE.md](../reference/API_REFERENCE.md). Zahtjev bez memorije postavlja
> `memoryOwnerId = null`, čime se za taj zahtjev onemogućavaju **i** memorija **i**
> ubacivanje vještina (`open-sse/handlers/chatCore/headers.ts::isNoMemoryRequested`).

Memorija je **ograničena po API ključu**, a ne po korisniku — svaki zahtjev
autentifikovan istim API ključem dijeli isti skup memorije, uz opcionalno
dodatno ograničavanje pomoću `sessionId`.

## Arhitektura

```
Client → /v1/chat/completions (apiKeyInfo resolved upstream)
  → handleChatCore() [open-sse/handlers/chatCore.ts]
    → resolveMemoryOwnerId(apiKeyInfo)        # izvlači id
    → getMemorySettings()                     # keširane postavke
    → shouldInjectMemory(body, {enabled})     # provjera
    → retrieveMemories(apiKeyId, config)      # SQL + FTS5 + opcionalni vektor
    → injectMemory(body, memories, provider)  # sistemska ili korisnička poruka
  → upstream provider call
  → on response: extractFacts(text, apiKeyId, sessionId)  # neblokirajuće
    → setImmediate → createMemory(fact) per match
                   → embed(content) + upsertVector(id, vec)
```

Mjesta poziva za ubacivanje i izvlačenje su povezana u `open-sse/handlers/chatCore.ts` (potražite `retrieveMemories`, `injectMemory` i `extractFacts`).

## Arhitektura mehanizma (razrješenje u 3 nivoa)

Mehanizam memorije razrješava putanju dohvaćanja u vrijeme izvršavanja na osnovu dostupne infrastrukture i postavki. Postoje tri nivoa, primijenjena po prioritetnom redoslijedu:

```
  ┌─────────────────────────────────────────────────────────────┐
  │  NIVO 0 — Ključna riječ (FTS5)                              │
  │  Dostupnost vođena sondom: FTS5 kada ga SQLite build        │
  │  podržava (better-sqlite3 / node:sqlite / bun:sqlite);      │
  │  nedostupno na buildovima bez FTS5 (npr. sql.js/WASM —      │
  │  "no such module: fts5"). Koristi se kada je                │
  │  strategy = "exact" ili kao rezervna opcija; ključna riječ  │
  │  engine-status odražava sondu.                              │
  └──────────────────────────────────┬──────────────────────────┘
                                     │ strategy = semantic|hybrid?
                                     ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  NIVO 1 — Ugrađeni vektor (sqlite-vec)                      │
  │  sqlite-vec v0.1.9 učitan putem db.loadExtension().         │
  │  KNN brute-force nad Float32 vektorima. Aktivan kada:       │
  │   • sqlite-vec loadExtension uspije                         │
  │   • Dostupan je izvor ugradnje (remote | static |           │
  │     transformers) koji može proizvesti Float32Array         │
  │   • vec_memories tabela postoji (kreirana pri prvom ready())│
  └──────────────────────────────────┬──────────────────────────┘
                                     │ qdrant.enabled?
                                     ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  NIVO 2 — Qdrant (opcionalna eksterna vektorska baza)       │
  │  Kada je omogućeno, zamjenjuje sqlite-vec za                │
  │  semantic/hybrid. Zahtijeva pokrenutu Qdrant instancu +     │
  │  konfigurisan host/port.                                    │
  └─────────────────────────────────────────────────────────────┘
```

Degradacija je automatska i transparentna:

- Ako se sqlite-vec ne učita, nivo 1 je nedostupan → vraća se na nivo 0.
- Ako izvor ugradnje vrati grešku, nivo 1 se vraća na nivo 0.
- Ako Qdrant nije ispravan, nivo 2 se vraća na nivo 1 (ili nivo 0 ako je i nivo 1 nedostupan).

## Izvori za embedding

Sloj za embedding (`src/lib/memory/embedding/`) određuje koji izvor koristiti na osnovu `MemorySettingsExtended.embeddingSource`:

| Izvor          | Opis                                                                              | Potreban ključ | Hladni start     |
| -------------- | --------------------------------------------------------------------------------- | -------------- | ---------------- |
| `remote`       | Koristi konfigurisan API za embedding provajdera (OpenAI, Cohere, itd.)           | Da             | Nema             |
| `static`       | Lokalni lookup-table embedding putem `potion-base-8M` (WordPiece + mean pooling)  | Ne             | ~200ms           |
| `transformers` | Lokalna ONNX inferencija putem `@huggingface/transformers` v4, `all-MiniLM-L6-v2` | Ne             | ~3s + ~400MB RAM |
| `auto`         | Runtime rezolucija: remote (ako ključ postoji) → static → transformers → null     | Zavisi         | Zavisi           |

**Redoslijed rezolucije za `auto`:**

1. Pronađi prvog provajdera u `listEmbeddingProviders()` sa `hasKey === true` → `remote`.
2. Ako je `settings.staticEnabled === true` → `static`.
3. Ako je `settings.transformersEnabled === true` → `transformers`.
4. U suprotnom → `null` (degradira na FTS5 pretragu po ključnim riječima).

Keš za embedding (`src/lib/memory/embedding/cache.ts`) koristi in-memory LRU mapu indeksiranu sa `${source}:${model}:${dim}:${sha256(text)}`, ograničenu na `MEMORY_EMBEDDING_CACHE_MAX` unosa (podrazumijevano 1000) sa TTL-om od `MEMORY_EMBEDDING_CACHE_TTL_MS` (podrazumijevano 5 min). Dijeli se između svih pozivaoca po životnom ciklusu procesa.

## Hibridni RRF (k=60)

Kada je `strategy = "hybrid"` i vektorska baza podataka dostupna, preuzimanje koristi Reciprocal Rank Fusion (RRF) za spajanje FTS5 i vektorskih rezultata:

```
RRF(d) = Σ  1 / (k + rank_i(d))      gdje je k = 60 (konfigurisivo putem MEMORY_RRF_K)
          i
```

Konkretno:

1. Pokreni FTS5 pretragu → rangirana lista `R_fts` (pozicija 1..N).
2. Pokreni KNN vektorsku pretragu → rangirana lista `R_vec` (pozicija 1..M).
3. Za svaki jedinstveni `memoryId`:  
   `rrf_score = 1/(60 + fts_rank)` + `1/(60 + vec_rank)` (0 ako nije na listi).
4. Sortiraj po `rrf_score` DESC, primijeni token budget walk.

RRF je poznat kao efikasan bez potrebe za normalizacijom rezultata kroz heterogene sisteme preuzimanja. Podrazumijevana vrijednost `k=60` potiče iz originalnog rada Cormack et al. i dobro funkcioniše za male korpuse (<10k memorija).

## Backfill (lazy + reindex)

Kada se model za embedding promijeni (detektovano putem `embedding_signature`), vektorska baza podataka se ponovo gradi i sve postojeće memorije se označavaju sa `needs_reindex = 1` u tabeli `memories`.

**Lazy backfill**: Pri sljedećem preuzimanju, svaka memorija kojoj nedostaje vektorski unos se embeduje i ubacuje u `vec_memories` prije nego što se pretraga pokrene. Ovo amortizuje trošak backfill-a kroz stvarne zahtjeve bez blokiranja pokretanja.

**Explicit reindex**: Kartica Engine u `/dashboard/memory` pruža dugme "Reindex Now" koje poziva `POST /api/memory/reindex`. Handler poziva `runReindexBatch()` iz `src/lib/memory/reindex.ts`, koji obrađuje do `limit` unosa na čekanju po zahtjevu. Napredak se može provjeriti putem `GET /api/memory/engine-status` (`vectorStore.needsReindex`).

Tabela `memory_vec_meta` (migracija `083_memory_vec.sql`) pohranjuje:

- `active_dim` — trenutna dimenzija vektora (null = još nije kalibrisano).
- `embedding_signature` — `${source}:${model}:${dim}` koji se koristi za detekciju promjena.
- `last_reset_at` — vremenska oznaka posljednjeg potpunog resetovanja.
- `vec_loaded` — 0/1 oznaka da li je sqlite-vec uspješno učitan.

## Proširenje postavki

Devet polja za ugradnju i vektore dostupno je u `MemorySettingsExtended` u
`src/shared/schemas/memory.ts`, a pohranjuju se putem `src/lib/db/settings.ts`:

| Polje                    | Tip                                                | Zadano   | Opis                                                                  |
| ------------------------ | -------------------------------------------------- | -------- | --------------------------------------------------------------------- |
| `embeddingSource`        | `"remote" \| "static" \| "transformers" \| "auto"` | `"auto"` | Izvor ugradnji koji će se koristiti                                   |
| `embeddingProviderModel` | `string \| null`                                   | `null`   | Pružalac/model u formatu `provider/model`                             |
| `customBaseUrl`          | `string \| null`                                   | `null`   | Osnovni URL krajnje tačke kompatibilne s OpenAI-jem, samo za memoriju |
| `customModelId`          | `string \| null`                                   | `null`   | ID modela koji se šalje prilagođenoj krajnjoj tački                   |
| `transformersEnabled`    | `boolean`                                          | `false`  | Dobrovoljno uključivanje za Transformers.js (MiniLM, ~400MB)          |
| `staticEnabled`          | `boolean`                                          | `false`  | Dobrovoljno uključivanje statičkog lokalnog modela potion-base-8M     |
| `rerankEnabled`          | `boolean`                                          | `false`  | Omogućava korak ponovnog rangiranja (dodaje +200-500ms/zahtjev)       |
| `rerankProviderModel`    | `string \| null`                                   | `null`   | Pružalac/model za ponovno rangiranje u formatu `provider/model`       |

`rerankProviderModel` se razrješava putem `POST /v1/rerank` (pozvanog preko povratne petlje), tako da prihvata sve što ta ruta prihvata: odabrani model u oblaku za ponovno rangiranje (`cohere/rerank-v3.5`, `jina-ai/jina-reranker-v3.5`, …) ili čvor pružaoca kompatibilnog s OpenAI-jem u obliku `<node-prefix>/<model>` (npr. `skilled-mini/bge-reranker-v2-m3` za TEI/Infinity instancu). Čvorovi povratne petlje i nazivi hostova navedeni u `OMNIROUTE_LOCAL_PROVIDER_NODE_HOSTS` (npr. naziv Docker/Compose usluge) uvijek ispunjavaju uslove; čvor na drugom hostu (LAN, Tailscale) dodatno zahtijeva funkcijsku zastavicu `RERANK_REMOTE_PROVIDER_NODES` i mora proći pravila za odlazne URL-ove pružaoca — pogledajte [Funkcijske zastavice](../reference/FEATURE_FLAGS.md). Selektor na nadzornoj ploči prikazuje odabrane pružaoce i lokalne čvorove; bilo koji važeći niz `provider/model` može se postaviti direktno putem `PUT /api/settings/memory`.
| `vectorStore` | `"sqlite-vec" \| "qdrant" \| "auto"` | `"auto"` | Vektorska pozadina koja će se koristiti |

Ova polja su dostupna putem `GET /PUT /api/settings/memory` (shema `MemorySettingsExtendedSchema`).

Za izvor `remote`, Memory također prihvata opcionalne postavke `customBaseUrl` i
`customModelId`. Zajedno odabiru krajnju tačku `/embeddings` i model kompatibilne
s OpenAI-jem bez mijenjanja globalnog registra ugradnji. Krajnja tačka se prije
upotrebe normalizira i provjerava prema pravilima za odlazne URL-ove pružaoca:
HTTP(S) je obavezan, ugrađeni podaci za autentifikaciju i nizovi upita se odbijaju,
a adrese metapodataka u oblaku ostaju blokirane. Prazne vrijednosti zadržavaju
odabranog pružaoca iz registra. Greške vraćene nadzornoj ploči se pročišćavaju, a
podaci za autentifikaciju krajnje tačke nikada se ne zapisuju u evidenciju.

> **TODO (D20):** Opseg `global` (dijeljenje memorija među svim API ključevima) nije
> implementiran u ovom izdanju. Zahtijeva promjene sheme i globalnu putanju
> dohvaćanja. Pratiti zasebno.

## Slojevi pohrane

### Primarni: SQLite (`memories` tabela)

Kreirano migracijom `015_create_memories.sql`:

| Kolona                      | Tip                | Napomene                                                                                           |
| --------------------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `id`                        | `TEXT PRIMARY KEY` | UUID generisan putem `crypto.randomUUID()`                                                         |
| `api_key_id`                | `TEXT NOT NULL`    | API ključ kojem pripada                                                                            |
| `session_id`                | `TEXT`             | Opcionalni opseg po razgovoru                                                                      |
| `type`                      | `TEXT NOT NULL`    | Jedna od vrijednosti `factual`, `episodic`, `procedural`, `semantic`                               |
| `key`                       | `TEXT`             | Stabilni ključ za upsert, npr. `preference:i_prefer_python`                                        |
| `content`                   | `TEXT NOT NULL`    | Stvarni tekst činjenice                                                                            |
| `metadata`                  | `TEXT`             | JSON blob (kategorija, extractedAt, izvor, ...)                                                    |
| `created_at` / `updated_at` | `TEXT`             | ISO 8601 stringovi                                                                                 |
| `expires_at`                | `TEXT`             | Opcionalni istek; `NULL` znači trajno                                                              |
| `memory_id`                 | `INTEGER UNIQUE`   | Dodano migracijom `023_fix_memory_fts_uuid.sql` radi povezivanja UUID-ova ↔ FTS5 rowid vrijednosti |

Indeksi: `api_key_id`, `session_id`, `type`, `expires_at`, kao i jedinstveni
indeks `memory_id`.

**Semantika upsert operacije**: `createMemory()` traži postojeći red s istim
`(api_key_id, key)` i ažurira ga na mjestu kada ga pronađe (spajanjem
`metadata` putem plitkog širenja). Time se sprječava neograničen rast tabele
zbog ponovljenih izjava o preferencijama.

### Pretraga punog teksta (virtuelna tabela `memory_fts`)

`022_add_memory_fts5.sql` kreira virtuelnu FTS5 tabelu nad kolonama `content` i
`key`. `023_fix_memory_fts_uuid.sql` ispravlja stvarnu grešku u kojoj se UUID
primarni ključ nije mogao povezati s cjelobrojnim rowid-om FTS5 tabele — migracija
dodaje kolonu `memory_id`, ponovo kreira FTS tabelu i povezuje okidače
(`memory_fts_ai`, `memory_fts_ad`, `memory_fts_au`) koji održavaju FTS
sinhronizovanim pri operacijama INSERT, DELETE i UPDATE.

Koristi je `retrieval.ts` za strategije `semantic` i `hybrid` (pogledajte ispod).
Kod za dohvat provjerava `hasTable("memory_fts")` i vraća se na hronološki
redoslijed ako FTS tabela nedostaje ili FTS upit izazove grešku.

### Opcionalno: Qdrant (vektorski nivo pohrane 2)

`src/lib/memory/qdrant.ts` implementira opcionalnu Qdrant integraciju kao
vektorski nivo pohrane 2. Dohvat se usmjerava na Qdrant samo kada selektor
mehanizma `memoryVectorStore === "qdrant"` — zadana vrijednost `"auto"` (kao i
`"sqlite-vec"`) **nikada** ne bira Qdrant. Prekidač na kartici Engine postavlja
**zajedno** i `qdrantEnabled` i `memoryVectorStore`: uključivanje postavlja
Qdrant kao primarno spremište, a isključivanje vraća vrijednost na `"auto"`
(#5597 — prije te ispravke uključivanje nije imalo efekta jer ništa nije
upisivalo selektor mehanizma). Ako Qdrant nije dostupan ili ne vrati rezultate,
dohvat se vraća na sqlite-vec → FTS5.

- `upsertSemanticMemoryPoint()` — ugrađuje `key + content` pomoću konfigurisanog
  modela za ugrađivanje, osigurava da kolekcija postoji (pri prvoj upotrebi
  kreira vektore s kosinusnom udaljenošću) i vrši upsert tačke s korisnim
  podacima `{memoryId,
apiKeyId, sessionId, key, content, metadata, createdAtUnix, expiresAtUnix}`.
- `searchSemanticMemory(query, topK, scope)` — ugrađuje upit, pretražuje
  kolekciju filtriranu po `kind = "omniroute_memory"` i opcionalno po
  `apiKeyId` / `sessionId`. Ograničava `topK` na `[1, 20]`.
- `deleteSemanticMemoryPoint(id)` — briše jednu tačku. Poziva je
  `deleteMemory()` nakon uklanjanja SQLite reda (D15).
- `cleanupSemanticMemoryPoints({retentionDays})` — grupno briše tačke čiji je
  `expiresAtUnix` u prošlosti ili čiji je `createdAtUnix` stariji od granice
  zadržavanja. Prvo vrši brojanje kako bi kontrolna ploča mogla prikazati
  stvarne brojeve.
- `checkQdrantHealth()` — zdravstvena provjera putem `GET /readyz` s mjerenjem
  latencije.

Korisnički interfejs postavki izlaže Qdrant konfiguraciju, zdravstvenu provjeru,
test semantičke pretrage i čišćenje na kartici **Engine** unutar
`/dashboard/memory`. Odgovarajuće rute u `src/app/api/settings/qdrant/` sve su
povezane od verzije v3.8.6:

| Ruta                                    | Metoda        | Opis                                  |
| --------------------------------------- | ------------- | ------------------------------------- |
| `/api/settings/qdrant`                  | `GET` / `PUT` | Čitanje / ažuriranje Qdrant postavki  |
| `/api/settings/qdrant/health`           | `GET`         | Provjera dostupnosti + latencija      |
| `/api/settings/qdrant/search`           | `POST`        | Test semantičke pretrage              |
| `/api/settings/qdrant/cleanup`          | `POST`        | Uklanjanje isteklih / starih tačaka   |
| `/api/settings/qdrant/embedding-models` | `GET`         | Lista dostupnih modela za ugrađivanje |

**Napomene o ponašanju (šta očekivati):**

- **Odabir enginea** — omogućavanje Qdranta na kartici Engine čini ga primarnim
  spremištem (postavlja `memoryVectorStore="qdrant"`); onemogućavanje vraća vrijednost
  na `"auto"` (#5597).
- **Bez dopune unazad** — samo memorije kreirane/ažurirane **nakon** omogućavanja
  Qdranta upisuju se u njega (dvostruki upis bez čekanja). Postojeće SQLite memorije se
  **ne** migriraju; opcija "Reindex Now" ponovo izgrađuje samo sqlite-vec indeks, ne
  Qdrant.
- **Dimenzija vektora automatski se detektuje** iz stvarnog embeddinga pri prvoj upotrebi —
  ne postoji polje za unos dimenzije. Promjena modela embeddinga nakon što kolekcija
  postoji **ne obrađuje se automatski**: postojeća kolekcija ostaje nepromijenjena, upisi/
  pretrage s neusklađenom dimenzijom ne uspijevaju i vraćaju se na sqlite-vec. Ponovo
  kreirajte kolekciju (novim imenom ili je izbrišite u Qdrantu) da biste promijenili
  embedder.
- **Metrika udaljenosti** — uvijek **Cosine** (hardkodirana pri kreiranju kolekcije; nije
  podesiva).
- **Autentifikacija** — samo API ključ (šalje se u zaglavlju `api-key`; opcionalno za lokalni
  Docker bez autentifikacije). JWT/RBAC se ne koriste.
- **Konfiguracijska polja** — korisničko sučelje prikazuje `host`, `port`, `collection`,
  `embeddingModel`, `apiKey`. `vectorSize` / `hnswEfConstruct` dostupni su samo u
  env/DB-u, a `vectorSize` se ne koristi za kreiranje kolekcije (dimenzija dolazi iz
  embeddinga).

### K vantizacija vektora (int8 — opcionalna, oba backenda)

Oba vektorska backenda podržavaju **opcijsku int8 kvantizaciju** radi smanjenja memorijskog
otiska pohranjenih vektora (približno 4× manje nego kod Float32) uz mali gubitak odziva.
Zadano je **isključeno** na oba backenda — vektori ostaju pune preciznosti dok se opcija
izričito ne omogući.

| Backend    | Postavka                        | Tip                            | Zadano   | Gdje se čita                                                |
| ---------- | ------------------------------- | ------------------------------ | -------- | ----------------------------------------------------------- |
| Qdrant     | `qdrantQuantization` (DB ključ) | `"none" \| "int8" \| "binary"` | `"none"` | `src/lib/memory/qdrant.ts::normalizeQdrantConfig()`         |
| sqlite-vec | `MEMORY_VEC_QUANTIZATION` (env) | `"none" \| "int8"`             | `"none"` | `src/lib/memory/vectorStore.ts::requestedVecQuantization()` |

- **Qdrant** se konfigurira po instanci putem ključa postavke `qdrantQuantization`
  (izložen kao polje `quantization` na `PUT /api/settings/qdrant`). Kada je vrijednost
  `"int8"`, `buildQuantizationConfig()` zahtijeva skalarnu kvantizaciju
  (`always_ram`, kvantil `0.99`), a pretrage omogućavaju `rescore: true` kako bi
  vektori pune preciznosti doradili skup kandidata tipa int8.
- Kvantizacija **sqlite-vec** dostupna je **samo putem okruženja** (nije DB postavka):
  postavite `MEMORY_VEC_QUANTIZATION=int8` da biste lokalne vektore pohranili kao stupac
  `int8[dim]` putem `vec_quantize_int8(?, 'unit')`. Odabrani način ugrađuje se u
  `embedding_signature` (sufiks `:int8`), pa promjena načina pokreće potpunu ponovnu
  izgradnju indeksa tabele `vec_memories` — istu lijenu putanju dopune koja se koristi
  kada se promijeni model embeddinga.

## Tipovi memorije

`MemoryType` (`src/lib/memory/types.ts`):

| Tip          | Koristi se za                                                                       |
| ------------ | ----------------------------------------------------------------------------------- |
| `factual`    | Preferencije, stabilne korisničke činjenice, obrasci ponašanja                      |
| `episodic`   | Odluke vezane za određeni trenutak ("Odabrao sam Postgres")                         |
| `procedural` | Radni tok / "kako-da" memorija (rezervisano; trenutno nema automatskog ekstraktora) |
| `semantic`   | Rezervisano za unose u vektorskoj bazi                                              |

Strategija preuzimanja `MemoryConfig` je jedna od `exact`, `semantic` ili `hybrid`, a opseg (scope) je jedan od `session`, `apiKey` ili `global`. Podrazumevani opseg iz `getMemorySettings()` je `apiKey`.

## Ekstrakcija činjenica (`extraction.ts`)

Ekstrakcija je **zasnovana na regex-u**, a ne na LLM-u — pokreće se unutar procesa sa `setImmediate()` tako da nikada ne blokira tok odgovora:

- **Obrasci preferencija** → `MemoryType.FACTUAL`
  (npr. `I prefer …`, `I really like …`, `my favorite is …`, `I hate …`)
- **Obrasci odluka** → `MemoryType.EPISODIC`
  (npr. `I'll use …`, `I chose …`, `I went with …`, `I'm going to adopt …`)
- **Obrasci učestalosti** → `MemoryType.FACTUAL`
  (npr. `I usually …`, `I always …`, `I tend to …`)

Svako podudaranje se čisti (`trim`, sažimanje razmaka, ograničeno na 500 znakova), deduplicira unutar serije putem stabilnog `factKey(category, content)`, i pohranjuje putem `createMemory()` sa metapodacima `{category, extractedAt, source: "llm_response"}`. Ulazni tekst je ograničen na 64 KiB (`MAX_EXTRACTION_TEXT_LENGTH`) — kada je duži, koristi se **kraj** teksta tako da najnoviji sadržaj asistenta uvijek učestvuje.

`extractFactsFromText(text)` je eksportovan za testove i vraća strukturirane činjenice bez njihovog pohranjivanja.

## Preuzimanje (`retrieval.ts`)

`retrieveMemories(apiKeyId, config)` je glavna ulazna tačka. Ona:

1. Normalizuje i validira konfiguraciju kroz `MemoryConfigSchema`.
2. Odmah vraća `[]` kada je `enabled` false ili `maxTokens <= 0`.
3. Ograničava `maxTokens` na `[1, 8000]`.
4. Detektuje da li postoji moderna `memories` tabela (nasuprot naslijeđenoj `memory` tabeli) tako da starije baze podataka nastave raditi.
5. Gradi osnovni upit sa zaštitom od isteka (`expires_at IS NULL OR datetime(expires_at) > datetime('now')`), opcionim opsegom sesije i opcionim `retentionDays` ograničenjem.
6. Grana se prema strategiji:
   - **`exact`** (podrazumevano): hronološki `ORDER BY created_at DESC LIMIT 100`.
   - **`semantic`**: ako postoje `config.query` i `memory_fts`, JOIN `memory_fts MATCH ?` i sortiranje po FTS rangu; vraća se na hronološki redoslijed kada FTS vrati 0 redova.
   - **`hybrid`**: unija FTS rezultata (veća relevantnost) i hronološkog skupa, deduplicirana po id-u.
7. Izračunava ocjenu relevantnosti ključnih riječi (`getRelevanceScore`) preko `content`, `key` i `metadata` JSON-a kada je upit obezbijeđen. Redovi sa nultom ocjenom se filtriraju.
8. Sortira po ocjeni opadajuće, zatim po `createdAt` opadajuće.
9. Prolazi kroz rangiranu listu i prihvata unose dok `estimateTokens(content)` (≈ `length / 4`) ostaje ispod budžeta. Uvijek vraća barem jedan unos kada postoji podudaranje.

`estimateTokens` je eksportovan i koristi se za preuzimanje, sumiranje i MCP alat `omniroute_memory_search`.

## Injekcija (`injection.ts`)

`injectMemory(request, memories, provider)`:

1. Spaja sav sadržaj memorije u jedan `Memory context: …` string.
2. Bira strategiju prema nazivu provajdera:
   - **Sistemska poruka** (podrazumevano za OpenAI, Anthropic, Gemini, …) — dodaje
     `{role: "system", content: memoryText}` ispred svih postojećih sistemskih
     poruka tako da korisnički sistemski upiti i dalje imaju prioritet.
   - **Korisnička poruka** (rezervna opcija) — za provajdere u
     `PROVIDERS_WITHOUT_SYSTEM_MESSAGE`: `o1`, `o1-mini`, `o1-preview`,
     `glm`, `glmt`, `glm-cn`, `zai`, `qianfan`. Oni odbijaju sistemsku ulogu
     i u suprotnom bi vratili grešku 400 (vidi issue #1701 za GLM/Zhipu).
3. Loguje broj, strategiju i model pod `memory.injection.injected`.

`providerSupportsSystemMessage(provider)` je eksportovan za pozivaoce koji trebaju sami donositi odluke o rutiranju. Nepoznati provajderi podrazumevano imaju vrednost `true` (sistemska uloga dozvoljena) radi sigurnosti.

## Podešavanja (`settings.ts`)

Konfiguracija memorije je **sačuvana u tabeli podešavanja u bazi podataka**, a ne u env varijablama.
`getMemorySettings()` čita iz `getSettings()` i kešira rezultat u procesu; `invalidateMemorySettingsCache()` se poziva putem PUT rute za podešavanja nakon upisa.

### Nasleđena polja (sve verzije)

| DB ključ              | Tip     | Podrazumevano                                        | UI kontrola                                            |
| --------------------- | ------- | ---------------------------------------------------- | ------------------------------------------------------ |
| `memoryEnabled`       | boolean | `false` (isključeno podrazumevano od v3.8.30)        | Memorija uključena/isključena                          |
| `memoryMaxTokens`     | integer | `2000` (opseg `0–16000`)                             | Budžet tokena za injekciju                             |
| `memoryRetentionDays` | integer | `30` (opseg `1–365`)                                 | Period zadržavanja                                     |
| `memoryStrategy`      | enum    | `"hybrid"` (jedna od `recent`, `semantic`, `hybrid`) | Strategija preuzimanja                                 |
| `skillsEnabled`       | boolean | `false`                                              | Uključuje injekciju veština po ključu (vidi SKILLS.md) |

Napomena: UI strategija `"recent"` se mapira na internu `"exact"` strategiju preuzimanja putem `toMemoryRetrievalConfig()` (hronološki redosled).

### Nova polja (v3.8.6, plan 21 D9)

Pogledajte takođe odeljak "Settings extension" iznad za opise polja.

| DB ključ                    | API polje                | Podrazumevano |
| --------------------------- | ------------------------ | ------------- |
| `memoryEmbeddingSource`     | `embeddingSource`        | `"auto"`      |
| `memoryEmbeddingModel`      | `embeddingProviderModel` | `null`        |
| `memoryTransformersEnabled` | `transformersEnabled`    | `false`       |
| `memoryStaticEnabled`       | `staticEnabled`          | `false`       |
| `memoryRerankEnabled`       | `rerankEnabled`          | `false`       |
| `memoryRerankModel`         | `rerankProviderModel`    | `null`        |
| `memoryVectorStore`         | `vectorStore`            | `"auto"`      |

DB ključevi povezani sa Qdrant-om (`qdrantEnabled`, `qdrantHost`, `qdrantPort`, `qdrantApiKey`, `qdrantCollection` podrazumevano `"omniroute_memory"`, `qdrantEmbeddingModel` podrazumevano `"openai/text-embedding-3-small"`) se čitaju pomoću `normalizeQdrantConfig()` u `qdrant.ts`.

### Varijable okruženja (v3.8.6)

Šest opcionalnih env varijabli podešava ponašanje engine-a tokom izvršavanja (dokumentovano u `.env.example`):

| Varijabla                       | Podrazumevano              | Opis                                                                                                                                     |
| ------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `MEMORY_EMBEDDING_CACHE_TTL_MS` | `300000`                   | TTL keša za embedding (5 min)                                                                                                            |
| `MEMORY_EMBEDDING_CACHE_MAX`    | `1000`                     | Maksimalan broj unosa u LRU kešu za embedding                                                                                            |
| `MEMORY_TRANSFORMERS_MODEL`     | `Xenova/all-MiniLM-L6-v2`  | HF repo za Transformers.js model                                                                                                         |
| `MEMORY_STATIC_MODEL`           | `minishlab/potion-base-8M` | HF repo za statički potion model                                                                                                         |
| `MEMORY_STATIC_CACHE_DIR`       | `<DATA_DIR>/embeddings`    | Gde čuvati preuzete modele                                                                                                               |
| `MEMORY_VEC_TOP_K`              | `20`                       | Podrazumevani top-K za vektorsku pretragu                                                                                                |
| `MEMORY_RRF_K`                  | `60`                       | RRF k konstanta za hibridnu pretragu                                                                                                     |
| `MEMORY_VEC_QUANTIZATION`       | `none`                     | Postavite na `int8` za čuvanje lokalnih sqlite-vec vektora kvantizovanih (~4× manji; opcionalno). Promena režima zahteva reindeksiranje. |

## Sažimanje (`summarization.ts`)

`summarizeMemories(apiKeyId, sessionId?, maxTokens = 4000)` sažima stariji sadržaj kada ukupni broj tokena za memoriju ključa premaši budžet. Iterira redove DESC prema `created_at`, zadržava redove koji odgovaraju, a za ostale zamjenjuje `content` na licu mjesta sa prve tri rečenice originala. `tokensSaved` je razlika u `estimateTokens` između starog i novog sadržaja.

Ova rutina je **dostupna, ali se ne poziva automatski** u trenutnom cjevovodu za chat — pozovite je iz cron-a, administratorske radnje ili `MemoryConfig.autoSummarize` poveznice ako vam je potrebna kontinuirana kompresija. Gubitak podataka je jednosmjeran: originalni tekst se prepisuje.

## REST API

Sve krajnje tačke zahtijevaju autorizaciju upravljanja (`requireManagementAuth`).

### Krajnje tačke jezgre memorije (postojeći + ažuriran)

| Metoda   | Put                  | Opis                                                                                                                                                                                                                                                                                                       |
| -------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/memory`        | Paginirana lista sa filterima: `apiKeyId`, `type`, `sessionId`, `q`, `limit`, `page`, `offset`. Odgovor uključuje `stats.total`, `stats.tokensUsed`, `stats.hitRate`, `cacheStats`                                                                                                                         |
| `POST`   | `/api/memory`        | Kreirajte unos (Zod validiran: `content`, `key`, opciono `type`, `sessionId`, `apiKeyId`, `metadata`, `expiresAt`). Poziva `createMemory()` koji upsert na `(apiKeyId, key)`                                                                                                                               |
| `GET`    | `/api/memory/[id]`   | Dohvati jedan unos od strane UUID                                                                                                                                                                                                                                                                          |
| `PUT`    | `/api/memory/[id]`   | Ažurirajte polja za unos (`type`, `key`, `content`, `metadata`, `apiKeyId`). Tijelo: `MemoryUpdatePutSchema`. Također sinkronizira vektor ako je dostupan izvor za ugrađivanje. Vraća 400 kada `apiKeyId` nije postojeći ključ i 409 kada novi `apiKeyId` ili `key` odgovara drugoj memoriji istog ključa. |
| `DELETE` | `/api/memory/[id]`   | Izbrišite unos; također briše iz `vec_memories` (D15) i Qdrant best-effort. Vraća 404 kada nedostaje.                                                                                                                                                                                                      |
| `GET`    | `/api/memory/health` | Pokreće `verifyExtractionPipeline("health-check")` — round-trip create → listu → delete. Vraća `{working, latencyMs, error?}`                                                                                                                                                                              |

### Nove krajnje tačke memorijskog mehanizma (plan 21)

| Metoda | Put                               | Opis                                                                                                                                                                                          |
| ------ | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `POST` | `/api/memory/retrieve-preview`    | Suha serija `retrieveMemories` — vraća rangirane rezultate sa rezultatom, nivoom, žetonima. Tijelo: `RetrievePreviewSchema`. Da li NOT ubacuje ili modificira memorije.                       |
| `GET`  | `/api/memory/embedding-providers` | Navodi provajdere sa modelima za ugrađivanje, navodeći koji imaju konfigurisani ključ API.                                                                                                    |
| `GET`  | `/api/memory/engine-status`       | Vraća puni status motora: nivo ključnih riječi, rezolucija ugrađivanja, statistike vektorske trgovine, zdravlje Qdrant, konfiguracija ponovnog rangiranja. Oblik: `MemoryEngineStatusSchema`. |
| `POST` | `/api/memory/summarize`           | Ručno pokrenite zbijanje memorije. Tijelo: `MemorySummarizeSchema` (`olderThanDays`, `apiKeyId?`, `dryRun`). Vraća `{candidates, tokensSaved}`.                                               |
| `POST` | `/api/memory/reindex`             | Reindeksiranje vektora okidača za sjećanja sa `needs_reindex=1`. Tijelo: `MemoryReindexSchema` (`force`). Vraća `{started, pending}`.                                                         |

### Postavke krajnjih tačaka

| Metoda | Put                                     | Opis                                                                                                   |
| ------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `GET`  | `/api/settings/memory`                  | Trenutni normalizirani `MemorySettingsExtended` (7 novih polja + naslijeđe)                            |
| `PUT`  | `/api/settings/memory`                  | Ažurirajte bilo koje polje iz `MemorySettingsExtendedSchema` (ukupno 12 polja)                         |
| `GET`  | `/api/settings/qdrant`                  | Trenutne postavke Qdrant (`QdrantSettingsSchema`)                                                      |
| `PUT`  | `/api/settings/qdrant`                  | Ažurirajte Qdrant postavke. Tijelo: `QdrantSettingsUpdateSchema`. `apiKey` = prazan niz uklanja ključ. |
| `GET`  | `/api/settings/qdrant/health`           | Provjera živosti u odnosu na konfiguriranu Qdrant instancu. Vraća `QdrantHealthResultSchema`.          |
| `POST` | `/api/settings/qdrant/search`           | Test semantičkog pretraživanja protiv Qdrant. Tijelo: `QdrantSearchSchema` (`query`, `topK`).          |
| `POST` | `/api/settings/qdrant/cleanup`          | Uklonite Qdrant bodove za istekle/stare uspomene.                                                      |
| `GET`  | `/api/settings/qdrant/embedding-models` | Navedite dostupne modele ugradnje za Qdrant.                                                           |

Upit `/api/memory` liste podržava ili `page` -based paginaciju (`parsePaginationParams`)** ili** sirovi `offset` — kada je prisutan `offset` ima prednost i izvedeni `page` se izračunava za oblik odgovora.

## MCP alati (`open-sse/mcp-server/tools/memoryTools.ts`)

Kada je MCP server omogućen, registrirana su tri alata za memoriju:

- `omniroute_memory_search` — `{apiKeyId, query?, type?, maxTokens?, limit?}`
  → obavija `retrieveMemories()`. Od verzije v3.8.6 (D16), `strategy` se čita
  iz `getMemorySettings()` umjesto da bude hardkodirana na `"exact"`. Ako je
  `query` naveden i `strategy` je `semantic` ili `hybrid`, koristi se vector store
  kada je dostupan.
- `omniroute_memory_add` — `{apiKeyId, sessionId?, type, key, content,
metadata?}` → obavija `createMemory()`. Prihvata samo 4 kanonska tipa:
  `factual`, `episodic`, `procedural`, `semantic` (D17).
- `omniroute_memory_clear` — `{apiKeyId, type?, olderThan?}` → izlistava
  odgovarajuće unose, opciono filtrira prema vremenskoj oznaci kreiranja, a zatim
  briše svaki putem `deleteMemory()` (što također uklanja vektore iz sqlite-vec + Qdrant).

Pogledajte [MCP-SERVER.md](./MCP-SERVER.md) za detalje o transportu i opsegu.

## Kontrolna tabla (Memory Studio)

`src/app/(dashboard)/dashboard/memory/page.tsx` je sada a** Studio sa 3 kartice** :

### Kartica: Uspomene

- Koncept kartica (sklopivo objašnjenje "Kako to radi").
- Lista u realnom vremenu, pretraga i paginacija (odbijanje 300 ms).
- Upišite filter (`factual` / `episodic` / `procedural` / `semantic` / all).
- Dodaj modalnu memoriju (ključ, sadržaj, tip).
- Inline uređivanje (dugme olovke → `PUT /api/memory/[id]`).
- Dugme "Dodijeli ključ" na memorijama koje nema nijedan postojeći API ključ (`PUT /api/memory/[id]` sa `apiKeyId`).
- Brisanje po redu (sa dijalogom za potvrdu).
- JSON izvoz trenutne stranice; JSON uvoz putem birača datoteka.
- Statističke karte: `totalEntries`, `tokensUsed`, `hitRate`.
- Dugme "Kompaktno staro" → `POST /api/memory/summarize` (dry-run prvo prikazuje broj kandidata, a zatim potvrđuje).
- Zdravstvena tačka green/red koju pokreće `GET /api/memory/health`.

### Kartica: Igralište

- Selektor + strategije unosa upita (Exact/Semantic/Hybrid) budžet +.
- "Simuliraj" → `POST /api/memory/retrieve-preview` — prikazuje rangirane rezultate sa `score`, `tier`, `tokens`, `vecScore`, `ftsScore`.
- Panel rezolucije koji pokazuje koji izvor za ugradnju/vektorsko skladište je korišten i da li je došlo do zamjene.

### Kartica: Motor

- Panel statusa motora (ključna riječ FTS5 čip, čip za ugradnju, čip za vektorsku trgovinu, Qdrant zdravstveni čip, rerank čip).
- Dugme "Ponovo indeksiraj sada" → `POST /api/memory/reindex`.
- Birač izvora ugrađivanja (automatski / daljinski / statički / transformatori + prekidači).
- Qdrant konfiguraciona kartica (omogući prebacivanje, host/port/collection/key, test veze, test semantičke pretrage, čišćenje).
- Ponovo rangirajte konfiguracionu karticu (omogućite prekidač, provider/model selektor).

Postavke memorije i Qdrant također žive pod `/dashboard/settings → Memory & Skills` (`MemorySkillsTab.tsx`) za površinu postavki legacy/global.

## Keširanje

`src/lib/memory/store.ts` održava in-process LRU-ish keš
(`MEMORY_CACHE_TTL = 1 min`, `MEMORY_MAX_CACHE_SIZE = 500`, sa izbacivanjem 20 %
najstarijih) za `getMemory(id)` čitanja, plus generički sloj `memoryCache`
ključ/vrijednost (`src/lib/memory/cache.ts`) sa `get`/`set`/`invalidate`
metodama koje koriste pozivaoci koji žele svoj vlastiti keš sa opsegom (LRU od 1 000 unosa, podrazumijevani TTL 5 min).

## Privatnost i životni ciklus

- Vlasništvo nad memorijom je id API ključa (`resolveMemoryOwnerId` u
  `chatCore.ts`). Bez `apiKeyInfo.id` ne pokreće se ni dohvaćanje, ni ubacivanje, ni ekstrakcija.
- Unosi sa budućim `expires_at` se filtriraju iz dohvaćanja; stari unosi izvan `retentionDays` su isključeni pomoću `created_at >= cutoff` klauzule u `retrieveMemories`.
- Za trajno brisanje, koristite `DELETE /api/memory/[id]` ili `omniroute_memory_clear`.
- Ekstrakcija je "fire-and-forget" putem `setImmediate`; greške se bilježe pod
  `memory.extraction.background.failed` i nikada se ne prikazuju pozivatelju.
- Povratne provjere (`verifyExtractionPipeline`) čiste vlastite testne unose u `finally` bloku.

## Vidi također

- [SKILLS.md](./SKILLS.md) — postavka `skillsEnabled` ubacuje definicije alata uz memoriju.
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP transport / opsezi.
- [API_REFERENCE.md](../reference/API_REFERENCE.md) — šira API površina.
- Izvorni moduli:
  - `src/lib/memory/types.ts`, `schemas.ts`
  - `src/lib/memory/store.ts`, `retrieval.ts`, `injection.ts`, `reindex.ts`
  - `src/lib/memory/extraction.ts`, `summarization.ts`, `verify.ts`
  - `src/lib/memory/settings.ts`, `qdrant.ts`, `cache.ts`
  - `src/lib/memory/vectorStore.ts` — sqlite-vec + hybrid RRF
  - `src/lib/memory/embedding/index.ts` — multi-source embedding sloj
  - `src/lib/memory/embedding/types.ts`, `remote.ts`, `staticPotion.ts`,
    `transformersLocal.ts`, `cache.ts`
  - `src/shared/schemas/memory.ts` — Zod sheme za sva tijela memorijskog API-ja
  - `src/shared/schemas/qdrant.ts` — Zod sheme za Qdrant postavke/operacije
  - `src/lib/db/memoryVec.ts` — CRUD za `memory_vec_meta`
  - `src/lib/db/migrations/015_create_memories.sql`,
    `022_add_memory_fts5.sql`, `023_fix_memory_fts_uuid.sql`,
    `083_memory_vec.sql`
  - `src/app/api/memory/route.ts`, `[id]/route.ts`, `health/route.ts`
  - `src/app/api/memory/retrieve-preview/route.ts`
  - `src/app/api/memory/engine-status/route.ts`
  - `src/app/api/memory/embedding-providers/route.ts`
  - `src/app/api/memory/summarize/route.ts`
  - `src/app/api/memory/reindex/route.ts`
  - `src/app/api/settings/memory/route.ts`
  - `src/app/api/settings/qdrant/route.ts` + pod-rute
  - `src/app/(dashboard)/dashboard/memory/` — Studio UI (stranica + komponente +
    kartice + hookovi)
  - `open-sse/handlers/chatCore.ts` (povezivanje ubacivanja / ekstrakcije)
  - `open-sse/mcp-server/tools/memoryTools.ts`

---

## Odabir embedding pružatelja (v3.8.16+)

OmniRoute-ov memorijski mehanizam podržava **četiri embedding izvora** (`src/lib/memory/embedding/`). Svaki ima različite kompromise u **latenciji, cijeni, kvaliteti modela i složenosti postavljanja**.

### Izvori embeddinga

| Pružatelj      | Izvor                                             | Latencija                                 | Cijena               | Kvaliteta                    | Postavljanje                                       |
| -------------- | ------------------------------------------------- | ----------------------------------------- | -------------------- | ---------------------------- | -------------------------------------------------- |
| `transformers` | Lokalni ONNX model (Xenova/all-MiniLM-L6-v2)      | ~50-150ms (CPU)                           | Besplatno            | Dobro                        | Samo `npm install`                                 |
| `static`       | Prethodno izračunati vektori (keširani)           | <1ms                                      | Besplatno            | N/A (ovisi o pogotku u kešu) | Nema                                               |
| `remote`       | OpenAI / Cohere / Voyage API                      | ~100-300ms                                | $0.02-0.10/1M tokena | Izvrsno                      | API ključ                                          |
| `auto`         | Odabire najbolji dostupni izvor tijekom izvođenja | Isto kao odabrani izvor                   | Besplatno            | Isto kao odabrani izvor      | Nema                                               |
| _(cache)_      | In-memory LRU sloj iznad bilo kojeg izvora        | <1ms (pogodak), puna latencija (promašaj) | Besplatno            | Isto kao temeljni            | Uvijek uključen (nije izvor koji se može odabrati) |

### Stablo odlučivanja

```
                  Koji je vaš kontekst implementacije?
                  │
      ┌───────────┼───────────┬──────────────┐
      │           │           │              │
  DEV/TEST    SMALL PROD   LARGE PROD    EDGE / OFFLINE
      │           │           │              │
      ▼           ▼           ▼              ▼
  transformers transformers remote (Qdrant) transformers
  (besplatno, bez API-ja)     (najbolja kvaliteta)   (bez interneta)
      │           │           │              │
      └────────┬──┴───────────┴──────────────┘
               │
               ▼
            UVIJEK dodajte `cache` sloj na vrh
            (LruCache obavija bilo kojeg pružatelja)
```

### Konfiguracija baze podataka i API-ja

Opcije memorijskog embeddinga se konfiguriraju putem Settings API-ja/UI-ja, a ne putem varijabli okruženja. Relevantni ključevi baze podataka postavki pod Settings (`normalizeMemorySettings` u `src/lib/memory/settings.ts`) su:

- `memoryEmbeddingSource`: `"transformers"` (lokalno), `"remote"` (temeljeno na API-ju, npr. OpenAI), `"static"` (vanjska pohrana), ili `"auto"`
- `memoryEmbeddingProviderModel`: Identifikator modela za udaljene/statičke izvore (npr. `"text-embedding-3-small"`)
- `memoryTransformersEnabled`: `true` | `false`
- `memoryStaticEnabled`: `true` | `false`
- `memoryVectorStore`: `"sqlite-vec"`, `"qdrant"`, ili `"auto"`

#### Lokalni model (`transformers`)

Interno koristi transformers.js za pokretanje lokalnih modela:

```bash
# Env varijable pročitane u kodu (src/lib/memory/embedding/index.ts):
MEMORY_TRANSFORMERS_MODEL=Xenova/all-MiniLM-L6-v2  # HF repozitorij modela
MEMORY_STATIC_MODEL=minishlab/potion-base-8M       # HF statički potion model
MEMORY_STATIC_CACHE_DIR=<DATA_DIR>/embeddings      # Direktorij predmemorije
```

#### LRU predmemorija embeddinga

Predmemorija je prema zadanim postavkama uvijek uključena i konfigurira se putem env varijabli:

```bash
MEMORY_EMBEDDING_CACHE_MAX=1000                    # Maks. keširanih stavki
MEMORY_EMBEDDING_CACHE_TTL_MS=300000               # TTL (5 min)
```

### Podaci o performansama

Benchmark na tipičnom 4-jezgrenom x86 serveru (tekstovi ~100 tokena svaki):

| Provajder            | p50   | p95   | p99   | Trošak / 1M embeddinga             |
| -------------------- | ----- | ----- | ----- | ---------------------------------- |
| `transformers` (CPU) | 80ms  | 180ms | 350ms | Besplatno                          |
| `remote` (OpenAI)    | 120ms | 220ms | 400ms | ~$0.02 (ada-002) / $0.13 (3-large) |
| `static` (Qdrant)    | 15ms  | 30ms  | 60ms  | Zavisi od Qdrant hostinga          |
| `cache` (pogodak)    | <1ms  | <1ms  | 2ms   | Besplatno                          |

---

## Obrasci izdvajanja činjenica (v3.8.16+)

Modul `extraction.ts` (`src/lib/memory/extraction.ts`) koristi **podudaranje regex obrazaca** za izdvajanje strukturiranih činjenica iz poruka razgovora. Razumijevanje ovih obrazaca pomaže vam da prilagodite kvalitet izdvajanja za svoj slučaj upotrebe.

### Zadane kategorije obrazaca

| Kategorija          | Primjer obrasca                                             | Izdvaja                      |
| ------------------- | ----------------------------------------------------------- | ---------------------------- |
| PREFERENCE_PATTERNS | `"I prefer <X>"`, `"I like <X>"`, `"I hate <X>"`            | Korisničke preferencije      |
| DECISION_PATTERNS   | `"I'll use <X>"`, `"I decided to <X>"`, `"I went with <X>"` | Korisničke odluke (epizodne) |
| PATTERN_PATTERNS    | `"I usually <X>"`, `"I always <X>"`, `"I never <X>"`        | Trajni obrasci ponašanja     |

### Primjeri obrazaca (pojednostavljeno)

```ts
// Iz src/lib/memory/extraction.ts
const PREFERENCE_PATTERNS = [
  /\bI\s+(?:really\s+)?prefer\s+([^.,\n]+)/gi,
  /\bI\s+(?:really\s+)?like\s+([^.,\n]+)/gi,
  /\bI\s+(?:hate|dislike|avoid)\s+([^.,\n]+)/gi,
];
const DECISION_PATTERNS = [
  /\bI'?(?:ll|will)\s+use\s+([^.,\n]+)/gi,
  /\bI\s+(?:have\s+)?decided\s+(?:to\s+)?([^.,\n]+)/gi,
];
const PATTERN_PATTERNS = [/\bI\s+usually\s+([^.,\n]+)/gi, /\bI\s+always\s+([^.,\n]+)/gi];
```

### Šta se izdvaja

Kada korisnik kaže:

> "Preferiram TypeScript. Koristit ću Postgres za ovaj projekt. Uvijek napravim commit prije slanja. Ne volim Python."
> Izdvajanje proizvodi 4 memorije:
>
> | Ključ                                | Kategorija | Tip      | Sadržaj                     |
> | ------------------------------------ | ---------- | -------- | --------------------------- |
> | `preference:typescript`              | preference | factual  | "TypeScript"                |
> | `decision:postgres_for_this_project` | decision   | episodic | "Postgres for this project" |
> | `pattern:commit_before_pushing`      | pattern    | factual  | "commit before pushing"     |
> | `preference:python`                  | preference | factual  | "Python"                    |

### Ograničenja izdvajanja

Kako bi se spriječilo nekontrolirano izdvajanje, primjenjuju se sljedeća ograničenja:

| Minimalna dužina sadržaja | 3 znaka |
| Maksimalna dužina sadržaja | 500 znakova |

### Kada onemogućiti izdvajanje

Izdvajanje se pokreće automatski svaki put kada je memorija omogućena; ne postoji zasebna opcija za uključivanje samo izdvajanja. Da biste ga isključili, potpuno onemogućite memoriju (`enabled: false`
putem `PUT /api/settings/memory`). Razmotrite ovu opciju kada:

- Imate veliki obim poruka, a trošak izdvajanja nije zanemariv
- Vaši razgovori su uglavnom privremeni (chat, otklanjanje grešaka) i nemaju dugoročnu vrijednost
- Već bilježite kontekst putem prilagođenih dodataka

---

## Podešavanje hibridnog RRF-a (v3.8.16+)

Algoritam **Reciprocal Rank Fusion (RRF)** kombinuje FTS5 (ključna riječ) i vektorske (semantičke) rezultate. Parametar `k` kontroliše kolika se težina daje rezultatima nižeg ranga.

### Formula

Za svaku kandidatsku memoriju, RRF rezultat je:

```
RRF(d) = Σ  1 / (k + rank_i(d))
```

Gdje je:

- `k` je konstanta (zadano 60)
- `rank_i(d)` je rang dokumenta `d` u i-tom sistemu preuzimanja (FTS, vektor)
- Suma se odnosi na sve sisteme preuzimanja

### Kako `k` utiče na rezultate

| `k` vrijednost      | Efekat                                                                                  | Najbolje za                          |
| ------------------- | --------------------------------------------------------------------------------------- | ------------------------------------ |
| `k=0`               | Čista fuzija rangova (bez zaglađivanja)                                                 | Teorijska osnova                     |
| `k=10-30`           | Snažno ponderiše vrhunske rezultate, niski rang jedva doprinosi                         | Kada su top-3 rezultata obično tačni |
| **`k=60`** (zadano) | Balansirano — top-10 rezultata svi značajno doprinose                                   | Preuzimanje opšte namjene            |
| `k=100+`            | Ravnije — čak i rezultati niskog ranga mogu dominirati ako se pojavljuju u više sistema | Kada je recall > precision kritično  |

### Podešavanje `k` u praksi

```bash
# Zadano
MEMORY_RRF_K=60

# Agresivna preciznost (mala memorija, malo dokumenata)
MEMORY_RRF_K=20

# Maksimalni recall (velika memorija, raznovrsni upiti)
MEMORY_RRF_K=120
```

**Primjer sa `k=20`:**

- FTS rang 1 → doprinos `1/21 = 0.048`
- FTS rang 10 → doprinos `1/30 = 0.033`
- Vektorski rang 1 → doprinos `0.048`
- Kombinovani maksimum: `0.096`

**Primjer sa `k=60`:**

- FTS rang 1 → doprinos `1/61 = 0.016`
- FTS rang 10 → doprinos `1/70 = 0.014`
- Vektorski rang 1 → doprinos `0.016`
- Kombinovani maksimum: `0.033`

Sa većim `k`, **relativna razlika** između top-1 i ranga-10 je manja, pa se algoritam više oslanja na **konsenzus između sistema preuzimanja** nego na povjerenje u vrhunski rang.

### Kada promijeniti `k`

| Simptom                                             | Pokušajte                                                           |
| --------------------------------------------------- | ------------------------------------------------------------------- |
| Vrhunski rezultat uvijek pobjeđuje, ali je pogrešan | **Niži** k (npr. 20) — povjerenje u vrhunski rang je važnije        |
| Tačan odgovor je u top-5, ali ne u top-1            | **Viši** k (npr. 100) — ravnomjernije bodovanje nagrađuje konsenzus |
| Recall je visok, ali je precision nizak             | **Niži** k — izoštrite rangiranje                                   |
| Recall je nizak (nedostaju relevantni dokumenti)    | **Viši** k — dajte šansu dokumentima nižeg ranga                    |

### RRF ponderisanje

Reciprocal rank fusion koristi jednake težine za semantički vektorski rang i rang pretrage punog teksta:

```
RRF(d) = 1/(k + rank_vector) + 1/(k + rank_fts)
```

Ne postoje varijable okruženja za podešavanje pojedinačnih težina (`MEMORY_RRF_VECTOR_WEIGHT`/`MEMORY_RRF_FTS_WEIGHT` ne postoje).

---

## Strategija sažimanja (v3.8.16+)

Modul `summarization.ts` (`src/lib/memory/summarization.ts`) komprimuje starije memorije kako bi aktivni skup ostao mali uz očuvanje mogućnosti prisjećanja.

### Kada se pokreće sažimanje

| Okidač                    | Prag (podrazumijevano) |
| ------------------------- | ---------------------- |
| Ručni okidač putem API-ja | n/a                    |

### Šta se sažima

Dvije ulazne tačke su izvezene iz `summarization.ts`:

- **`summarizeMemories(apiKeyId, sessionId?, maxTokens = 4000)`** — sažima
  memorije za sesiju u jedan tekst sažetka ograničen budžetom tokena.
- **`summarizeMemoriesOlderThan(apiKeyId, days, dryRun)`** — kompaktiranje na
  osnovu starosti koje koristi API: bira svaku memoriju stariju od `days`, gradi
  jednu sažetu memoriju od njih, i (kada je `dryRun` postavljen na `false`) briše
  originale. Proslijedite `dryRun: true` da pregledate skup kandidata i ukupan
  broj tokena bez ikakvih izmjena.

Ne postoji prolaz za klasterisanje oznaka/ključeva niti bodovanje "jezgro naspram onoga što se može sažeti" po memoriji — odabir je isključivo na osnovu starosti, a tekst sažetka je sažeta linija sa prefiksom tipa po kandidatu.

### Pokretanje sažimanja

Sažimanje je **ručno / opciono** — postavka `autoSummarize` je po podrazumijevanoj vrijednosti `false`, tako da se ništa ne kompaktira automatski. Pokrenite ga putem API-ja:

```bash
curl -X POST http://localhost:20128/api/memory/summarize \
  -H "Authorization: Bearer $OMNIROUTE_KEY"
```

Da biste ga ostavili isključenim, jednostavno zadržite `autoSummarize` na njegovoj podrazumijevanoj vrijednosti (`false`).

### Savjeti za kvalitet sažimanja

- **Prvo pregledajte sa `dryRun`** — `summarizeMemoriesOlderThan(..., true)` vraća
  listu kandidata i ukupan broj tokena tako da možete potvrditi šta bi bilo
  spojeno prije brisanja originala.
- **Pokrenite sažimanje tokom sati slabog saobraćaja** ako imate veliki korpus
  memorije — poziv LLM-u je spori dio.

```bash
# Cron-stil: sažimanje svakog dana u 3 ujutro
0 3 * * * curl -X POST http://localhost:20128/api/memory/summarize \
  -H "Authorization: Bearer $OMNIROUTE_KEY"
```

---

## Obrazac MemoryBackend pružaoca

> **Izvor istine:** `src/lib/memory/backend.ts`, `src/lib/memory/genericBackend.ts`, `src/lib/memory/manager.ts`
> **Testovi:** `src/lib/memory/__tests__/generic-backend.test.ts`

Obrazac MemoryBackend pružaoca uvodi **zamjenjivi sloj apstrakcije pozadinskog sistema** iznad postojećeg memorijskog mehanizma. Umjesto vezivanja za jednu implementaciju pohrane, memorijski sistem sada podržava više pozadinskih sistema (SQLite, Obsidian, Notion, prilagođene HTTP pozadinske sisteme) s podesivim usmjeravanjem na primarni/rezervni sistem.

### Arhitektura

```
┌──────────────────────────────────────────────────────────┐
│                    API rute                               │
│            (src/app/api/memory/route.ts)                  │
└──────────────────────┬───────────────────────────────────┘
                       │
┌──────────────────────▼───────────────────────────────────┐
│                   MemoryManager                           │
│         Singleton orkestrator (manager.ts)                │
│                                                          │
│  Primarni ──► Pozadinski sistem A  (npr. SQLite)         │
│  Rezervni ──► Pozadinski sistem B  (npr. Obsidian)       │
│               Pozadinski sistem C  (npr. Notion putem    │
│               GenericBackend)                            │
└──────────────────────┬───────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
┌────────────┐ ┌────────────┐ ┌──────────────────┐
│ SQLite     │ │ Obsidian   │ │ GenericMemory    │
│ pozadinski │ │ pozadinski │ │ pozadinski       │
│ sistem     │ │ sistem     │ │ sistem (HTTP)    │
└────────────┘ └────────────┘ └──────────────────┘
```

#### Osnovni interfejs (`backend.ts`)

Svaki pozadinski sistem mora implementirati interfejs `MemoryBackend`:

```typescript
interface MemoryBackend {
  readonly id: string;
  readonly displayName: string;

  // CRUD operacije
  create(input: CreateMemoryInput): Promise<Memory>;
  get(id: string): Promise<Memory | null>;
  update(id: string, updates: Partial<...>): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  list(filter: MemoryFilter): Promise<{ data: Memory[]; total: number; byType: Record<string, number> }>;

  // Pretraga
  search(config: SearchConfig): Promise<Memory[]>;

  // Stanje
  health(): Promise<HealthCheckResult>;

  // Životni ciklus (opcionalno)
  initialize?(): Promise<void>;
  shutdown?(): Promise<void>;
}
```

#### MemoryManager (`manager.ts`)

Singleton orkestrator koji:

- **Registruje** pozadinske sisteme putem `register(backend)` — poziva se pri pokretanju iz `index.ts`
- **Konfiguriše** primarni i rezervne sisteme putem `configure(primary, fallbacks)`
- **Usmjerava** CRUD operacije/pretragu na primarni sistem, uz lanac rezervnih sistema u slučaju neuspjeha
- Periodično **provjerava stanje** svih pozadinskih sistema

**Ponašanje rezervnih sistema:**

| Operacija | Primarni                  | Rezervni                         |
| --------- | ------------------------- | -------------------------------- |
| `create`  | ✅ Samo primarni          | ❌                               |
| `get`     | ✅ Prvo pokušava primarni | ✅ Rezervni ako je rezultat null |
| `update`  | ✅ Samo primarni          | ✅ Asinhrona sinhronizacija      |
| `delete`  | ✅ Samo primarni          | ✅ Asinhrona sinhronizacija      |
| `list`    | ✅ Samo primarni          | ❌                               |
| `search`  | ✅ Prvo primarni          | ✅ Rezervni u slučaju greške     |

#### GenericMemoryBackend (`genericBackend.ts`)

Generički HTTP konektor koji prilagođava bilo koji REST API interfejsu MemoryBackend. Koristan je za:

- **Notion** — povezivanje putem Notion API-ja
- **Obsidian** — povezivanje putem Obsidian Local REST API-ja
- **Prilagođene pozadinske sisteme** — bilo koji servis koji pruža RESTful API za memoriju

**Konfiguracija:**

```typescript
interface GenericBackendConfig {
  baseUrl: string;           // Osnovni URL API-ja pozadinskog sistema
  apiKey?: string;           // Bearer token za autentifikaciju
  headers?: Record<string, string>;  // Prilagođena HTTP zaglavlja
  timeout?: number;          // Vremensko ograničenje zahtjeva (zadano: 30000ms)
  backendType?: string;      // Za evidentiranje

  // Prilagođavanje krajnjih tačaka (zadane vrijednosti koriste REST konvencije)
  endpoints?: {
    search?: string;   // zadano: "/memories/search"
    create?: string;   // zadano: "/memories"
    list?: string;     // zadano: "/memories"
    get?: string;      // zadano: "/memories/{id}"
    update?: string;   // zadano: "/memories/{id}"
    delete?: string;   // zadano: "/memories/{id}"
    health?: string;   // zadano: "/health"
  };

  // Mapiranja naziva parametara upita
  queryParams?: {
    query?/apiKeyId?/limit?/offset?/strategy?/maxTokens?/type?/sessionId?/orderBy?/orderDir?/options?
  };

  // Mapiranja naziva parametara putanje
  pathParams?: {
    id?/memoryId?
  };
}
```

**Poznati pozadinski sistemi** unaprijed su konfigurisani u `KNOWN_BACKENDS`:

```typescript
createKnownBackend("obsidian"); // → GenericMemoryBackend usmjeren na localhost:27123
createKnownBackend("notion"); // → GenericMemoryBackend usmjeren na api.notion.com/v1
```

#### Ugrađeni pozadinski sistemi

##### SQLiteBackend (`sqliteBackend.ts`)

Zadani primarni pozadinski sistem. Obuhvata postojeću memorijsku pohranu zasnovanu na SQLite-u pomoću `src/lib/memory/store.ts`. Automatski se registruje pri pokretanju.

```typescript
import { sqliteBackend } from "./sqliteBackend";
memoryManager.register(sqliteBackend);
```

##### ObsidianBackend (`obsidianBackend.ts`)

Obuhvata postojeću Obsidian integraciju (`src/lib/memory/obsidianBackend.ts`). Povezuje se s Obsidian trezorom putem Obsidian Local REST API-ja.

##### ClaudeMemBackend (`claudeMemBackend.ts`)

Adapter za lokalni [claude-mem](https://github.com/thedotmack/claude-mem) radni proces — memorijski dodatak za
Claude Code / Codex / Cursor koji bilježi sesije programiranja kao „zapažanja“.
Kada je registrovan, `/api/memory` REST rute i A2A pretraga memorije mogu čitati i zapisivati u
istu pohranu koju popunjavaju claude-mem kuke.

Radni proces se veže samo za loopback interfejs, što SSRF zaštita komponente `GenericMemoryBackend` namjerno odbija.
Ovaj adapter ne ublažava tu zaštitu: host je fiksno postavljen na `127.0.0.1`, a konfiguracijska
shema (`ClaudeMemBackendConfigSchema`, `.strict()`) prihvata samo:

| Ključ       | Tip    | Zadano | Napomene                                                                                                                              |
| ----------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `port`      | broj   | —      | Obavezno, 1024–65535. Port claude-mem radnog procesa iz njegove datoteke postavki (zadano `37700 + uid % 100`).                       |
| `project`   | string | —      | claude-mem projekt koji će se koristiti. Ako nije postavljeno → svaki OmniRoute API ključ mapira se na vlastiti projekt (`apiKeyId`). |
| `timeoutMs` | broj   | `5000` | Vremensko ograničenje po zahtjevu, 100–30000.                                                                                         |

Omogućite ga putem `PUT /api/settings/memory` i ponovo pokrenite OmniRoute (pozadinski sistemi registruju se
jednom, u `initMemoryBackends()`):

```json
{
  "backendConfigs": { "claude-mem": { "port": 37701, "project": "OmniRoute" } },
  "fallbackBackends": ["claude-mem"]
}
```

Umjesto toga koristite `"primaryBackend": "claude-mem"` kako biste ga postavili kao spremište za REST API. Nevažeća
konfiguracija se evidentira (`claude-mem.backend.invalid_config`) i preskače, pa SQLite ostaje primarni sistem.

Mapiranje i ograničenja:

- ID-ovi imaju oblik `claude-mem:<observationId>`; `get`/`delete` ignorišu ID-ove drugih pozadinskih sistema bez
  mrežnog poziva.
- `create` → `POST /api/memory/save`; OmniRoute polja (`apiKeyId`, `sessionId`, `type`,
  `key`, `metadata`) prenose se u claude-mem polju `metadata.omniroute` i vraćaju se pri čitanju.
- `search` → `GET /api/search?format=json&type=observations`, skraćeno na `maxTokens`
  (broj znakova / 4). `list` → paginirani endpoint radnog procesa za zapažanja (`total` je donja granica — radni proces
  vraća `hasMore`, a ne broj).
- Zapažanja prikupljena putem hookova mapiraju `discovery` → `factual`, `decision` → `procedural`, a
  `bugfix`/`feature`/`refactor`/`change` → `episodic`.
- **Nema ažuriranja** (`update()` vraća `false`; zapažanja su nepromjenjiva) i **nema TTL-a**
  (`expiresAt` se ignoriše). claude-mem uklanja duplikate identičnih spremanja umjesto izvršavanja upsert operacije prema `key`.
- Umetanje u prompt (`retrieval.ts`) i `omniroute_memory_*` MCP alati i dalje direktno čitaju SQLite
  — ne prolaze kroz `memoryManager`, tako da ih ovaj pozadinski sistem ne opskrbljuje podacima.

**Usmjeravanje vlastitih LLM poziva claude-mem-a kroz OmniRoute.** claude-mem komprimira zapažanja
pomoću LLM-a (zadano: Claude Agent SDK). Njegov pružalac `openai-compatible` može se umjesto toga usmjeriti na
OmniRoute, čime se omogućavaju kombinovani rezervni sistemi i praćenje troškova. U `~/.claude-mem/settings.json`:

```json
{
  "CLAUDE_MEM_PROVIDER": "openai-compatible",
  "CLAUDE_MEM_OPENAI_COMPAT_BASE_URL": "http://localhost:20128/v1",
  "CLAUDE_MEM_OPENAI_COMPAT_API_KEY": "<OmniRoute API ključ>",
  "CLAUDE_MEM_OPENAI_COMPAT_MODEL": "<OmniRoute model ili kombinacija>"
}
```

### Postavke

Postavke pozadinskog sistema memorije pohranjuju se u tabeli postavki aplikacije i njima se upravlja putem `src/lib/memory/settings.ts`:

| Postavka                          | Ključ okruženja/konfiguracije | Zadano     | Opis                               |
| --------------------------------- | ----------------------------- | ---------- | ---------------------------------- |
| Primarni pozadinski sistem        | `memoryPrimaryBackend`        | `"sqlite"` | ID primarnog pozadinskog sistema   |
| Rezervni pozadinski sistemi       | `memoryFallbackBackends`      | `[]`       | Poredani ID-ovi rezervnih sistema  |
| Konfiguracije pozadinskih sistema | `memoryBackendConfigs`        | `{}`       | Zamjenske konfiguracije po sistemu |

Postavke se normalizuju putem `normalizeMemorySettings()` i keširaju u `getMemorySettings()`.

### Tok inicijalizacije

```
Pokretanje aplikacije
  → index.ts uvozi (sporedni efekat): registruje SQLiteBackend
  → initMemoryBackends() se poziva iz životnog ciklusa aplikacije:
      1. Učitaj postavke (getMemorySettings)
      1b. Registruj opcionalne pozadinske sisteme prisutne u backendConfigs (claude-mem)
      2. Konfiguriši primarni + rezervne sisteme
      3. Inicijalizuj sve pozadinske sisteme (provjera stanja)
      4. Spremno za zahtjeve
```

### Dodavanje novog pozadinskog sistema

1. **Implementirajte interfejs `MemoryBackend`** u `src/lib/memory/<name>Backend.ts`
2. **Izvezite** iz `src/lib/memory/index.ts`
3. **Registrujte** pomoću `memoryManager.register(yourBackend)` pri pokretanju
4. **Konfigurišite** putem postavki: postavite `memoryPrimaryBackend` na ID svog pozadinskog sistema
5. **Testirajte** koristeći `src/lib/memory/__tests__/generic-backend.test.ts` kao referencu

#### Primjer: Brain pozadinski sistem

```typescript
import { createGenericMemoryBackend } from "./genericBackend";

const brainBackend = createGenericMemoryBackend("brain", "BK-Brain", {
  baseUrl: process.env.BRAIN_API_URL || "http://localhost:9099",
  apiKey: process.env.BRAIN_API_KEY,
  endpoints: {
    search: "/api/memory/search",
    create: "/api/memory",
    health: "/api/health",
  },
});

memoryManager.register(brainBackend);
```

### Provjera

#### Jedinični testovi

```bash
npx vitest run src/lib/memory/__tests__/generic-backend.test.ts --reporter=verbose
```

Očekivani izlaz: **35 testova, svi prolaze**, koji obuhvataju:

- Konstruktor (2)
- Provjera stanja (4) — uspjeh, greška 500, mrežna greška, latencija
- Inicijalizacija (2) — uspjeh, neuspjeh
- Kreiranje (2) — zadani endpoint, prilagođeni endpoint
- Dohvatanje (4) — uspjeh, 404 → null, greška koja nije 404, prilagođeni parametri putanje
- Ažuriranje (2) — uspjeh, 404 → false
- Brisanje (2) — uspjeh, 404 → false
- Izlistavanje (2) — parametri upita, prilagođeni nazivi parametara
- Pretraga (3) — parametri upita, prilagođeni endpoint, serijalizacija opcija
- Zaglavlja autentifikacije (2) — Bearer token, prilagođena zaglavlja
- Tvornica (1)

#### Provjera tipova

```bash
npm run typecheck:core
```

Očekivano: **0 grešaka**.

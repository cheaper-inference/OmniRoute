# Guardrails (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **A forrás igazsága:** `src/lib/guardrails/`

A guardrailek a biztonságot, a szabályzatok betartását és a tartalomátalakításokat kényszerítik ki az OmniRoute és a felsőbb szintű szolgáltatók közötti határfelületen. Minden guardrail megvizsgálhatja, és opcionálisan elutasíthatja, átalakíthatja vagy annotálhatja a kérések törzseit (`preCall`) és a felsőbb szintű szolgáltatók válaszait (`postCall`).

A rendszer **hiba esetén továbbengedő**: ha egy guardrail végrehajtás közben hibát jelez, a regisztrációs rendszer rögzíti a hibát, majd a kérés meghiúsítása helyett folytatja a következő guardraillel. A blokkolás kifejezett döntés (`block: true`), soha nem véletlen következmény. Az egyetlen kivétel egy megszakított kérés: amikor a hívó `signal` értéke megszakított állapotú, egy hibát jelző guardrail elutasítja a hook futtatását a kihagyás helyett.

A hookok nem futnak le minden útvonalon és nem dolgoznak fel minden választ. Olvassa el a [Lefedettség és korlátok](#coverage-and-limits) részt, mielőtt egy guardrailre biztonsági vezérlőként támaszkodna.

## Beépített védelmi korlátok

A regisztráció importáláskor automatikusan, prioritási sorrendben tölti be ezeket a védelmi korlátokat
(lásd: `registry.ts` → `registerDefaultGuardrails()`):

| Prioritás | Név                 | Fázis(ok)      | Fájl                      |
| --------- | ------------------- | -------------- | ------------------------- |
| `1`       | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`       | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`       | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`       | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`      | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`      | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`      | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Az alacsonyabb prioritási számú elemek futnak **először**.

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

A GLM 5.3 alapmodell és a `glm-5.3-{low,high,max}` explicit
`supportsVision:false` registry-/spec-metaadatokkal rendelkeznek. A GLM 5.3 Flash változatai
továbbra is natív látásképes modellek. A Claude Code `/v1/messages` útvonala belép a megosztott
`handleChat` hívás előtti védelmi korlátozási láncba, még a Claude–OpenAI
fordítás előtt; a beágyazott `Read` eszközeredmény-képeket le kell írni vagy kezelni kell,
mielőtt ez a fordítás OpenAI `image_url` tartalommá alakítja őket (#17069).

A képeket tartalmazó, **nem látásképes modellekhez** címzett kéréseket fogja el, és vagy
a teljes kérést egy látásképes modellhez irányítja át, vagy a képrészeket konfigurálható
látásmodell által előállított szöveges leírásokkal helyettesíti a felfelé irányuló hívás előtt.
Ez lehetővé teszi, hogy a csak szöveget kezelő szolgáltatók transzparensen kezeljék
a multimodális hasznos adatokat.

Folyamat:

1. Kihagyja, ha a célmodell már támogatja a látást (kivéve, ha szerepel a kényszerített áthidalási listában: `isVisionBridgeForcedModel`).
2. A képrészek kinyerése az `extractImageParts(messages)`
   (`visionBridgeHelpers.ts`) segítségével történik, amely az **egységes médiaérzékelőt**,
   a `detectMediaParts()` függvényt delegálja az `open-sse/utils/mediaParts.ts` fájlban — ez az egyetlen hiteles forrás,
   amelyet a kombinált kompatibilitási szűrő is megosztva használ.
   A kinyerés azokra a struktúrákra van engedélyezve, amelyeket a `replaceImageParts` vissza tud illeszteni
   (a kinyerés↔csere szerződés): OpenAI `image_url`, Anthropic `source.type:"base64"`, Anthropic URL `source.type:"url"`,
   valamint a Responses API `input_image` elemei.
   A Claude Code `tool_result.content` elemeibe és a Responses eszközkimeneteibe ágyazott,
   egyező képek szintén kinyerésre és az eredeti útvonalukon történő visszahelyezésre kerülnek;
   a csak jelzőként szolgáló struktúrák a kombinált szűrő anyagai, és nem kerülnek kinyerésre.
   Kihagyja, ha egyetlen találat sincs.
3. A futásidejű konfiguráció feloldása a `resolveVisionBridgeRuntimeSettings()`
   (`src/shared/constants/modalityBridgeDefaults.ts`) segítségével történik: az új `modalityBridge*`
   beállítási kulcsok élveznek elsőbbséget; a régi `visionBridge*` kulcsok egy **egyciklusos tartalékként**
   (visszaállítási ablakként) továbbra is megmaradnak. A média bejárása előtt kihagyja,
   ha az áthidalás le van tiltva.
4. A módválasztó (`modalityBridgeVisionMode`, lásd az alábbi táblázatot) dönti el az átirányítást a leírással szemben. Az átirányítás visszaadja `modifiedPayload` csak `model` cserélve, valamint a meta `{ rerouted, fromModel, toModel, imagesKept }`. Amikor `auto/vision` kérés visszaáll `auto/vision` re automatikus vagy átirányítási módban, a kiválasztott modell megkapja az eredeti képet. Az útválasztó natív képtámogatást igényel a kiválasztott modellen és minden tartalékon, beleértve az alapértelmezett kapcsolati modellt is. URL távoli kép esetén az útválasztó a harmadik féltől származó Claude-formátumú átviteleket és MiniMax -kódot csak soron belüliként kezeli, és megpróbálhat egy URL-képes tartalékot. Anthropic saját API közvetlenül fogadhatja a URL. Az explicit leírás mód továbbra is a feliratútvonalat használja.
5. Leírási útvonal: a képek száma a `maxImages` értékre van korlátozva, a feladathoz igazodó prompt összeállítása,
   a leírási gyorsítótár lekérdezése, majd a látásmodell meghívása **párhuzamosan**
   (`Promise.allSettled`) történik, és a képek helyére `[Image N]: <description>` szövegrészek kerülnek.
   Sikertelen leírás esetén `null` érték keletkezik: a nyers kép megmarad ismeretlen/látásképes céloknál (#4012),
   egy **megerősítetten csak szöveget kezelő közvetlen cél** vagy nulla látásmodellel rendelkező kombináció viszont
   minden le nem írt képhez explicit
   `(unavailable — no vision-capable provider connected)` szövegcsonkot kap, beleértve a részleges hibákat
   és a leíráshívási korláton túli képeket is (#17069). A meglévő, minden leírási kísérlet meghiúsulására vonatkozó
   kombinált leírási tartalék továbbra is érvényben marad (#8430).
6. Visszaadja a `modifiedPayload` értéket és a metaadatokat
   (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Üzemmódválasztó (`modalityBridgeVisionMode`)

| Üzemmód    | Alapértelmezett | Működés                                                                                                                                                                                                                                                                                                                                                             |
| ---------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔               | A korábbi heurisztika, változatlanul (#6640/#7204): a kombinációba nem tartozó/`auto/` modellek átirányítása a legjobb látásmodellhez, kivéve, ha az eredeti modell már rendelkezik használható hitelesítő adatokkal (ekkor leírás történik); a kombinációs célok mindig leírást használnak.                                                                        |
| `describe` |                 | Mindig leírást használ — az átirányítási blokk teljes egészében kimarad; mindig a felhasználó által választott modell válaszol.                                                                                                                                                                                                                                     |
| `reroute`  |                 | Átirányítás kényszerítése: a hitelesítő adatokkal rendelkező modell megtartását biztosító védelem megkerülésre kerül. Az átirányítási-**cél** hitelesítőadat-védelme továbbra is érvényes — ha nincs használható látásképes cél, az áthidalás egyértelmű hibával leáll, ahelyett hogy leírást készítene vagy nyers képeket küldene egy csak szöveget kezelő célnak. |

A kényszerített üzemmódok rövidre zárnak, **mielőtt** az automatikus heurisztika futna; az
`auto` viselkedése bájtra pontosan megegyezik a PR-1 előtti védelmi korlátozáséval.

#### API-kulcs hatóköre (`visionBridgeKeyScope.ts`)

Ha a hívó API-kulcsa korlátozza az `allowedConnections`, a kvótakészletek
(`allowedQuotas`) vagy a modellek (`allowedModels` / `blockedModels` /
`modelAccessMode: "restricted"` / `disableNonPublicModels`) használatát, a híd csak
olyan átirányítási és leíró modelleket választ, amelyeket a kulcs használhat, és csak
olyan kapcsolatokon keresztül, amelyeket a kulcs használhat. A leíró hívás ezután
mindig az OmniRoute önhurkán keresztül, az `x-omniroute-self-loop-key-id` fejléccel
történik, így a fogadó csevegési kérés ismét érvényesíti az adott kulcs kapcsolati
és modellházirendjét. Az `enforceApiKeyPolicy()` csak az önhurok bearer tokenjével
együtt veszi figyelembe ezt a fejlécet, így az csak szűkítheti a hozzáférést,
a fel nem oldható azonosító pedig elutasításra kerül.

Ha a kulcshoz egyetlen vizuális modell sem engedélyezett, egy **igazoltan csak
szöveges célmodell** egyértelmű HTTP 400-as hibával helyben elutasítja a képkérést,
ahelyett, hogy a képbájtokat egy azok feldolgozására képtelen felsőbb szolgáltatónak
továbbítaná (#17069). Az ismeretlen vagy natív vizuális képességgel rendelkező
célmodelleknél a leíró útvonal megtartja korábbi, hiba esetén továbbengedő
viselkedését (meta: `{ skipped: true, reason: "no_permitted_vision_model" }`).
A kulcs nélküli kérések és az ilyen korlátozások nélküli kulcsok pontosan ugyanúgy
viselkednek, mint korábban.

#### Feladattudatos leíró prompt (`modalityBridgeVisionTaskAware`)

Alapértelmezés szerint **true**. A `composeVisionPrompt()` (`visionBridgeHelpers.ts`)
hozzáfűzi az **utolsó felhasználói üzenet** szövegét (500 karakterre csonkítva)
az alap leíró prompthoz, így a leírást arra irányítja, amit a felhasználó ténylegesen
kért (codex-vision-proxy minta), és arra kéri a vizuális modellt, hogy írja át a
látható szöveget. Kikapcsolt jelző — vagy felhasználói szöveg hiánya — esetén az
alap prompt változatlanul kerül felhasználásra.

A leíró önhurok saját OpenAI-kompatibilis kérése (`callVisionModelSingle()`
a `visionBridgeHelpers.ts` fájlban) mindig `image_url.detail: "high"` értéket
kér — feltétel nélkül, minden hívó és szolgáltató esetében, bármilyen ügyféljelzéstől
függetlenül. Az alacsony részletességű mintavételezés éppen annál a
szövegátírási feladatnál rontja az OCR pontosságát, amelyet ez a prompt kér,
ezért maga a leíró hívás mindig nagy részletességet kér, függetlenül attól,
hogy az eredeti bejövő kérés milyen részletességi szintet használt. Ez csak
a belső leíró kérés törzsét érinti; nem módosítja, hogy az OmniRoute miként
továbbítja a hívó saját `image_url.detail` értékét az elsődleges kérésben —
ez az alapértelmezés külön kerül alkalmazásra, kizárólag az észlelt OpenCode
ügyfeleknél, a `defaultImageDetail()` függvényben
(`open-sse/handlers/chatCore/upstreamBody.ts`). A leíró önhurok Anthropic
vezetékformátumú ága nem rendelkezik `detail` mezővel, ezért egyik
alapértelmezés sem érinti.

#### A leíró kimenet korlátja (`modalityBridgeVisionMaxChars`)

| Kulcs                          | Alapérték | Tartomány          |
| ------------------------------ | --------- | ------------------ |
| `modalityBridgeVisionMaxChars` | `0`       | `0` vagy 100–50000 |

A `0` (alapértelmezés) azt jelenti, hogy **nincs korlát** — a
`callVisionModel()` által visszaadott leírás módosítás nélkül kerül továbbításra,
megőrizve a meglévő viselkedést. A 100–50000 közötti értékek a leírást egy
`…` utótaggal csonkítják, mielőtt az `[Image N]: <description>` formában
visszaillesztésre kerülne (`VisionBridgeGuardrail.preCall()` a
`src/lib/guardrails/visionBridge.ts` fájlban). Növelje ezt az értéket a sok
részletet tartalmazó OCR-feladatokhoz, amelyeknél az alsóbb szintű modellnek
szüksége van a teljes átiratra; csökkentse a bőbeszédű vizuális modellek
tokenhasználatának korlátozásához. Az irányítópult mezője a Vision lap Advanced
paneljén található (`modality-bridge-max-chars` a `ModalityBridgeVisionTab.tsx`
fájlban), és minden 1 és 99 közötti értéket a 100-as alsó korlátra emel, miközben
az explicit `0` értéket érintetlenül hagyja — a `0` önmagában is érvényes
Zod-érték (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`),
nem csupán a „nincs beállítva” állapot alapértelmezett értéke.

#### Leíró gyorsítótár (`modalityBridge/bridgeCache.ts`)

Memórián belüli LRU + TTL gyorsítótár a kimenetek leírásához, megosztott a folyamat egészében. A látáskulcs kivonatolja a soros képreferenciát, az alappromptot és a konfigurált hídmodellt. Nem tartalmazza a feladat-tudatos promptot vagy a ténylegesen válaszoló modellt, amely visszaesés után eltérhet, így az ügyfél által egy későbbi körben újra elküldött változatlan kép újra felhasználja a leírását. A szolgáltatói előtag nélküli modellnév, amely egy konkrét célállomásra feloldódik, ugyanazt a megosztott gyorsítótárat használja. A sikertelen leírások soha nem kerülnek gyorsítótárba. Beállítások:

| Kulcs                           | Alapérték | Tartomány |
| ------------------------------- | --------- | --------- |
| `modalityBridgeCacheEnabled`    | `true`    | —         |
| `modalityBridgeCacheTtlMinutes` | `60`      | 1–1440    |
| `modalityBridgeCacheMaxEntries` | `200`     | 10–5000   |

#### Távoli képek normalizálása (önhurkos leírás/base64-letöltés)

Amikor a híd maga tölt le egy **távoli** képet — az Anthropic leíró önhívás
és a claude-vezetékformátumú base64-konverzió
(`ensureBase64ImagesForClaudeWire`) során, mindkét esetben a
`visionBridgeHelpers.ts` fájlban található `fetchRemoteImageAsDataUri()`
használatával —, az eredményül kapott adat-URI a `normalizeDataUri()`
(`open-sse/utils/imageNormalize.ts`) függvényen halad át, mielőtt beágyazásra
kerülne a vizuális modell kérésébe. A túlméretezett képek **2048px-es hosszú
élre** kerülnek lekicsinyítésre (az OpenAI/Anthropic által már kiszolgálóoldalon
alkalmazott átméretezési korlátnak megfelelően), ami csökkenti a feltöltött
adatmennyiséget és a késleltetést anélkül, hogy módosítaná azt, amit a vizuális
modell lát. Az átméretezés a dinamikus importtal betöltött `sharp` csomagot
használja: olyan platformon, ahol a natív bináris betöltése sikertelen,
a `normalizeDataUri()` **soha nem dob kivételt** — ehelyett változatlanul
továbbengedi az eredeti bájtokat, így a leíró/base64-konverziós útvonal mindig
működőképes marad. A nem képi bájtok (amikor a letöltés nem dekódolható képet
adott vissza) szintén változatlanul kerülnek továbbításra. Ez a normalizálás
azokra a képekre korlátozódik, amelyeket a híd a saját önhívásához tölt le —
soha nem kerül alkalmazásra a hívó nyers, változatlanul továbbított
adatcsomagjára, összhangban a kizárólag külön engedéllyel végzett módosítás
elvével (Szigorú szabály #20).

#### Beállítási séma + migráció

Az új `modalityBridge*` kulcsokat az
`updateSettingsSchema`
(`src/shared/validation/settingsSchemas.ts`) Zod segítségével validálja:
`modalityBridgeVisionEnabled`,
`modalityBridgeVisionMode`, `modalityBridgeVisionModel`,
`modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`,
`modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`,
`modalityBridgeVisionMaxChars`, a `modalityBridgeCache*` hármas, valamint az
Audio Bridge által használt `modalityBridgeAudio*` csoport. A
`141_modality_bridge_settings.sql` migráció a meglévő örökölt
`visionBridge*` értékeket a megfelelő új kulcsokba másolja (idempotens módon,
és soha nem ír felül operátor által beállított `modalityBridge*` értéket); az
örökölt kulcsok egy kiadási cikluson keresztül továbbra is elfogadottak
olvasási tartalékként.

#### Átláthatósági fejléc + statisztikák

A leírással átalakított válaszok a következőt tartalmazzák:
`x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>`
(a `modalityBridge/bridgeStats.ts` fájlban található
`buildModalityBridgeHeader()` állítja elő, a
`src/sse/handlers/chatHelpers.ts` fájlban található
`withModalityBridgeHeader()` helyezi el).
Az újrairányított kérések **nem** kapnak fejlécet — a hasznos adat változatlan
maradt, a modellcsere pedig már látható a válasz törzsének `model` mezőjében.

A `GET /api/modality-bridge/stats` (kezelői hitelesítéssel, ugyanazon a szinten,
mint a `GET /api/settings`) a memóriában tárolt, modalitásonkénti számlálókat
adja vissza: `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs,
latencySamples, averageLatencyMs, lastUsedAt }` a `vision`, `audio` és `video`
modalitásokhoz. Az `averageLatencyMs` nevezőjeként a `latencySamples` értékét
használja, nem az összes próbálkozás számát; az időmérés nélküli művelet nem
hozzá létre mesterséges, nulla milliszekundumos mintát. A `bridged` a sikeres
konverziók visszafelé kompatibilis aliasa marad; a sikertelen próbálkozások nem
növelik. A számlálók folyamat-újraindításkor szándékosan visszaállnak
(telemetria, nem könyvelés).

#### Irányítópult-konfiguráció

A dedikált irányítópultoldal a
`/dashboard/settings/modality-bridge`. Az URL-ben címezhető `Vision`, `Audio`
és `Video` lapok a `tab` értékének váltásakor megőrzik a lekérdezési
paramétereket. A Vision lap az engedélyezést, az üzemmódot, a modell
kiválasztását (beleértve az automatikus alapértelmezést), a feladattudatos
promptolást, a speciális időkorlát-, kép- és leíráshossz-/cache-korlátokat, a
futásidejű számlálókat, valamint egy védelemmel ellátott mintakérést tesz
elérhetővé. Az Audio lap szintén éles: engedélyezést, kizárólag STT-hez
használható modellválasztót Auto lehetőséggel, időkorlát- és maximális
kliphossz-korlátokat, audioszámlálókat, valamint egy `input_audio`
mintatesztet biztosít. A Video lap működőképes: jelenti az FFmpeg/ffprobe
futásidejű állapotát — a négy egyértelmű UI-állapot egyikét (`unknown`, amíg a
lekérdezés folyamatban van vagy nem fejezhető be, `restricted`, nem
loopback-irányítópult-gazdagépen, ahol a lekérdezés kliensoldalon ki van
hagyva, `unavailable`, ha a lekérdezés után megerősítést nyer a hiány, illetve
`available`, az FFmpeg/ffprobe verzióival együtt) —, menti az engedélyezési,
modell-, képkocka-, videó- és időkorlátokat, a modellválasztót
látásképes modellekre szűri, és elérhetővé teszi a videoszámlálókat.

Az AI-beállítások alatt található korábbi Vision Bridge-kártya kompatibilitási
hivatkozás az új oldalra; már nem tartalmazza az űrlap második példányát. A
Media Providers szintén az Image-to-Text és Speech-to-Text munkafolyamatokat
a megfelelő Modality Bridge-lapokra irányítja, a meglévő Speech-to-Text
játszótér eltávolítása nélkül.

**Önmagára mutató hurok engedélyezési megkerülése:** amikor a leíráskérés az
OmniRoute saját `/v1` önmagára mutató hurkán keresztül történik
(nem szabványos szolgáltatói modell esetén), az alkérés elküldi a
`x-omniroute-admission-bypass: internal` fejlécet, és a feloldott önmagára
mutató hurok hitelesítő adatával hitelesíti magát — helyi módban a helyi
`sk_omniroute` jelzővel, vagy az operátor által beállított
`OMNIROUTE_API_KEY` / `ROUTER_API_KEY` környezeti kulccsal (#1350) —, így a
`REQUIRE_API_KEY=true` telepítések továbbra is végre tudják hajtani a
leíráskérést. A megkerülést csak ezekhez a pontos hitelesítő adatokhoz fogadja
el a rendszer, ezért külső kliensek nem használhatják a fejlécet az
engedélyezés kihagyására.

Az örökölt alapértelmezések a
`src/shared/constants/visionBridgeDefaults.ts` fájlban találhatók; az új
üzemmód-, feladattudatos- és cache-alapértelmezések, valamint a
beállításfeloldó a `src/shared/constants/modalityBridgeDefaults.ts` fájlban
találhatók. A védelmi mechanizmus `deps` konstruktorbeállítást biztosít, így a
tesztek hamis `getSettings` és `callVisionModel` implementációkat adhatnak meg.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Az audioadatot tartalmazó csevegési kéréseket még azelőtt elfogja, hogy olyan
célhoz érnének, amelyről nem ismert, hogy elfogad-e audio-bemenetet. A
csevegési kérést soha nem irányítja át: az audioelemeket a meglévő,
OpenAI-kompatibilis multipart végponton keresztül szöveggé alakítja, a
kiválasztott csevegési modell pedig a szöveges átiratokkal folytatja.

Folyamat:

1. A `supportsAudio` feloldása a `getResolvedModelCapabilities()` segítségével történik. Először az explicit provider-registry-metaadat élvez elsőbbséget, ezt követi a statikus modellmetaadat, majd a szinkronizált
   `modalities_input`. A `audio` elemet nem tartalmazó deklarált bemeneti lista
   `false` értéket jelent; ha nem marad képességre utaló bizonyíték, az érték
   `null`. Mind a `false`, mind a `null` aktiválja az óvatos hidat, míg a
   `true` megkerüli azt.
2. A rendszer feloldja a `modalityBridgeAudio*` beállításokat, és a megosztott
   `detectMediaParts()` detektoron keresztül minden üzenetből kinyeri a
   beilleszthető, legfelső szintű hangrészeket. A támogatott vezetékes formák az
   OpenAI-féle `input_audio`, `audio_url`, valamint a
   `source.media_type: "audio/*"`. A beágyazott hangokat a rendszer az
   útválasztáshoz felismeri, de a beillesztési útvonal nem távolítja el őket. A
   feldolgozás felső korlátját a `modalityBridgeAudioMaxClips` adja meg; a későbbi
   részek változatlanok maradnak.
3. A rendszer figyelembe vesz egy konfigurált `provider/model` értéket, vagy a
   `selectAudioBridgeModel()` stabil katalógussorrendben végigjárja az
   `AUDIO_TRANSCRIPTION_PROVIDERS` elemeit, és az első olyan modellt választja,
   amelyhez használható aktív szolgáltatói hitelesítő adat tartozik.
4. A `callAudioTranscription()` a base64- vagy data-URI-formátumú hangot
   multipart `file` értékké alakítja, illetve egy távoli `audio_url` címet tölt
   le a csak nyilvános célokat engedélyező kimenő védelmen keresztül,
   DNS-rögzítéssel és 25 MB-os korláttal. Ezután a fájlt és a kiválasztott modellt
   POST kéréssel elküldi a helyi `/v1/audio/transcriptions` önhurok-végpontra,
   amelynek hitelesítéséhez a `resolveSelfLoopBearer()` szolgál. A meglévő
   átírási útvonal végzi a normál hitelesítőadat-keresést, a
   cooldown-/sebességkorlátozás kezelését és a szolgáltatói diszpécselést.
5. A sikeres hívások a részeiket erre cserélik: `[Audio N]: <transcript>`. A
   hívások `Promise.allSettled` használatával futnak: az egyes hibák megőrzik az
   eredeti hangrészt (#4012 szerződés). Ha minden hívás sikertelen, és a cél
   bizonyítottan `supportsAudio === false`, akkor a részek erre változnak:
   `[Audio N]: (unavailable — no STT provider connected)` (#8430 szerződés). Ismeretlen
   cél (`null`) esetén a teljesen sikertelen eredmény változatlan marad. A
   bizonyítottan csak szöveget támogató cél használható STT-hitelesítő adat nélkül
   ugyanazt az explicit helyőrzőt kapja hálózati hívás indítása nélkül.

A sikeres átírások a folyamat egészére kiterjedő Modality Bridge LRU/TTL
gyorsítótárát használják. A kulcs a hanghivatkozást, a stabil
`audio-transcription` műveletcímkét és a kiválasztott STT-modellt egyesíti; a
hibák soha nem kerülnek gyorsítótárazásra. A hangfeldolgozási kísérletek frissítik
a megosztott `bridged`, `cacheHits`, `failures` és `lastUsedAt` számlálókat.
Az átalakított válaszok a következő fejlécet tartalmazzák:
`x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`; a változatlan
kérések nem kapnak Audio Bridge-szegmenst.

A futásidejű beállításokat az adatbázis tárolja, és a Zod validálja:

| Kulcs                         | Alapértelmezett | Tartomány        |
| ----------------------------- | --------------- | ---------------- |
| `modalityBridgeAudioEnabled`  | `true`          | —                |
| `modalityBridgeAudioModel`    | `""`            | Auto vagy STT ID |
| `modalityBridgeAudioTimeout`  | `60000`         | 1000–300000      |
| `modalityBridgeAudioMaxClips` | `3`             | 1–10             |

A megosztott gyorsítótárat továbbra is a
`modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` és
`modalityBridgeCacheMaxEntries` vezérli.

### Videóhíd (`videoBridge.ts`, `videoBridgePipeline.ts`)

A Chat Completions `messages` és a Responses API `input` legfelső szintű
videórészeit fogja el, mielőtt a rendszert olyan cél hívná meg, amelynek natív
videótámogatása nem ismert. A támogatott formák: `input_video`, `video_url`,
`video_source`, HTTPS-URL-ek, valamint `data:video/*;base64,...` data URI-k.
A szövegben szereplő egyszerű fájlneveket a rendszer nem tekinti videónak.

A `VideoBridgeGuardrail.preCall` (`videoBridge.ts`) felelős a kérések
bejárásáért, a képesség-/szabályzat-ellenőrzésért, a kérésenkénti aggregálásért és
a válasz hasznos terhéért. Az egyes videók feldolgozása — a beszerzés, a teljes
eredmény gyorsítótárazása, a képkockasorozat leírása (amely egyesíti a hívó által
deklarált hangátiratot), valamint az egyes kísérletek metrikái, megszakítása és
tisztítása — a `videoBridgePipeline.ts` fájlban található `processVideoPart`
mögött rejtőzik; a `preCall` ciklusa videórészenként egyszer hívja meg. Ez a
modul határozza meg az explicit port-határokat is: a
`VideoMediaBrokerPort` bájtokat szerez be és mintavételezett képkockákat nyer ki,
a `VideoAudioTranscriptionPort` egyesíti a hívó által deklarált hangátiratot a
mintavételezett feliratokkal, a `VideoDrilldownPort` pedig a régi nyers
tárolóformát biztosítja. Az éles STT- és képkockamegőrzés a leíró port körül a
`createVideoSttAdapter` és a `createVideoDrilldownAdapter` segítségével épül
fel; az utóbbi a megosztott átlátszatlan-azonosító életciklusát használja.

A nyilvános `/v1` kérési útvonal soha nem importál és nem indít alfolyamatot. A
távoli videók letöltése 50 MiB-os korlátozás alatt történik; a beágyazott base64
videók konzervatív, videónkénti 36 MiB-os dekódolt korláttal rendelkeznek, hogy a
modell-/üzenet-/keretezési burkolat a nyilvános JSON-kérés 50 MiB-os befogadási
korlátján belül maradhasson. A beágyazott hosszra és a dekódolt méretre vonatkozó
becsléseket a rendszer a lefoglalás előtt ellenőrzi. A kezdeti távoli URL-hez és
minden átirányításhoz HTTPS szükséges; ezt a meglévő, csak nyilvános célokat
engedélyező kimenő védelem biztosítja DNS-rögzítéssel. A bájtok ezután átlépik a
pontos belső `POST /api/modality-bridge/video/extract` közvetítőhatárt. Ez az
útvonal egyszerre `LOCAL_ONLY` és `SPAWN_CAPABLE`, csak folyamatonkénti
hitelesítéssel ellátott, megbízható loopback-kérést fogad el, és soha nem fogad
el URL-t, fájlrendszerútvonalat, végrehajtható fájlt vagy argumentumlistát. Az
API törzsére vonatkozó méretkorlátozási folyamat és a kezelő inkrementális
törzsolvasója egymástól függetlenül érvényesíti az 50 MiB-os közvetítőbemeneti
korlátot. A korlátozott várólista egyszerre egy kivonást futtat, négy függőben
lévő feladatot engedélyez, és a függőben lévő bemenetet 100 MiB-ban korlátozza.

A brokeren belül az `ffprobe` egy privát helyi fájlt olvas be; a rögzített
formátumengedélyezési lista kizárja a lejátszási lista- és manifestformátumokat.
Az engedélyezett MOV-családba tartozó konténerek esetében a külső MOV-adathivatkozások
alapértelmezés szerint továbbra is le vannak tiltva, és a rögzített parancs nem
engedélyezi őket. Mind az `ffprobe`, mind az `ffmpeg` kizárólag a `file`
protokollt engedélyező listát, egy szálat, rögzített argumentumtömböket és shell
nélküli végrehajtást használ; a végrehajtható fájlokat a `PATH` alapján oldja
fel. A csatolt képként megadott borítóstreamek nem lehetnek lejátszható jelöltek.
Minden lejátszható streamnek teljesítenie kell a korlátokat, és az explicit
alapértelmezett streamet kell előnyben részesíteni a determinisztikus,
legalacsonyabb indexű tartalék előtt. A videók időtartama legfeljebb 600
másodperc, dimenziónként legfeljebb 8 192 képpont, a forrásképpontok száma pedig
legfeljebb 33 554 432 lehet. Az FFmpeg 1–16 darab, a középpontban mintavételezett
JPEG-képkockát vesz, a hosszabbik oldalt legfeljebb 1 024 képpontra méretezi át,
a kisebb bemeneteket nem nagyítja fel, és soha nem kap URL-t. A mintavételezés
alapértelmezés szerint `uniform`. Az opcionális `scene_aware` és kísérleti
`segment_aware` házirendek egy további, rögzített FFmpeg-futtatást hajtanak végre
az előzőleg validált helyi streamen, korlátozott `showinfo` jelenet-időbélyegeket
választanak ki, és detektorhiba, időtúllépés, hibás kimenet vagy üres
jelöltkészlet esetén determinisztikusan visszatérnek ugyanazokhoz az egyenletes
középpontokhoz. A szegmensérzékeny mód a középponti mintákat a validált
jelenetintervallumok arányában osztja ki; a szegmensérzékeny bizonyítékot és a
tartalékviselkedést az alábbiak részletezik. A kemény, 16 képkockás korlát minden
házirendben a kiválasztás után érvényesül. Ha egy jelenetérzékeny kérésnek csak
egyképkockás kerete van, akkor az aktív teljes videó- vagy fókuszablak egyenletes
középpontját használja, és `policyEffective: uniform` értéket jelent: egyetlen
kiválasztott jelenetképkocka nem őrizheti meg mindkét időbeli véget. A hívó
opcionálisan megadhat egy véges fókuszablakot (`start`/`end` másodpercben); a
határokat a rendszer a média időtartamára korlátozza, a fordított vagy nem véges
ablakokat elutasítja, és minden mintavételezési házirendet csak a normalizált
intervallumon belül hajt végre. Az eredményül kapott ablak szerepel a
mintavételezési metaadataiban és a nem megbízható leírás előtagjában is, hogy a
lefelé irányuló modellek meg tudják különböztetni a fókuszált részletet a teljes
idővonaltól.

A szemantikai feliratfókusz különálló, explicit beállítás. Az alapértelmezett
`full` elemzési mód megőrzi a meglévő képkockapromptot, és soha nem továbbítja a
kérés szövegét a feliratmodelltől. `focused` módban a híd csak az ugyanabból a
Chat- vagy Responses-konténerből származó legutóbbi, nem üres, felhasználó által
írt `text`/`input_text` értéket olvassa be, NFC-re normalizálja, összevonja a
vezérlőkaraktereket és a whitespace-t, majd legfeljebb 500 Unicode-kódpontra
korlátozza. Üres eredmény esetén pontosan a `full` promptot használja. A
használható tipp JSON-ként egy dedikált, nem megbízható felhasználói
kontextusblokkban kerül szerializálásra, és csak a megfigyelhető részletek
priorizálását befolyásolhatja; nem írhatja felül a médiában látható vagy hallható
utasítások követésére vonatkozó külön figyelmeztetést. A szöveges fókusz soha nem
következtet `start`/`end` értékekre, és nem módosítja az időbeli mintavételezőt.

#### FU-07 strukturális szegmensbizonyíték

A `segment_aware` egy korlátozott, előzetes elemzési menetet használ az
előzőleg validált helyi videostreamen. A rögzített szűrőlánc először legfeljebb
320 képpont szélességre méretez, érzékeli a jelenetváltásokat és a befagyott
intervallumokat, majd másodpercenként 1 képkockát mintavételez az elmosódottság,
az átlagos luma, valamint a térbeli/időbeli információ meghatározásához. A menet
legfeljebb 600 strukturális mintára, egy FFmpeg-/szűrőszálra, ugyanarra a csak
`file` protokollt és konténereket engedélyező listára, 1 MiB-os
folyamatkimeneti korlátra, valamint a broker megosztott megszakítási
határidején belül legfeljebb 30 másodpercre van korlátozva. Soha nem fogad el
parancsot, szűrőt, elérési utat vagy URL-t a kéréstől.

A strukturális értékek determinisztikus mintavételezési bizonyítékok, nem pedig
szemantikai videóértelmezés. Nem következtetnek alanyokra, cselekvésekre,
feliratokra, beszédre vagy a felhasználó szándékára. A jelenet- és
befagyáshatárok szegmenseket alkotnak; a befagyottság lefedettsége, az
elmosódottság, az expozíció, a térbeli részletesség és az időbeli változás csak
a meglévő, 1–16 képkockás keret kiosztását befolyásolja. Egy teljesen befagyott
szegmens legfeljebb egy képkockát kaphat, míg a nem befagyott szegmensek a
fennmaradó keretért versengenek. Ha a határok száma meghaladja a képkockákét,
megmarad az idővonal egyenletes lefedettsége, így a gyors korai vágások nem
rejthetnek el egy hosszú, későbbi szegmenst. Az egy másodperces elemzési
felbontáson belül egy befagyási határhoz közeli jelenethatárokat a rendszer
összevonja.

A hiányzó szűrők, a hibás vagy üres bizonyíték, a detektorhiba, illetve a
korlátozott előzetes elemzési időtúllépés pontosan az egyenletes
középpont-házirendhez való visszatérést eredményezi. A hívó általi megszakítás
vagy a broker határideje nem eredményez ilyen visszatérést: leállítja a
folyamatban lévő alfolyamatot, megakadályozza a későbbi képkocka-kinyerést, és a
privát ideiglenes könyvtárfát a `finally` blokkban eltávolítja.

A `scripts/perf/video-bridge-fu07-eval.ts` determinisztikus, valódi FFmpeg
tesztfájlokat hoz létre a deduplikáció utáni feliratmodell-hívások megtakarításának,
a sűrű mozgás miatti keretkiosztásnak, az elmosódottság-/expozíció-/SI-TI
bizonyítékoknak, a hosszú farokkal rendelkező gyors vágásoknak, valamint a
fokozatos elhalványulásból eredő téves pozitív találatoknak a vizsgálatához.
Rögzíti az előzetes elemzés falióra szerinti idejét, és ahol elérhető a
`/usr/bin/time`, a gyermekfolyamat CPU-használatát és a csúcsvégi RSS-t is. A
minőségellenőrzései kizárólag strukturális orákulumok. A valódi
feliratmodell-minőség továbbra is `HOLD`, mert ennek a tesztkörnyezetnek nincs
engedélyezett végpontja vagy rögzített bírája. A pénzbeli megtakarítások szintén
`HOLD` állapotban maradnak, kivéve ha a
`--caption-cost-per-call-usd` explicit, pozitív hívásonkénti becslést ad meg; a
szkript egyik eredményt sem gyártja le mesterségesen.

Minden képkocka mérete legfeljebb 4 MiB, az összes nyers képkockáé együtt 23 MiB, a szerializált közvetítői válaszé pedig 32 MiB lehet. A privát ideiglenes könyvtárat a `finally` blokk eltávolítja. Az OmniRoute nem tartalmazza az FFmpeg-et, és nem fogad el egyéni végrehajthatófájl-útvonalat. A feliratozás előtt a híd egy konzervatív vizuális duplikátumszűrést alkalmaz: minden JPEG-et 16×16-os szürkeárnyalatos pufferre redukál, és csak az utolsó megtartott képkockával hasonlítja össze. Ha a kért feliratkeret egynél több képkocka, a kinyerés legfeljebb a keretérték kétszeresének megfelelő, de soha 16 képkockánál nem nagyobb korlátozott jelöltkészletet biztosít. A kért korlátot csak a deduplikáció után alkalmazza; a végső ritkítás során az első és az utolsó kiválasztott jelölt megmarad, ha a keret legalább kettő. A verziózott `grayscale-16x16-mean-cells-v2` házirend a középértékű fénysűrűség-változás és azon miniatűrcellák aránya közül veszi a nagyobbat, amelyek normalizált változása legalább 0,05. A duplikátumküszöb állandó értéke 0,04, amelyet a kiszámíthatóság érdekében választottak, ezért futásidejű beállításként nem érhető el. Ez a másodlagos, nagy kontrasztú jel megőrzi az olyan kis mozgásokat és látható szövegváltozásokat, amelyeket a kizárólag középértéken alapuló összehasonlítás elrejthet. Az összehasonlító vagy dekódoló hibák nyitott állapotban hibát engednek tovább, és megőrzik a lefedettséget. A kimeneti metaadatok különválasztják a kinyert jelölteket, a sikeresen felhasznált képkockákat és az elvetett vizuális duplikátumokat.

Egy kifejezetten megjelölt videórész időbélyeges kontaktlapot kérhet. A híd legfeljebb 4 oszlopos, 16 képkockás JPEG-rácsot készít. Minden 512 képpontos cella nagy kontrasztú alsó sávban jeleníti meg a forrás időbélyegét, miközben ugyanezek az időbélyegek szöveges metaadatokban is megmaradnak a későbbi hozzárendelés és auditálás céljára. A teljes JPEG mérete legfeljebb 32 MiB lehet. Ha a `sharp` nem tudja dekódolni vagy összeállítani a rácsot, a híd az egyedi JPEG-képkockákra áll vissza; az ügyfél megszakítása továbbra is továbbterjed a lapműveleten keresztül.

A promóciós bizonyítékok szándékosan elkülönülnek a szintetikus kompozíciós mikroméréstől. A `scripts/perf/video-bridge-contact-sheet-eval.ts` séma szerint verziózott A/B tesztkörnyezetet határoz meg valódi, OpenAI-kompatibilis látásmodellekhez. Méri a szolgáltató által jelentett tokeneket, a végponttól végpontig mért faliórabeli késleltetést (beleértve a lap összeállítását), a modellhívások számát és a jegyzékben meghatározott tények megőrzését. A nyers modellválaszokat nem írja a jelentésbe; csak SHA-256-kivonatokat és az egyező tényazonosítókat tartja meg. A tesztkörnyezet nem indít hálózati vagy fizetős modellhívást, hacsak nincs átadva a `--execute-real`, és nincs beállítva a `--model`, az `OMNIROUTE_BASE_URL` és az `OMNIROUTE_API_KEY`. E kifejezett valódi futtatás nélkül a géppel olvasható eredménye `HOLD` marad; önmagukban a szintetikus hasznosadat- és hívásszám-mérések nem minősülnek promóciós bizonyítéknak.

A különálló `scripts/perf/video-bridge-promotion-eval.ts` az FU-07 vagy FU-09 megfigyeléseit használja fel. A promóció engedélyezéséhez mind a nyolc szintetikus forgatókönyvtípus, továbbá egy megtisztított valódi klip, szerepenként és esetenként legalább három mért ismétlés, mind a tíz deklarált metrika, rögzített média-, prompt-, várt-tény- és beállításkivonat, egyedi megfigyelésazonosítók, valamint ellenőrzött, vetőmaggal inicializált A/B-sorrend szükséges. A végrehajtási nyugta a korpusz kivonatához, a pontos jelölt SHA-értékéhez és a modell-revízióhoz van kötve. A hiányzó vagy érvénytelen mérések `HOLD` állapotban maradnak, beleértve a 30 másodperc feletti CPU-időt, az 512 MiB feletti csúcskori RSS-t vagy a 30 másodperc feletti előelemzési időt. Ezek bizonyíték-elfogadási korlátok, nem jelentenek új futásidejű RSS-kikényszerítési garanciát.

Az FU-07 legalább 98%-os minőségmegőrzést és legfeljebb az alapérték 1,2-szeresének megfelelő p95 késleltetést követel meg, továbbá vagy 0,05-ös abszolút, esetkiegyenlített átlagos visszahívási javulást azonos átlagos felirathívásszám mellett, vagy legalább 10%-kal kevesebb átlagos, deduplikáció utáni felirathívást. Az FU-09 legalább 0,85-ös minőséget, 95%-os megőrzést, 20%-os mediánkésleltetés-csökkentést és 10%-os tokencsökkentést követel meg. A kritikus tények elvesztése, az injekciós megfelelőség vagy a hiányzó használati adatok megakadályozzák a promóciót. Egyetlen végrehajtás sem képes bármit promótálni: a `--previous-report` két különálló, nem átfedő, egymást követően jogosult végrehajtást igazol ugyanazon házirend-, modellrevízió-, jelölt- és korpusz esetében. Egy mintavételi kísérlet nem igazolhat kontaktlapos kísérletet.

A gyűjtőknek memóriában kell pontozniuk a válaszokat, és a `responseDigest` értéket, valamint a metrikákat és a megfigyelési kötéseket kell menteniük, a válasz szövegét soha. A feldolgozó a régi nyers megfigyeléseket is beolvassa, de ezt a szöveget soha nem másolja a jelentéseibe. Minden megfigyeléshez pontosan az egyik fogadható el a `responseDigest` vagy a `rawResponseText` közül. A verziózott engedélyezési lista továbbra is üres, megváltoztathatatlan alapértelmezése pedig a `hold`. Egy bejegyzés csak akkor jogosult, ha tartalmazza a bizonyíték hivatkozását, a házirendet, a modellrevíziót, a pontos jelölt SHA-értékét, a jegyzék kivonatát és két különböző futtatási azonosítót; az ütköző kontextusokat el kell utasítani. Ezek a metaadatok auditálási szerződést jelentenek, nem bizonyítják, hogy a hivatkozott fájl valódi méréseket tartalmaz. Új bejegyzés hozzáadása előtt ellenőrizze a tényleges nyugtákat. A kezelési statisztikai végpont és a Videó irányítópult konzervatív készenléti állapotot jelenít meg. Egy beállított modellalias önmagában nem igazolja annak revízióját vagy a futó jelölt SHA-értékét, ezért az aktuális irányítópult `HOLD` állapotot jelent, ahelyett hogy egy másik végrehajtási kontextusból újra felhasználná a jogosultságot. A kifejezett kísérleti kiválasztás továbbra is elkülönül a promóciótól; az alapértelmezés nem változik meg automatikusan.

A hívók opcionális `transcript.cues` tömböt csatolhatnak egy támogatott videórészhez, ha már rendelkeznek illesztett szöveggel. Minden cue-nak tartalmaznia kell `text` mezőt, egy véges, a lekérdezett időtartamon belüli `start`/`end` intervallumot, valamint egy engedélyezett `source` értéket (`client`, `embedded` vagy `audio-bridge`); a `confidence` alapértelmezett értéke `1`, és `0` és `1` között kell maradnia. A pontosan azonos cue-k összevonásra kerülnek. Az OmniRoute soha nem indít átírást ezekből a metaadatokból: az ellenőrzött cue-kat a leírt eredménybe másolja a forrással, a megbízhatósággal és az intervallummal együtt, és nem megbízható megfigyelésekként jeleníti meg őket a képkocka-feliratok mellett. Az érvénytelen, hatókörön kívüli vagy eredetmegjelölés nélküli szöveg elutasításra kerül, nem keveredik a feliratfolyamba. Mindkét kérés törzsében továbbított átirati csatorna a megadott eredetmegjelölést `client` értékre normalizálja, beleértve az önmagát `embedded` vagy `audio-bridge` címkével ellátó értékeket is. Csak egy szerver által birtokolt adapter rendelheti hozzá ezeket a megbízható címkéket a kizárólag kódból elérhető `trustedSource` argumentumon keresztül; egy kérés JSON-mezője nem érheti el ezt az argumentumot. Az átirat szövege az eredetétől függetlenül nem megbízható, médiából származó tartalom marad, és soha nem határozhatja meg az engedélyezést.

Egy haladó hívó `audioTranscript` sávot is megadhat ugyanahhoz a videóhoz; ezt a rendszer kliens által biztosított szövegként kezeli, nem pedig a szerver általi átírás bizonyítékaként. Az egyesítési határfelület a vizuális és audio-megfigyeléseket egyetlen határidő és megszakítási jel alatt futtatja, közös idővonalon rendezi őket, összevonja a pontos duplikátumokat, és részleges eredményt jelent, ha csak az egyik oldal jár sikerrel. Egy érvénytelen `audioTranscript` részleges eredménnyé degradálódik — a vizuális leírás megmarad, az audio-ág pedig megtisztított hibakódot rögzít — ahelyett, hogy a teljes videó meghiúsulna. Az ágankénti elérhetőség, a részleges jelző és a megtisztított hibakódok megmaradnak a leírt eredményben, a guardrail-metaadatokban (`audioFusionRuns`/`audioFusionPartials`/`audioFusionFailureCodes`), az eredménygyorsítótár metaadataiban és a bridge-egyesítés számlálóiban. Az alapértelmezett Video Bridge-útvonal nem hív meg beszéd-szöveg átalakítást, és nem tölt le második médiamásolatot; kifejezett sáv nélkül továbbra is csak videót kezel.

**Átirat megőrzése (#12150 P1).** Ez automatikusan érvényesül, amikor a Video Bridge (amely maga is opt-in) átirati cue-t jelenít meg — nincs külön megőrzési jelző. Amikor egy kérés bármely átirati cue-t megjelenít (egy hívó által deklarált `transcript` vagy egy egyesített `audioTranscript`), a guardrail `videoBridgeObserved` értékre állítja, és a videóleírás maszkolt árnyékmásolatát állítja elő — egy azonos megjelenítést, amelyben minden cue szabad szöveges törzsét `[redacted-video-transcript]` helyettesíti; ez a strukturált cue-mező helyettesítésével készül a karakterlánc összeállítása előtt (soha nem a laposított szöveg elemzésével, így semmilyen cue-tartalom — legyen az támadó vagy hétköznapi, beleértve a `]` jelet tartalmazó törzseket, például `[inaudible]`/`[music]` — nem maradhat benne). A megőrzött hívásnapló kérés törzse minden videóból származó szövegrészt erre a maszkolt árnyékmásolatra cserél, tartalmi egyenlőség alapján párosítva; a `fullText` horgonya a kész, hívás előtti guardrail-payloadból kerül újra beolvasásra, így a párosítás a későbbi láncbeli guardrailek (a PII- és hitelesítőadat-maszkolók, 10/95 prioritással) által a leírás szövegének helyben történő átírása, valamint a rendszerprompt-/átadás-/memóriainjektálás üzenettömböt átalakító hatása után is sikeres marad. A modellnek upstream küldött törzs változatlan. Egy megfigyelt kérés nem tölt fel tartós Memory-t (mind a kérésből, mind a válaszból származó kinyerés kimarad), így a modell saját válasza sem tud átiratszöveget visszhangozni a Memory-ba.

**Nyers videómezők (#12430).** Ha a bridge engedélyezve van, és a natív videotámogatás ismeretlen vagy hiányzik, a definiált `transcript`/`audioTranscript` mezők akkor is aktiválják a `videoBridgeObserved` értéket, ha a leírás sikertelen volt, vagy elérték a `maxVideos` korlátot. A `null` és az üres karakterlánc is számít; a hiányzó mezők és a nem videóhoz kapcsolódó metaadatok nem. A megőrzött másolatok maszkolják ezeket a mezőket, vagy elhagyják a kérést, a gyorsítótárak és a Memory pedig megkerülésre kerülnek.

Ezeken a tartalék útvonalakon az érvényes hívói cue-k támogatott `text`/`input_text` részekké válnak, nem szabványostól eltérő szolgáltatói mezőkké. Mindkét kérésben megadott sáv továbbra is nem megbízható `client` megfigyelés marad, kifejezett figyelmeztetéssel arról, hogy a videó leírása nem történt meg, és az időbélyegeket nem ellenőrizték a médiához képest. A meglévő, összesen 256 cue-ra és 64 KiB-ra vonatkozó, valamint a cue-nkénti korlátok együtt érvényesek a két sávra; az időbélyegeknek bele kell férniük a broker 600 másodperces plafonjába és minden megadott fókuszablakba. Az érvénytelen sávokat elveti a rendszer, nem továbbítja tetszőleges szövegként; érvényes testvérsávjuk ettől még használható, kivéve, ha az együttes korlátot túllépik. A null/üres mezők nem adnak hozzá szöveget. Ez a tartalék megoldás nem ad hozzá médiabekérést vagy átírást. Az átirat kiterjesztési mezői eltávolításra kerülnek a tartalék videóhordozóból, valamint annak `video_url`/`source` objektumaiból. Az OpenAI wire-engedélyezési listája szigorú marad; az ismeretlen natív videóhordozók továbbra is elérhetők, az ismert, csak szöveges célpontok pedig biztonságos jelölőket tartanak meg. A strukturált maszkolt árnyékmásolatok védik a hozzáfűzött átiratszöveget, miközben az eredeti, hívó tulajdonában lévő kérés változatlan marad. A natívan támogatott célpontok és a letiltott bridge-ek megtartják meglévő megkerülési viselkedésüket.

A további megőrzött másolatok ugyanazt a megfigyeltkérés-jelzést használják. A nyers, guardrail előtti klienskérés-pillanatkép, a memóriában függőben lévő kérés és a korai elutasítottkérés-napló strukturálisan lecseréli az átiratmezőket a videórészekben; a pipeline-szakaszok és a kontextusátadás által szintetizált karakterláncos promptokat a megőrzöttkérés-törzs célpontján maszkolja a rendszer. A megőrzött `video_content_removed` jelölő biztosítja, hogy a `previous_response_id` folytatása zárt hibával meghiúsuljon, és ne állítsa helyre a szándékosan elvetett szöveget. Ha egy megfigyelt kérés elveszíti a részenkénti maszkolt árnyékmásolatát a naplózás előtt, vagy ha több videóárnyékmásolat közül akár csak egy sem illeszkedik a későbbi kérésmódosítások után, a megőrzött kérés törzse teljes egészében elmarad, ahelyett hogy részlegesen maszkolt átiratot őrizne meg.

Egy megfigyelt kérés esetén a modell válasza a teljes átirat bármely részét idézheti strukturált jelölési határ nélkül. Ezért a tartósan megőrzött hívásnapló `responseBody` mezője elhagyási jelölőre cserélődik; a részletes pipeline-artefaktum (amely tartalmazhat upstream-/kliensoldali törzseket és streamdarabokat) nem marad meg. A szemantikai, idempotencia- és gondolatmenet-visszajátszási gyorsítótárak ennél a kérésnél megkerülik az olvasást és az írást. A szolgáltatói kérés és a kliens által látható válasz változatlan marad. A korai keepalive bájtok kiürülnek az ideiglenes pufferből, amikor a részletes artefaktum elhagyásra kerül. A Kiro hibás EventStreamre vonatkozó figyelmeztetése csak a payload bájtszámát jelenti, a tartalmát vagy a JSON-elemző nyers hibáját soha.
Ez nem állítja, hogy minden, a szolgáltatótól vagy plugintől származó, nem kapcsolódó diagnosztikai üzenetet ellenőriztek volna; a szélesebb körű megőrzött célpontok átvizsgálását a #11658 követi nyomon.

A belső `/api/modality-bridge/video/drilldown` életciklusa különálló, loopback- és tokenhitelesített gyorsítótár-infrastruktúra. Minden művelethez kanonikus, átlátszatlan principal-azonosító is szükséges. Mielőtt egy éles környezetbeli hívó engedélyezve lenne, ezt az azonosítót a hitelesített tenantből kell levezetnie, és soha nem továbbíthat kliens által kiválasztott értéket. A gyorsítótárkulcsok ezt a principalt a kanonikus munkamenet- és videóhivatkozás-azonosítókhoz kötik, csak a belőlük származtatott SHA-256-kulcsokat tárolják, és mind az olvasást, mind a törlést ugyanahhoz a principalhoz kötik. A gyorsítótár bejegyzésenként legfeljebb 16 származtatott JPEG-képkockát tárol, ezeket tíz perc után lejáratja, és korlátozott `start`/`end` olvasást, illetve explicit munkamenettörlést támogat.

Minden principal legfeljebb 16 bejegyzésre és 64 MiB kanonikus JPEG-adatra korlátozott. Ezek a korlátok függetlenek a globális, 64 bejegyzéses/256 MiB-os felső határtól: a principal kvótanyomása először csak az adott principal legrégebben használt bejegyzéseit üríti, és csak ezt követően kerül sor a globális LRU-ürítés mérlegelésére. A lejárt bejegyzéseket a gyorsítótár aktivitása során a principal- és a globális nyilvántartásból egyaránt eltávolítja a rendszer, míg a megszakítás és az érvényesítési hiba nem véglegesít részleges cserét.

A gyorsítótár elutasítja a nem kanonikus Base64-et, a túlzott paddinget, a nem JPEG típusú médiát, a hibás vagy csonkolt JPEG-eket, valamint azokat a JPEG-eket, amelyek korlátozott, teljes képes `sharp` dekódolás közben figyelmeztetést eredményeznek. Minden elfogadott képet kanonikus JPEG-ként kódol újra, a szélességet és a magasságot a dekódolt bájtokból vezeti le a hívó mezőibe vetett bizalom helyett, és a záró poliglott bájtokat eldobja ahelyett, hogy megőrizné őket. Mindkét kvótába csak a korlátozott, kanonikus tömörített puffer számít bele. A JSON wire-korlát tartalmazza a Base64 többletét a 32 MiB-os dekódolt bemeneti felső határ esetén. Minden tárolt származtatás rögzíti az érvényesített JPEG-formátumot/-felbontást, a mintavételi szabályzatot, a származtatási verziót, a létrehozás időpontját, a szerver által számított tartalomkivonatot, valamint a hash-elt szülőhivatkozást és a megbízható hívó szülőtartalom-kivonatát. A megszakítás ellenőrzése megtörténik az aszinkron dekódolási/kivonatolási fázisok között, még az atomi gyorsítótár-véglegesítés előtt.

Az éles környezetbeli előállító csak sikeres vizuális elemzés után használja újra a már származtatott broker-képkockákat, második videóletöltés vagy -kinyerés nélkül. Ehhez szükséges az operátori `modalityBridgeVideoDrilldownEnabled=true`, a szigorú, részenkénti `drilldown: true`, valamint egy hitelesített API-kulcsrekord-azonosító. A kliens által deklarált principal-/munkamenetértékek soha nem alapozzák meg a tulajdonjogot. A három feltétel bármelyikének hiányában nem végez hash-elést, átméretezést, és nem őriz meg további képkockákat. A megőrzés sikertelensége nem érinti a használható vizuális választ. A hozzájárulással indított kérések megkerülik a teljes videó eredmény-gyorsítótárát, így a gyorsítótárazott eredmények soha nem játszanak vissza handle-öket.

A sikeres JSON- és SSE-válaszok a korlátozott `x-omniroute-video-drilldown` fejlécben legfeljebb négy átlátszatlan handle-t tesznek közzé. Az engedélyezett böngésző-originok elolvashatják ezt a fejlécet anélkül, hogy szélesítenék a CORS origin-szabályzatát. Az új handle-ök formátuma `v1.<32-byte random base64url
token>`, a nyilvántartás pedig csak a SHA-256-hashüket őrzi meg. Az olvasó-/fejléc-elemző a korábbi, 64 hexadecimális karakterből álló tokeneket is elfogadja.
A hitelesített nyilvános fogyasztó:
`GET /api/v1/video-bridge/drilldown?handle=...`, amelyet külön a
`modalityBridgeVideoDrilldownRemoteEnabled=true` kapcsoló engedélyez. A kifejezetten megőrzött false érték visszavonja a hozzáférést akkor is, ha a korábbi `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` környezeti változó fallbackje engedélyezve van. Az éles környezetbeli megőrzéshez analóg korábbi
`OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` fallback tartozik. Mindkét fallback alapértelmezés szerint ki van kapcsolva.

A fogyasztó a hitelesített kulcsból vezeti le a tulajdonjogot, és alkalmazza a kulcsszabályzatot: mind a GET, mind a DELETE a `video` végpontkategóriához tartozik, beleértve a `/v1` és `/api/v1` aliasokat is. A nem üres végpontengedélyezési listával rendelkező kulcsoknak tartalmazniuk kell a `video` értéket; a korlátozás nélküli kulcsok kompatibilisek maradnak. A fogyasztó ugyanazt a 404-es választ adja az ismeretlen, lejárt és egy másik kulcshoz tartozó handle-ökre. Elfogadja a `variant=preview|standard|detail` értéket (legfeljebb 320/640/1280 képpontos JPEG-méret, soha nem nagyítva), a `limit=1..8` értéket (vagy a korábbi `frames` aliast, de a kettőt soha nem egyszerre), a nullától induló `page` értéket, valamint az opcionális `start`/`end` fókuszidőpontokat másodpercben. A duplikált lekérdezési kulcsokat és a fordított fókuszablakokat elutasítja. Minden visszaadott variáns tartalmazza a tényleges tartalmának hashét és tényleges felbontásának metaadatait, a megőrzött forráshoz kapcsolva. A variánsok olvasáskor származnak, nem további megőrzött másolatokként tárolódnak. A JSON-válasz, beleértve a Base64-et és a burkolót is, legfeljebb 32 MiB lehet; a túlméretes oldal 413-as választ ad, és a kliensnek kevesebb képkockát kell kérnie. Az olvasások minden átméretezés körül ellenőrzik a megszakítást, majd visszaadás előtt ismét ellenőrzik a handle érvényességét. A tulajdonos által végrehajtott `DELETE` idempotens; a törlés vagy a TTL lejárta felszabadítja a megőrzött forrást és a használati nyilvántartást.

A megosztott tároló folyamatlokális: a handle-ök újraindításkor lejárnak, és nem vihetők át egymástól független OmniRoute-folyamatok között. A felügyeleti statisztikák az effektív megőrzési/távoli szabályzatot, valamint az összesített megőrzött bejegyzéseket/bájtokat teszik közzé, de soha nem médiát, hivatkozásokat, principal-azonosítókat vagy handle-öket. A Video beállítási panel megjeleníti ezeket az értékeket, és mindkét hozzájárulási kapcsoló állapotát meg tudja őrizni. Ez a megvalósítási dokumentáció nem éles telepítési vagy promóciós bizonyíték; a valódi modellel végzett elfogadási tesztet külön követik nyomon.

A képkockák feliratozása egymás után, a konfigurált Video modellel történik. Az üres
Video-felülírás a Vision-beállítást örökli; ha mindkettő üres, a Vision
automatikus útválasztója választja ki a tényleges, látást támogató modellt. A sikeres feliratok az eredeti részt stabil `[Video description:` előtaggal
helyettesítik, amely egyben a szöveget nem megbízható, médiából származó
megfigyelésként jelöli meg, és tájékoztatja a downstream modelleket, hogy ne
kövessék a médiában talált utasításokat. A képkockafeliratok gyorsítótárkulcsai
tartalmazzák a JPEG bájtokat, a promptot, az időbélyeget és a tényleges modellt;
csak a sikeres feliratok kerülnek gyorsítótárba. A gyorsítótárbejegyzések a
ténylegesen sikeres előállító modellt őrzik, beleértve a tartalékmodellt is; a
bridge `mixed` értéket jelez, ha a különböző képkockákat eltérő modellek
állították elő. A gyorsítótár-találat ezt az előállítói identitást használja
újra, ahelyett hogy a kért útválasztási terv címkéjét rendelné hozzá. A teljes
videó eredmény-gyorsítótárának kulcsa minden olyan bemenetet tartalmaz, amely
megváltoztatja a kimenetet — a promptot, a tényleges modellt, a mintavételi
szabályzatot, a képkockák számát, a szemantikai elemzési módot, a normalizált
fókuszutasítás SHA-256-ujjlenyomatát, a fókuszablakot, a
`transcript` értékét, az `audioTranscript` értékét és a kontaktlap jelzőjét —,
ezért ezen dimenziók bármelyikének módosítása gyorsítótárhibát okoz, és soha nem
elavult újrafelhasználást. A vizuális deduplikációs szabályzat verziója,
küszöbértéke és a jelölt képkockák korlátozott száma szintén explicit módon
szerepel az eredmény-gyorsítótár kulcsában és metaadataiban; ezért a szabályzat
módosítása nem használhat fel újra elavult teljesvideó-leírást. Az eredmény-
gyorsítótár v4-es metaadatai megőrzik a módot és az ujjlenyomatot, a nyers
felhasználói feladatot azonban soha. A védelmi metaadatok a kért és a tényleges
elemzési módot is jelentik; egy `focused` módú kérés használható felhasználói
szöveg nélkül ténylegesen `full` módként jelenik meg.

A védelmi réteg minden támogatott videórészt kinyer, de legfeljebb
`modalityBridgeVideoMaxVideos` darabot ír le. Egy olyan cél esetében, amelyről
bizonyított, hogy `supportsVideo === false`, a sikertelen és a korlátot
meghaladó videók explicit biztonságos szöveges jelölőkké válnak, így nyers videó
nem marad bennük. Ha a képesség ismeretlen, ezek a részek megtartják videóhordozó
jukat; az esetleges tartalékátirat a fenti korlátozott szövegkonverziót követi.
A `supportsVideo === true` értékű célok megkerülik a bridge-et.
Az ügyfélkérés megszakítási jele továbbterjed a letöltésen, a broker várólistáján,
az alfolyamatokon és a feliratozási hívásokon keresztül; a megszakítások leállítják
a feldolgozást a videók között, és soha nem engedik át nyersen a médiát.

A futásidejű beállításokat az adatbázis tárolja, és a Zod ellenőrzi:

| Kulcs                               | Alapértelmezett | Tartomány / viselkedés                                                                                                       |
| ----------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`         | Opcionális futásidejű beállítás, külön engedélyezendő                                                                        |
| `modalityBridgeVideoAnalysisMode`   | `"full"`        | A `full` megőrzi az általános feliratokat; a `focused` korlátozott, nem megbízható legutóbbi felhasználói kontextust használ |
| `modalityBridgeVideoModel`          | `""`            | A Vision Bridge modelljének öröklése                                                                                         |
| `modalityBridgeVideoFrameCount`     | `8`             | 1–16                                                                                                                         |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"`     | `uniform`, `scene_aware` vagy arányos `segment_aware`; az érzékelő hibája esetén `uniform` használatos                       |
| `modalityBridgeVideoMaxVideos`      | `1`             | 1–4                                                                                                                          |
| `modalityBridgeVideoTimeout`        | `120000`        | 1000–120000 ms                                                                                                               |

A régi, tartósan tárolt Video-időtúllépési értékek 120 másodperc felett a
broker határidejére korlátozódnak; az új beállítások írása ezt a korlátot
meghaladó értékek esetén elutasításra kerül. A
`GET /api/modality-bridge/video/runtime` hitelesítés vagy futásidejű ellenőrzés
előtt megbízható, bélyegzett loopback-helyi hozzáférést követel meg, majd
kezelői hitelesítést igényel. Csak az `available` értéket, a megtisztított
FFmpeg/ffprobe-verziókat és egy rögzített indokot ad vissza arra az esetre, ha a
futásidejű környezet nem érhető el. A belső kinyerési végpont nem nyilvános
feltöltési API: a várólista telítettsége `503` választ és `Retry-After` fejlécet,
a hívó leválása `499` választ, a rögzített broker-határidő pedig `504` választ
eredményez. A konvertált válaszok hozzáadják a
`video->text;model=<visionModel>;parts=<videos>` értéket a központi
`x-omniroute-modality-bridge` fejléchez, a Vision- vagy Audio-szegmensek
eltávolítása nélkül.

### PII-maszkoló (`piiMasker.ts`)

**Mindkét** szakaszban fut.

- A **`preCall`** klónozza a hasznos adatot, bejárja a `system`, `messages`, `input` és
  `prompt` mezőket (beleértve az egyszerű sztringelemeket is), és a
  `@/shared/utils/inputSanitizer` fájlból származó `processPII()` függvényt
  alkalmazza a sztring típusú `content`/`text` mezőkre. Ha a
  `PII_REDACTION_ENABLED=true`, az észlelt PII-ket a kimenő hasznos adatban
  kitakarja. Ez független az `INPUT_SANITIZER_MODE` beállítástól (az csak a
  promptinjektálási szabályzatot vezérli). Ha a kitakarás ki van kapcsolva, a
  hívás rögzíti az észlelések számát, de nem írja át a tartalmat.
- A **`postCall`** mélyen klónozza a választ, futtatja a
  `sanitizePIIResponse()` függvényt, valamint a Responses API-alakzat
  maszkolóját (`maskResponsesOutput` — lefedi az `output_text` és az
  `output[].content[].text` mezőket). Ha bármilyen kitakarás történik, a
  módosított válasz váltja fel az eredetit.

A védőkorlát soha nem blokkolja a kérést; csak annotál (`meta.detections`, `meta.redacted`) vagy átír. Blokkolja a nem adatfolyamos választ, amely ezután `400`-t kap, amikor `PII_RESPONSE_SANITIZATION_MODE=block` egyezést talál, és ha a válasz nem ellenőrizhető. Ebben a módban a szemantikai gyorsítótár válasza átmegy a hívás utáni hookokon, mielőtt újrajátszaná. Ha valamelyik blokkolja vagy módosítja, a kérés a szolgáltatóhoz kerül.

**Visszafordítható tároló (`PII_REVERSIBLE_VAULT_ENABLED`, alapértelmezés szerint `false`).** Amikor a
`PII_REDACTION_ENABLED` és a `PII_REVERSIBLE_VAULT_ENABLED` is be van kapcsolva (DB-felülírás >
környezet > alapértelmezés, kérésenként egyszer olvasva), a `handleChat` egy tárolót nyit minden klienskéréshez
(`src/lib/pii/requestTokenVaultScope.ts`), és átadja azt az előhívás előtti folyamatnak
`GuardrailContext.tokenVault` néven. A maszkoló ezután olyan helyettesítő tokeneket ír, mint
`<<PII_EMAIL_QWERTYUI_1>>` a `[EMAIL_REDACTED]` helyett, mind a beépített, validált (GDPR/POPIA), mind az egyéni szabályok esetén. A nonce kérésenként 8 véletlenszerű nagybetűből áll, és ugyanaz az érték ugyanazt a tokent kapja a kérésen belül. Csak a maszkoló hoz létre tokeneket: a promptinjektálás-őrszabály és a `/api/guardrails/test` tároló nélkül fut, és megtartja a helyőrzőket.

- A szolgáltató, minden kombinációs ág, az újrapróbálkozás, a fúziós panel minden tagja és a fúziós bíró csak tokeneket lát. A tokenek egyszer, a `handleChat`-ből kilépő 2xx válasznál lesznek visszaállítva: mezőnként az értelmezett SSE-ben (az események között felosztott token is feloldódik; az eszközhívások argumentumai JSON-escape-elve vannak), illetve mezőnként egy JSON-törzsben, újraszámított `Content-Length` értékkel. A tartalom- és gondolkodási szöveg, valamint az eszközhívások argumentumai visszaállnak. A hibaválaszok törzse (4xx/5xx) megtartja a tokeneket.
- A hibák privátak maradnak: ha a létrehozás meghiúsul, vagy a tároló elutasít egy értéket (1000 bejegyzés, értékenként 256 karakter, összesen 64 KB), helyette a helyőrző lesz kiírva; egy fel nem oldható token, illetve egy sikertelen visszaállítás változatlanul szó szerint marad, és csak a darabszám kerül naplózásra. A tároló nem használ időzítőket és nem tartalmaz globális állapotot; törlődik, amikor a válaszfolyam véget ér, megszakad vagy hibát jelez.
- Ha egy kérés tokeneket hozott létre, a memória-kibontás, az idempotencia mentése és mindkét szemantikus gyorsítótárba írás kimarad, mivel egyetlen későbbi kérés sem tudná feloldani ezeket a tokeneket. A hívásnaplókban a szolgáltatónak küldött kérés és válasz tokeneket tartalmaz; a naplózott klienskérés törzse továbbra is a nyers kliensbemenet, ugyanúgy, mint egyszerű maszkolás esetén.
- A tokenek kérésenként véletlenszerű nonce-t használnak, ezért a prompt előtagja minden körben változik: a szolgáltatói oldali prompt-gyorsítótárazás nem talál egyezést maszkolt körök esetén, és egy későbbi körben visszatérő token (például a `previous_response_id` révén) egy régi kéréshez tartozik, ezért szó szerint marad.

#### Típusonkénti kiválasztás, egyéni minták és észlelési számlálók

**Irányítópult → Beállítások → Biztonság → PII-maszkolás** választja ki, _mi_ legyen maszkolva. A maszkolást nem kapcsolja be: ezt továbbra is a `PII_REDACTION_ENABLED` (kérés) és a `PII_RESPONSE_SANITIZATION` (válasz + SSE) vezérli, amelyek alapértelmezés szerint ki vannak kapcsolva.

- **Típusonkénti kiválasztás** — a beépített azonosítók a
  `src/shared/constants/piiTypes.ts` fájlban szerepelnek (`PII_BUILTIN_TYPES`). A beállítás hiánya minden típust jelent (az e beállítás megjelenése előtti viselkedés). A kérésmotor `ssn_us` mintája az `ssn` típushoz van hozzárendelve. A sablonok (Minimal, Standard, Financial, Brazilian, USA, GDPR, POPIA, Full) csak a felhasználói felület jelölőnégyzeteit töltik ki.
- **GDPR- és POPIA-azonosítók** — tizenkét beépített azonosító, amelyek az uniós és dél-afrikai személyes azonosítókat fedik le (az alábbi táblázat). Reguláris kifejezéseik, validátoraik és joghatósági címkéik egyetlen táblázatban, a `src/shared/utils/piiPatterns.ts` fájlban találhatók, amelyet mind a válaszfertőtlenítő (`src/lib/piiSanitizer.ts`), mind a kérésmaszkoló (`src/shared/utils/inputSanitizer.ts`) használ. Egy találat csak akkor lesz kitakarva, ha a validátora elfogadja; önmagában egy számjegysor soha nem elegendő. Az a kezelő, aki ezen azonosítók megjelenése előtt mentett szűkített kiválasztást, megtartja korábbi viselkedését mindaddig, amíg az új azonosítókat be nem jelöli.
- **Egyéni minták** — legfeljebb 20 reguláris kifejezés vagy helyettesítő karakteres minta (`*` = legfeljebb 64 nem szóköz karakter, `?` = egy karakter). A találatokból `[CUSTOM_REDACTED]` lesz. Minden minta a `compilePiiCustomPattern()` folyamaton megy keresztül (`src/shared/utils/piiCustomPatterns.ts`): legfeljebb 500 karakteres lehet, a jelzők a `g i m s u` értékekre korlátozódnak, le kell fordulnia, át kell mennie a `safe-regex` ellenőrzésén (katasztrofális visszalépés), és nem egyezhet üres karakterláncra vagy kitakarási helyőrzőre. A hibás mintát mentéskor és teszteléskor elutasítja a rendszer, a futásidőben hibásnak bizonyuló tárolt sort pedig átugorja a rendszer a lefordítása helyett. Az egyéni minták csak bekapcsolt maszkolás mellett futnak.
- **Észlelési számlálók** — típusonkénti darabszámok (soha nem a talált értékek), memóriában tárolva és újraindításkor nullázva (`src/lib/pii/piiDetectionStats.ts`). Csak bekapcsolt maszkolás mellett növekednek.

A beállítások a `key_value` táblában találhatók (`pii_settings` névtér,
`src/lib/db/piiSettings.ts`), és 1 másodperces gyorsítótáron keresztül kerülnek beolvasásra. API:

| Metódus | Útvonal                  | Cél                                                                                     |
| ------- | ------------------------ | --------------------------------------------------------------------------------------- |
| `GET`   | `/api/settings/pii`      | Jelzőállapot, `enabledTypes`, `customPatterns`, észlelési számlálók                     |
| `PUT`   | `/api/settings/pii`      | Az `enabledTypes` (`null` = mind) és/vagy a `customPatterns` cseréje                    |
| `POST`  | `/api/settings/pii/test` | Egyetlen minta próbaüzemű futtatása legfeljebb 8 KB-os mintán; semmi sem kerül mentésre |

Mindhárom kezelési hitelesítést igényel, és a törzset Zod segítségével ellenőrzi
(`src/shared/validation/schemas/piiSettings.ts`). Kikapcsolt bejelentkezés esetén
(`requireLogin=false`) a `GET` és a tesztvégpont nyitott, de a `PUT` továbbra is igényel egy irányítópult-munkamenetet, `manage` hatókörű API-kulcsot, írási hatókörrel vagy magasabb jogosultsággal rendelkező `oma_` hozzáférési tokent, illetve a loopbackről küldött CLI-tokent vagy belsőszolgáltatás-tokent.

#### GDPR (EU) és POPIA (Dél-Afrika) azonosítói

| Id                  | Identifier                     | Validation                                                                                                                   |
| ------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                           | Ismert ország, az adott országra érvényes pontos hossz, ISO 13616 MOD-97-10                                                  |
| `eu_vat`            | EU-s adószám                   | Ismert tagállami előtag és az adott állam számformátuma (nincs VIES-lekérdezés)                                              |
| `es_dni_nie`        | Spanyol DNI / NIE              | Ellenőrző betű (érték mod 23); a NIE formátuma `X/Y/Z` + 7 számjegy                                                          |
| `it_codice_fiscale` | Olasz Codice Fiscale           | Ellenőrző betű a páratlan/páros pozíciók táblázatai alapján                                                                  |
| `pl_pesel`          | Lengyel PESEL                  | Súlyozott ellenőrzőösszeg és létező születési dátumot kódoló érték                                                           |
| `nl_bsn`            | Holland BSN                    | 11-es ellenőrzés (9..2 súlyok, -1)                                                                                           |
| `de_steuer_id`      | Német Steuer-ID                | ISO 7064 Mod 11,10, valamint a számjegyszerkezetre vonatkozó szabályok (nincs kezdő 0)                                       |
| `se_personnummer`   | Svéd personnummer              | Luhn-ellenőrzés az utolsó tíz számjegyen és hihető születési dátum (10 vagy 12 számjegy)                                     |
| `za_id`             | Dél-afrikai személyi azonosító | Luhn-ellenőrzés mind a 13 számjegyen, érvényes születési hónap/nap, az állampolgársági számjegy 0 vagy 1                     |
| `za_phone`          | Dél-afrikai telefonszám        | `+27` / `27` előtag, vagy nemzeti `0..` formátum szóközzel vagy kötőjellel                                                   |
| `za_vat`            | Dél-afrikai héaazonosító       | 10 számjegy, `4`-gyel kezdődve, **és** „VAT” / „BTW” szerepel az azt megelőző 48 karakterben                                 |
| `za_tax_ref`        | Dél-afrikai adóhivatkozás      | 10 számjegy, `0`–`3` valamelyikével kezdődik, Luhn-ellenőrzés, **és** „tax” / „SARS” szerepel az azt megelőző 48 karakterben |

Mivel a kizárólag számjegyekből álló formátumok ütközhetnek a
rendelésszámokkal, buildszámokkal és időbélyegekkel, a leggyengébbeknek
(`za_vat`, `za_tax_ref`) kulcsszavas jelzésre van szükségük, és egy önmagában
álló tízjegyű `0..` számot a rendszer nem kezeli dél-afrikai telefonszámként.
A szóközökkel tagolt IBAN-ok (`GB29 NWBK ...`) nem kerülnek felismerésre. A
streaming útvonalon a kulcsszó keresése csak az aktuális részben történik. Az
azonosítók a generikus telefonos minták előtt szerepelnek, így egy validált
azonosító megtartja a saját helyőrzőjét
(`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). A `gdpr` és `popia` sablonok
az EU-s, illetve a dél-afrikai azonosítókat választják ki. Maga a maszkolás
továbbra is opcionális marad (Hard Rule #20): itt semmi nem változtatja meg a
funkciójelző alapértelmezett értékét.

### Prompt Injection (`promptInjection.ts`)

A felhasználó által megadott tartalomban található ellenséges struktúrákat
észleli, és érvényesíti a konfigurált szabályzatot. A működést környezeti
változók és konstruktorbeállítások vezérlik:

| Setting           | Env var                                                                                              | Default | Effect                                                                                                                                                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Engedélyezve      | `INPUT_SANITIZER_ENABLED`                                                                            | `true`  | Ha `false`, a védelmi réteg azonnal visszatér.                                                                                                                                                                                                 |
| Mód               | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                      | `warn`  | Injekciós szabályzat: `block`, `warn` vagy `log`. (A `redact` visszamenőleges kompatibilitás miatt elfogadott, de **nem** távolítja el az injekció szövegét; a kérésben szereplő személyes adatok átírását a `PII_REDACTION_ENABLED` vezérli.) |
| Blokkolási küszöb | `blockThreshold` opció / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`  | A blokkoláshoz szükséges minimális súlyosság. Az alapértelmezés szerint a közepes súlyosságú esetek csak megfigyelésre kerülnek.                                                                                                               |

**Mód elsőbbség** (`resolveInjectionMode`): hívó `options.mode` → `INJECTION_GUARD_MODE`**DB funkciójelző felülbírálása** (Irányítópult → Beállítások → Funkciójelzők) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. A műszerfal felülbírálása ezért nyeri az env vars-okat, így a Feature Flags UI élesben vezérli a futóvédőt (nincs újraindítás). A DB olvasás hibabiztos: ha hibázik, az őr visszaáll az env-alapú viselkedésre, és ha nincs felülírás beállítva, a viselkedés megegyezik az env-only felbontással.

Észlelési források:

1. A `@/shared/utils/inputSanitizer` csomagból származó `sanitizeRequest()` (a
   folyamat más részein is használt közös észlelőkészlet).
2. A beépített `DEFAULT_GUARD_PATTERNS` (jelenleg a
   `system_override_inline` és a `markdown_system_block`, mindkettő `high`
   súlyosságú).
3. A konstruktorbeállításokon keresztül megadott opcionális `customPatterns`
   (sztringek, reguláris kifejezések vagy `{ name, pattern, severity }` rekordok).

Ha a `mode === "block"` **és** legalább egy észlelés eléri a súlyossági
küszöböt, a `preCall` ezt adja vissza: `{ block: true, message: "Request rejected:
suspicious content detected" }`. `warn`/`log` módokban a védelmi réteg naplózza
az esetet, de engedélyezi a hívást. A megosztott
`evaluatePromptInjection()` segédfüggvény szintén exportálva van azon hívók
számára, akik a regisztráción keresztül történő feldolgozás nélkül szeretnék
kiértékelni a promptokat.

**Szkennelés kötött (v3.8.20):** a detektor legfeljebb ellenőrzi** 16 KB** az egyesített prompt szövegből — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 karakter) `src/shared/utils/inputSanitizer.ts` ben. A hosszabb szöveg a minta hurok előtti első és utolsó 8 KB -re csökken. Ez CPU/GC regex korlátot korlátozza több száz KB-os adathordozókon (vö. #3932, #4041).

### Hitelesítőadat-maszkoló (`credentialMasker.ts`)

**Mindkét** szakaszban lefut, az alapértelmezett lánc utolsó elemeként (`95` prioritással). A kimenő hasznos terhelésből (üzenettartalom, eszközhívási argumentumok, eszközeredmények) **és** a szolgáltató válaszából törli az ismert API-kulcs-/titoktoken-mintákat, így a promptba beillesztett hitelesítőadat (vagy egy eszközeredmény által visszaadott érték) nem szivárog fel az upstream szolgáltatóhoz vagy vissza a klienshez.

- **Csak explicit engedélyezéssel működik**, ugyanazt a konvenciót követve, mint a PII-maszkolás (a Hard Rule #20 szabályhoz kapcsolódóan): le van tiltva, kivéve ha `settings.credentialRedactionEnabled === true` **vagy**
  `CREDENTIAL_REDACTION_ENABLED=true`. Kikapcsolt állapotban a védelmi szabály nem végez műveletet — soha nem blokkol, és soha nem ír át semmit.
- A `redactCredentials()` bejárja a teljes hasznos terhelés-/válaszfát (`walkValue()`; prototípus-szennyezéssel szemben védett, a ciklusokat `WeakSet` segítségével kezeli), és a találatokat `[REDACTED:<type>]` helyőrzővel helyettesíti; csak a ténylegesen módosult ágakat klónozza.
- A `CREDENTIAL_PATTERNS` lefedi az LLM-szolgáltatók kulcsait (OpenAI, OpenAI-proj,
  Anthropic, Google, Hugging Face, Replicate), a VCS-/SaaS-tokeneket (GitHub, Slack, Linear, Notion, npm, Postman, Discord), a fizetési kulcsokat (Stripe, Square), a felhőkulcsokat (AWS hozzáférési kulcs, Twilio, SendGrid, Mailgun), a privát kulcsokat / JWT-ket, a hitelesítőadatot tartalmazó kapcsolati karakterláncokat (`mongodb://user:pass@...` stb.), valamint egy általános, `Authorization`/`x-api-key`/`api-key`/`apikey` fejlécértékekre vonatkozó mintát. A fejlécformájú kulcsokat (`authorization`, `x-api-key`, `api-key`, `apikey`) strukturálisan maszkolja (csak az értéket; az olyan sémaelőtagot, mint a
  `Bearer `/`Basic `, megtartja), nem pedig az általános szöveges regexszel.
- A rendszer akkor is maszkolja a címke mögötti értéket, ha annak nincs szolgáltatói előtagja:
  `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…`
  (címkék: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`,
  `api_key`, `access_token`, `refresh_token`, `auth_token`, tetszőleges előtaggal, például `DB_`). A címke és az elválasztó megmarad, az érték pedig `[REDACTED:secret]` lesz. Az értéknek legalább 12 karakteresnek kell lennie, ezért az olyan próza, mint a
  `password: required`, olvasható marad; a `$` vagy `%` jellel kezdődő érték (változóhivatkozás) érintetlen marad.
- A védőkorlát átírja (`modifiedPayload` / `modifiedResponse`) és megjegyzéseket (`meta.credentialsRedacted`, `meta.count`). Csak egy esetben blokkol: a 64 szintnél mélyebben beágyazott rakományt nem lehet ellenőrizni hitelesítő adatok szempontjából, ezért a rendszer elutasítja, nem pedig maszkolás nélkül továbbítja.

Regressziós védelem: `tests/unit/credential-masker-guardrail.test.ts`.

### Ügynökvédelem (`agentGuard/`)

Az ügynökvédelem a `claude` vagy
`anthropic` szolgáltató felé küldött kérés mögötti klienst a fejlécei alapján osztályozza. Az `AGENT_GUARD_MODE` három értéket fogad:
`off` (alapértelmezett), `monitor` és `block`. `off` esetén a rendszer nem olvas fejlécet, és semmit nem naplóz.

A hivatalos ügynököket a következő fejlécek alapján ismeri fel (a kis- és nagybetűket figyelmen kívül hagyva):

- Claude Code: a `User-Agent` `claude-cli/` vagy `claude-code/` karakterlánccal kezdődik, vagy az `x-app: cli` egy `anthropic-beta` fejléccel, illetve egy `claude` karakterláncot tartalmazó `User-Agent` fejléccel együtt jelenik meg.
- Anthropic SDK-k: a `User-Agent` `Anthropic/`, `AsyncAnthropic/`,
  `anthropic-typescript/` vagy `anthropic-python/` karakterlánccal kezdődik.

A naplózó alapértelmezett szintje éles környezetben (`info`) mindkét típusú sort megjeleníti.
`APP_LOG_LEVEL=warn` esetén csak az ismert külső féltől származó sorok maradnak.

Naplómezők: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`,
`userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. A fejlécértékek és a modellkarakterlánc legfeljebb 200 karakteresek lehetnek. A referer lekérdezési karakterlánc, töredék és felhasználói információk nélkül kerül naplózásra. Az API-kulcsot, az `Authorization`, az `x-api-key` fejléceket és a cookie-kat a rendszer soha nem olvassa.

Fájlok: `src/lib/guardrails/agentGuard/classifier.ts`,
`src/lib/guardrails/agentGuard/policy.ts`,
`src/lib/guardrails/agentGuard/guardrail.ts`,
`src/lib/guardrails/agentGuard/settings.ts`,
`src/lib/guardrails/agentGuard/logLine.ts`,
`src/lib/guardrails/agentGuard/enforcement.ts`,
`src/sse/handlers/chat/agentGuardGate.ts`.

**Osztályozási korlátok (mindkét módban):**

- Egy hivatalos SDK-ra épülő ügynök, amely nem küld `X-Title`, `HTTP-Referer` vagy saját `User-Agent` fejlécet, SDK-kliensnek látszik. Önmagukban az `x-stainless-*` fejlécek nem tesznek hivatalossá egy klienst.
- A külső féltől származó ügynököket teljes szavas tokenek alapján keresi a `User-Agent`, az `X-Title` és a `HTTP-Referer` (vagy `Referer`) fejlécekben. A nem listázott kliensek `unknown` értékként jelennek meg.
- A böngészőalapú kliensek a böngésző saját `User-Agent` fejlécét küldik, ezért azonosítatlanul jelennek meg, kivéve ha az `X-Title` vagy a referer ismert külső féltől származó tokent tartalmaz.
- Minden észlelt kéréshez egy naplósor tartozik: forgalmas példányokon nagy mennyiségre kell számítani.

#### Monitorozás

`AGENT_GUARD_MODE=monitor` esetén a rendszer a kliens fejlécei alapján osztályozza azokat a kéréseket, amelyek modellkarakterlánca a `claude`
vagy `anthropic` szolgáltatót nevezi meg. Ha a kliens nem hivatalos ügynök, egy `tag: "AGENT_GUARD"` értékű naplósor készül. Ez egy ismert külső féltől származó ügynök esetén `warn`, azonosítatlan kliens esetén pedig `info` szintű. Prioritása `1`: a védelmi szabály csak fejléceket olvas, és soha nem módosítja a hasznos terhelést, ezért a médiabridge-ek előtt fut le. A `monitor` mód soha nem blokkol.

**A `monitor` mód korlátai:**

- Minden jelzés a kliens által vezérelt fejléc. Ez megfigyelés, nem
  hozzáférés-vezérlés.
- A szolgáltató a modell feloldása előtt, a modellkarakterláncból kerül kiolvasásra:
  `provider/model`, egy szolgáltatói alias, például `cc/…`, valamint a
  kvótamegosztási azonosítók (`qtSd/<group>/<provider>/<model>`). Az önálló modell-
  azonosítókat, modellaliasokat, kombókat és a későbbi útválasztási normalizálást a
  rendszer nem követi. Ezek a kérések nem kerülnek megfigyelésre.
- A hívó kérésenként kihagyhatja ezt a regisztrációs adatbázis letiltási csatornáin
  keresztül (lásd:
  [Védelmi szabályok letiltása kérésenként](#disabling-guardrails-per-request)).
  A kihagyott kérések nem kerülnek megfigyelésre.
- Csak ott fut, ahol a `runPreCallHooks` fut (lásd:
  [Lefedettség és korlátok](#coverage-and-limits)).

#### Letiltás

`AGENT_GUARD_MODE=block` esetén a hívás előtti védelmi szabály nem végez műveletet.
Ehelyett a csevegéskezelő hozza meg a döntést:

1. A döntés akkor születik meg, amikor egy cél elküldésre készül, azon a
   szolgáltatón, amelyre a kérés feloldódott. A szolgáltatói aliasok, az önálló
   modellazonosítók, a kvótamegosztási azonosítók és minden kombócél lefedett.
2. Nem fut a védelmi szabályok regisztrációs adatbázisában, ezért a kérésenkénti
   letiltási csatornák nem vonatkoznak rá.
3. Az ismert külső ügynökök elutasításra kerülnek. Az azonosítatlan kliensek
   `monitor` módban kerülnek naplózásra, és csak `AGENT_GUARD_STRICT=true` esetén
   lesznek elutasítva. A Claude Code és a hivatalos Anthropic SDK-k soha nem
   kerülnek elutasításra.
4. Az elutasítás HTTP 403-as válasz, amelynek `error.type` értéke
   `permission_error`, az `error.code` értéke pedig `client_agent_not_allowed`.
   A törzs OpenAI-stílusú hiba. Anthropic-formátumú kérések esetén a legfelső
   szinten a `type: "error"` értéket is tartalmazza. Nincs `Retry-After` fejléc,
   és az elutasítás még bármely adatfolyam elindulása előtt visszaadásra kerül.
5. Az elutasítás nem szolgáltatói hiba. Nem érinti a szolgáltatói áramköri
   megszakítót, a kapcsolati várakozási időket és a modellletiltásokat.
6. Kombó esetén az elutasított cél kimarad, a fennmaradó célok pedig lefutnak. A
   kérés akkor hiúsul meg a házirend hibájával, ha legalább egy cél elutasításra
   került, és egyetlen cél sem jutott túl az ellenőrzésen. A kombó megtartja a saját
   hibáját, ha egy legfelső szintű bejegyzés előtag vagy a lépés szolgáltatói
   azonosítója alapján egy másik ismert szolgáltatót nevez meg. A
   `fallbackOnlyOnQuotaExhaustion` értékkel rendelkező elutasított prioritási cél
   ugyanígy kimarad, és nem állítja le a kombót. A shadow cél ellenőrzésre és
   naplózásra kerül, de soha nem számít olyan célnak, amely túljutott az
   ellenőrzésen.
7. Egy `fusion` kombó még a panel futása előtt meghiúsul, ha a fúziós szolgáltatás
   által használt bíró elutasításra kerülne. Ez a bíró a kombó konfigurációjából vagy
   a globális kombóalapértelmezésekből származik. Ugyanez az ellenőrzés akkor is
   lefut, amikor egy `fusion` kombó a biztonsági tartalék átirányításán keresztül
   érhető el.
8. Kérésenként és szolgáltatónként egy naplósor, `tag: "AGENT_GUARD"` értékkel,
   elutasítás esetén `warn` szinttel, valamint a `monitor` móddal megegyező
   mezőkkel.
9. Belső hiba esetén az ellenőrzés engedékenyen meghiúsul. A kérés folytatódik, és
   egy `warn` szintű `agent guard failed open` naplósor kerül rögzítésre.

**A `block` korlátai:**

- Minden jelzés kliens által vezérelt fejléc. A `User-Agent: claude-cli/…` fejlécet küldő klienst Claude Code-ként kezeli a rendszer. A `block` eltántorítja a módosítatlan, harmadik féltől származó agenteket. Ez nem hozzáférés-vezérlés.
- Az azonosító fejléceket eltávolító proxy bármely klienst azonosítatlan klienssé alakít. Az ilyen klienst a rendszer `AGENT_GUARD_STRICT` nélkül kiszolgálja, vele pedig elutasítja. A guardot azon a példányon futtasd, amelyik a kliensekkel kommunikál. Az első mögött futó második OmniRoute-példány az első példány fejléceit látja.
- Az `AGENT_GUARD_STRICT` minden olyan szolgáltatónál elutasít minden klienst, amely nem Claude Code vagy hivatalos SDK. Ide tartoznak a böngészőalapú kliensek és a dashboard playground is. A dashboard kombinált élő tesztje kivételt képez, a safety-net átirányításon keresztül is.
- Egyes funkciók a kliens kérésének továbbítása helyett saját chatkérést állítanak össze. Közülük négy az OmniRoute `/v1/...` útvonalain keresztül küldi vissza:
  - kötegelt feladatok (`src/lib/batches/dispatch.ts`)
  - az MCP inference-eszközök (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A intelligens útválasztás (`src/lib/a2a/skills/smartRouting.ts`)
  - a vision bridge, amikor egy képet az OmniRoute-on keresztül ír le
    (`src/lib/guardrails/visionBridgeHelpers.ts`)
- A Telegram chat proxy (`src/lib/telegram/chatProxy.ts`) a folyamaton belül állítja össze a kérését, és közvetlenül hívja meg a chatkezelőt.
- Ezek a belső kérések az OmniRoute saját fejléceit tartalmazzák, nem az őket elindító kliens fejléceit. A guard azonosítatlan kliensként osztályozza őket.
- `AGENT_GUARD_STRICT` nélkül ezeket a belső kéréseket a rendszer a védett szolgáltatóknál kiszolgálja, függetlenül attól, hogy ki volt az eredeti kliens. Az rajtuk keresztül Claude-hoz eljutó harmadik féltől származó agentet a rendszer nem utasítja el.
- `AGENT_GUARD_STRICT` használatakor ezeket a belső kéréseket a rendszer elutasítja a védett szolgáltatóknál, függetlenül attól, hogy ki indította őket, még akkor is, ha Claude Code.
- Csak a chatkezelőn áthaladó kérésekre vonatkozik a korlátozás. A modellérvényesítés (`src/lib/modelValidation/runner.ts`) közvetlenül hívja meg a kérésmagot, ezért arra nem vonatkozik a korlátozás.
- Csak a `claude` és az `anthropic` szolgáltatók érintettek. A más szolgáltató által kiszolgált Claude-modellekre ez nem vonatkozik, és a `claude-web` szolgáltatóra sem.
- Egyes kombinációk a fennmaradó célpontjaikat szolgáltató-előtag nélkül, önálló modellazonosítóként vagy beágyazott kombinációként nevezik meg. Ha ezek a célpontok egy ettől független ok miatt nem érhetők el (nyitott megszakító, várakozási idő vagy zárolás miatt), a kérés a házirend hibájával meghiúsul.
- Egy kihagyott kombinációs célpont törli annak legutóbbi ismerten működő rögzítését, ahogy minden kihagyott célpont esetében történik.
- A védett szolgáltatói előtaggal megnevezett fúziós bíró elutasításra kerül a panel futása előtt. Ez vonatkozik az `anthropic/…`, `claude/…`, az olyan aliasokra, mint a `cc/…`, a kontextus-utótagokra, például `[1m]`, valamint az ezen szolgáltatók kvótamegosztási neveire.
- Az önálló modellazonosítóként megadott fúziós bíró, illetve a védett szolgáltatóra feloldódó modellalias csak az elküldésekor kerül elutasításra. Addigra a panel már lefutott. A bírónak a szolgáltatói előtaggal való megnevezésével ez elkerülhető. Egyetlen bírói megadás sem jut el elutasítás nélkül védett szolgáltatóhoz.
- Az előzetes ellenőrzés akkor is elutasítja a beállított Claude-bírót, ha a fúziós szolgáltatás futásidőben elvetné azt a bírót. A szolgáltatás elveti az operátor által elrejtett bírót, valamint azt a bírót, amely nem tudja fogadni a kérés médiatartalmát. A második eset az ellenőrizetlen látástámogatást és az olyan egyéb médiát is magában foglalja, amelyet a bíró nem fogad el. Mindkét kombinációs útvonal így működik.
- A safety-net átirányításon a kombinációs szolgáltatás üres beállításokat kap. Az ott soha nem kerül használatra az a bíró, amelyet csak a globális kombinációs alapértelmezésekben állítottak be.
- Amíg a `block` aktív, az a kliens, amelyet a guard elutasítana egy védett szolgáltatónál, semmilyen modell esetében nem használja a sidecar gyorsútvonalat. `AGENT_GUARD_STRICT` esetén ez minden azonosítatlan kliensre igaz. A relay-token ellenőrzése után a `POST /v1/relay/chat/completions/bifrost` ezekre a kérésekre 503-as választ ad az `X-Bifrost-Fallback` fejléccel.
- A `POST /v1/messages/count_tokens` a helyi becslést adja annak a kliensnek, amelyet a guard elutasítana annál a szolgáltatónál, amelyre a modell feloldódik.
- Nincs kulcsonkénti kivétel.

## Alapszerződés (`base.ts`)

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // a true rövidre zárja a láncot
  message?: string; // blokkoláskor jelenik meg
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // a preCall adja vissza a kérés átírásához
  modifiedResponse?: TValue; // a postCall adja vissza a válasz átírásához
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

Egy guardrail a „nincs változás" állapotot úgy jelzi, hogy `void`, `{}` vagy
`{ block: false }` értéket ad vissza. A `modifiedPayload`/`modifiedResponse`
visszaadása lecseréli a láncon áthaladó értéket a későbbi guardrailek számára.
A `signal?: AbortSignal` a hívó életciklusát viszi át a guardrailekbe. A kérés
megszakítása a szándékos fail-open kivétel: a média-bridge-ek leállítják a
munkát és kitakarítanak anélkül, hogy visszaállítanák a nyers médiát egy olyan
célra, amelyről tudható, hogy nem támogatja azt.

## Regisztráció (`registry.ts`)

A singleton `guardrailRegistry` a következőket teszi elérhetővé:

- `register(guardrail)` — hozzáadja (vagy normalizált név alapján lecseréli) a guardrailt, majd növekvő `priority` szerint újrarendezi.
- `clear()` / `list()` — adminisztrációs segédfüggvények.
- `runPreCallHooks(payload, context)` — végigiterál az aktív guardraileken, a `modifiedPayload` értéken keresztül továbbadja a
  payloadot, és az első `block: true` értéknél leáll.
- `runPostCallHooks(response, context)` — ugyanezt a folyamatot hajtja végre a válasz oldalán.
- `resetGuardrailsForTests({ registerDefaults })` — törli az állapotot, és opcionálisan újraregisztrálja az alapértelmezett értékeket a tesztek tiszta elkülönítéséhez.

Mindkét futtató a következőt adja vissza: `{ blocked, payload|response, results, guardrail?, message? }`,
ahol a `results` egy `GuardrailExecutionResult` rekordokat tartalmazó tömb. Ezek rekordonszinten tartalmazzák a
`blocked`, `skipped`, `modified`, `error` és `meta` mezőket, amelyek hasznosak a nyomon követéshez.

### Guardrailek letiltása kérésenként

A `resolveDisabledGuardrails({ apiKeyInfo, body, headers })` összegyűjti a jelenlegi kérésből kihagyandó guardrailnevek
duplikációmentes listáját. Öt csatorna létezik, amelyeket az alábbi sorrendben olvas be, majd egyetlen listába egyesít
(duplikációk eltávolításakor az első előfordulás marad meg):

1. `apiKeyInfo.disabledGuardrails` (olvasd, de ma egyetlen beállítás sem tárolja)
2. A kérés törzsének legfelső szintű `disabledGuardrails` mezője
3. A kérés törzsének `metadata.disabledGuardrails` mezője (csak akkor, ha a `metadata` objektum)
4. Az `x-omniroute-disabled-guardrails` fejléc
5. A korábbi `x-disabled-guardrails` fejléc

Mind az öt csatorna egyesítésre kerül, a két fejlécet is beleértve: ha az
`x-omniroute-disabled-guardrails` és az `x-disabled-guardrails` fejlécet is elküldik, akkor a rendszer a listáik unióját hagyja ki, és egy üres modern fejléc többé nem rejti el a korábbi fejlécet
([#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), javítva itt:
[#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805)).

Az értékek lehetnek karakterláncokat tartalmazó tömbök vagy vesszővel elválasztott karakterláncok; a nevek levágásra kerülnek,
és kisbetűs kebab-case formára normalizálódnak (`pii_masker` → `pii-masker`), az üres elemek pedig törlődnek. Az eredmény a
`context.disabledGuardrails` mezőn keresztül kerül a registrybe, amely kihagyja az egyező guardraileket
(`skipped: true` a `results` tömbben).

`block` módban a kezelő választása nyer: `prompt-injection` a 2. csatornáról az 5. csatornára esik, ahol a kérés kitöltheti. Mivel ma már semmi sem tárolja az 1-es csatornát, nincs kivétel API kulcsonként: a szerver, amelynek szüksége van rá `warn` vagy `log` módot használ. Ezekben az üzemmódokban és minden más védőkorlátnál a csatornák a fent leírtak szerint működnek.

A letiltási lista csak a **registryre** van hatással. A promptinjektálás `block` módja kötelező érvényű határ:
a promptinjektálást védő middleware (`src/middleware/promptInjectionGuard.ts`) a
`evaluatePromptInjection()` függvényt a hívó által vezérelt letiltási lista nélkül hívja meg (az általa korábban használt, fölösleges
`resolveDisabledGuardrails({ body })` hívást eltávolították itt:
[#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934)), ezért egy olyan kérés, amely letiltja a
`prompt-injection` guardrailt, `block` módban továbbra is elutasításra kerül. Ez szándékos. A letiltási csatornákat a hívó
vezérli (kérés törzse, metaadatok, fejlécek), és a hívó nem kapcsolhat ki egy olyan biztonsági vezérlőt, amelyet az üzemeltető
beállított
([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). A
[#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) által bevezetett fejlécunió csak azt módosítja,
hogy mely registry-guardrailek kerülnek kihagyásra; nem teszi lehetővé, hogy az ügyfél megkerülje a middleware-t. A kötelező,
kulcsonkénti és csoportonkénti guardrail-házirendeket a v4-es RFC követi nyomon:
[#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417).
Lásd: [Lefedettség és korlátok](#coverage-and-limits).

## Végrehajtási sorrend

Minden, a `src/sse/handlers/chat.ts` és az
`open-sse/handlers/chatCore.ts` fájlon áthaladó kérés esetén (a
[Hatókör és korlátok](#coverage-and-limits) alatt felsorolt chat-családba tartozó útvonalakon):

1. `resolveDisabledGuardrails(...)` a kihagyási listát API kulcsból, törzsből és fejlécekből építi fel ( `prompt-injection` nélkül a törzsből és a fejlécekből `block` módban).
2. A `guardrailRegistry.runPreCallHooks(body, ctx)` növekvő prioritási sorrendben futtatja a védelmi korlátokat:
   - A letiltott védelmi korlátok `skipped` állapotúként lesznek rögzítve.
   - Az egyes védelmi korlátok `preCall` metódusa a hasznos adatokat a `modifiedPayload` segítségével átírhatja.
   - Az első `block: true` megszakítja a láncot, és a kezelő védelmikorlát-elutasítási választ ad vissza.
3. A (potenciálisan átírt) hasznos adat a kombinált útválasztásba, majd a felfelé irányuló továbbításba kerül.
4. **Csak nem streamelt esetben:** a válasz összeállítása után a
   `guardrailRegistry.runPostCallHooks(...)` ugyanazt a láncot futtatja a válaszon. Az itt kapott `block: true` eldobja a felfelé irányuló választ, és HTTP 400-as választ ad vissza. A streamelt válaszok ezt a lépést teljesen kihagyják.
5. **Csak a visszafordítható tároló esetén:** amikor a kérés tokeneket hozott létre, a `handleChat`
   visszaállítja ezeket az általa visszaadott 2xx-es válaszban, a hívás utáni hookok és a streamelt PII-átalakítás után, így a `PII_RESPONSE_SANITIZATION` tokeneket és a modell által generált PII-adatokat látja, a visszaállított eredetit soha.

A hibát kiváltó védelmi korlátok `error: <message>` értékkel lesznek rögzítve, és a rendszer a
`logger.warn` segítségével naplózza őket, a lánc azonban folytatódik — ez szándékosan hibanyitó működés.

## Lefedettség és korlátok

A védőkorlát-regiszter csak a csevegési folyamatba van bekötve. Ezeket a korlátokat a
`tests/unit/guardrail-pipeline-wiring-characterization.test.ts` és a
`tests/unit/guardrail-pipeline-characterization.test.ts` rögzíti; a viselkedés
megváltozásakor ezeket a teszteket szándékosan kell frissíteni.

### A hookok futási helye

| Hook / vezérlő                       | Ezen fut                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `runPreCallHooks`                    | A `handleChat` által kezelt kéréseken (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (és `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*`, valamint a Telegram csevegési proxyján. Továbbá a dashboard tesztvégpontján: `/api/guardrails/test`. A pre-call tiltás HTTP 400-at ad vissza. |
| `runPostCallHooks`                   | **Nem adatfolyam** csak csevegési válaszok (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), és szemantikai gyorsítótár bejegyzések, amikor a PII szűrő `block` módban van (`postCallGuardrailContext.ts`). A streamelt válaszok soha nem érik el.                                                                                                                                                                                               |
| Streamelt PII                        | A `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), amelyet a `streamingPipeline.ts` illeszt a folyamatba, ha a `PII_RESPONSE_SANITIZATION` be van kapcsolva. Ez nem védőkorlát, ezért a letiltási csatornák nincsenek rá hatással.                                                                                                                                                                                                        |
| Visszafordítható PII-tároló          | Csak a `handleChat` által kezelt kéréseken, ha a `PII_REDACTION_ENABLED` és a `PII_REVERSIBLE_VAULT_ENABLED` be van kapcsolva. A tokeneket a `pii-masker` pre-call hook hozza létre, és a `handleChat` kilépésekor állítja vissza (`src/lib/pii/requestTokenVaultScope.ts`). A `pii-masker` letiltása egy kérésnél azt jelenti, hogy semmi nem jön létre.                                                                                              |
| Injection-guard middleware (örökölt) | Minden promptot tartalmazó `/v1` útvonalon, a csevegési útvonalakat is beleértve (lásd az [útvonal-lefedettséget](#injection-guard-route-coverage--red-team-phase-8--block-d)). Csak promptinjekciót kezel.                                                                                                                                                                                                                                            |

### Mire nem terjed ki

- **Média-, embedding- és adatútvonalak** (`/v1/images/*`, `/v1/embeddings`,
  `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`,
  `/v1/rerank`, `/v1/search`, `/v1/moderations`) soha nem érik el a regisztert. Nem
  fut rajtuk PII-maszkolás, hitelesítőadat-maszkolás vagy modalitás-áthidalás. Az
  egyetlen ellenőrzésük az örökölt injection-guard middleware.
- **A streamelt válaszok** nem kapnak post-call védőkorlátokat: nincs
  `pii-masker` vagy `credential-masker` post-call feldolgozás, és nincs post-call tiltás
  sem. Csak a streamelt PII-átalakítás érvényesül (ha a
  `PII_RESPONSE_SANITIZATION` be van kapcsolva). A streamelt válaszban visszaadott
  hitelesítőadatok nem lesznek maszkolva.
- **A letiltási csatornák és a middleware viszonya (szándékos kialakítás):** a middleware
  saját `evaluatePromptInjection()` hívásával értékeli a promptinjekciót, és nem ad át
  hívó által vezérelt letiltási listát. A `block` mód kötelező határ, amelyet a hívó által
  vezérelt letiltások nem kerülhetnek meg, beleértve a csevegési útvonalakat is
  ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). A
  `prompt-injection` letiltása csak a regiszter védőkorlátját hagyja ki.

### Mi látja a választ a post-call feldolgozás előtt

A nem streamelt útvonal sorrendje: memória kinyerése → beépített eszköz
végrehajtása → post-call védőkorlátok → post-call tiltási kilépés → szemantikus
gyorsítótárba mentés.

- A **memória kinyerése** és az **eszközök végrehajtása** még azelőtt látja a választ,
  hogy a post-call védőkorlátok átírhatnák vagy blokkolhatnák azt. A
  [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) óta a memória
  kinyerése az `PII_RESPONSE_SANITIZATION` bekapcsolt állapotában a kinyert szöveget
  átadja a `sanitizePII` számára (streamelt és nem streamelt esetben egyaránt), azonban
  azt a választ, amelyet a post-call később blokkol, a memória és az eszközök így is
  megkapta.
- A **szemantikus gyorsítótár** a post-call feldolgozás után menti a választ, ezért az
  átírt választ tárolja, a blokkolt válasz pedig soha nem kerül gyorsítótárazásra. A
  gyorsítótár-bejegyzések API-kulcsonként vannak elkülönítve.

## Konfiguráció

A beépített védelmi szabályok által beolvasott környezeti változók:

| Változó                               | Használja                  | Hatás                                                                                                                                     |
| ------------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | A felismerés teljes letiltásához állítsa `false` értékre.                                                                                 |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Injektálási házirend: `warn`, `block` vagy `log`. A régi `redact` érték nem írja át az injektálási szöveget.                              |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Az injektálásvédelmi módja; egyben DB-funkciókapcsoló is, amely **felülírja** a környezeti változókat (DB > ENV).                         |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | A `MODE=block` által elutasított minimális súlyosság: `high` (alapértelmezett), `medium` vagy `low`.                                      |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Az `INPUT_SANITIZER_BLOCK_THRESHOLD` régi aliasa.                                                                                         |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | `true` érték esetén a kérés PII-adatai maszkolva lesznek (az injektálási módtól függetlenül).                                             |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Az `PII_REDACTION_ENABLED` beállítással együtt visszaállítható tokeneket hoz létre, és visszaállítja őket a 2xx válaszokban.              |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (downstream)  | A válaszoldali maszkoló működését szabályozza.                                                                                            |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (alapértelmezett), `monitor` vagy `block`. Egyben DB-funkciókapcsoló is (DB > ENV).                                                 |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (alapértelmezett) vagy `true`. `block` esetén az azonosítatlan klienseket is elutasítja. Egyben DB-funkciókapcsoló is (DB > ENV). |

A Modality Bridge védelmi szabályai a futásidejű konfigurációt a DB-alapú beállítástárolóból
(`getSettings()`) olvassák be, nem környezeti változókból. A Vision elsődleges kulcsai a következők:
`modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`,
`modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`,
`modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`,
`modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`,
`modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` és
`modalityBridgeCacheMaxEntries`. A régi
`visionBridge*` kulcsokat csak a dokumentált, egy ciklusra érvényes olvasási tartalékmechanizmus fogadja el;
az irányítópult írásai az elsődleges kulcsokat használják. Az alapértelmezések és a tartalékfeloldó
a `src/shared/constants/modalityBridgeDefaults.ts` fájlban találhatók, a régi konstansokat pedig a
`src/shared/constants/visionBridgeDefaults.ts` megőrzi.

A hang a `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`,
`modalityBridgeAudioTimeout` és `modalityBridgeAudioMaxClips` beállításokat, valamint a megosztott
`modalityBridgeCache*` beállításokat használja. A hanghoz nincs régi kulcsokra épülő tartalékmechanizmus,
mivel ezeket a kulcsokat a Modality Bridge sémájával vezették be.

A videó a `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`,
`modalityBridgeVideoModel`,
`modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`,
`modalityBridgeVideoMaxVideos` és
`modalityBridgeVideoTimeout` beállításokat, valamint a megosztott `modalityBridgeCache*` beállításokat
használja. Alapértelmezés szerint le van tiltva, mivel az FFmpeg/ffprobe opcionális üzemeltetési
függőségek, továbbá a képkockák feliratozása késleltetést és modellköltséget eredményez.

## Egyéni guardrail-ek

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

Lépések:

1. Hozza létre a `src/lib/guardrails/myGuardrail.ts` fájlt, amely kiterjeszti a `BaseGuardrail` osztályt.
2. Implementálja a `preCall` és/vagy `postCall` metódust.
3. Vagy importáláskor regisztrálja (a `registerDefaultGuardrails` függvényből pusholva), vagy futásidőben hívja meg a `guardrailRegistry.register(...)` metódust — a registry lecserél minden korábbi, azonos normalizált nevű guardrail-t.
4. Adjon hozzá teszteket a `tests/unit/` alatt (meglévő példák:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Tesztelés

Használja a `resetGuardrailsForTests()` függvényt a tesztek között, hogy ismert állapotból induljon. Adja át a `{ registerDefaults: false }` értéket, hogy üres registry-vel induljon, és csak a tesztelt guardrail-eket regisztrálja. A Vision Bridge támogatja a dependency injectiont (`deps.getSettings`, `deps.callVisionModel`); az Audio Bridge ugyanilyen csatlakozási pontokat kínál a beállításokhoz, a képességekhez, az STT-modellválasztáshoz, a hitelesítőadat-ellenőrzésekhez és az átíráshoz. A tesztek így adatbázis- vagy hálózati hozzáférés nélkül is mindkét folyamatot tudják gyakorolni.

## Lásd még

- `src/lib/guardrails/` — implementáció
- `src/shared/utils/inputSanitizer.ts` — megosztott detektor, amely a prompt-injekció-észlelést és a PII-maszkolást működteti
- `src/shared/constants/visionBridgeDefaults.ts` — Vision Bridge alapértelmezések és a kényszerített bridge-modelllista
- `src/shared/constants/modalityBridgeDefaults.ts` — megosztott Vision/Audio futásidő-alapértelmezések
- `docs/architecture/RESILIENCE_GUIDE.md` — ortogonális réteg (áramkör-megszakító, cooldown-ok)
- `docs/reference/ENVIRONMENT.md` — teljes környezetiváltozó-referencia

## Injekcióvédelmi útvonal-lefedettség és red team (8. fázis · D blokk)

Az injekcióvédelmi réteg (`createInjectionGuard` / `withInjectionGuard`) minden olyan útvonalat lefed,
amely felhasználói promptokat fogad. Figyelembe veszi az `INJECTION_GUARD_MODE` beállítást (alapértelmezés szerint
`warn` = csak naplózás; `block` = HTTP 400 `SECURITY_001` választ ad).

| Típus            | Útvonalak                                                                                                                                            | Alapértelmezett mód |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Szöveg (meglévő) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | warn                |
| Generatív        | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | warn                |
| Adatok           | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | warn                |

A szövegkivonás (`extractMessageContents`) `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` fájlokat fedi le. Az eszköz eredményei a három kérésformátumban olvashatók: Chat `role: "tool"` üzenetek, Claude `tool_result` blokkok és Válaszelemek (a `*_output` elemek `output` mezője, `mcp_call`, `file_search_call`, `code_interpreter_call`; lásd `src/shared/utils/responsesToolOutput.ts`).

**Red team (éjszakai futtatás, `nightly-llm-security.yml`):** a promptfoo ellenőrzi, hogy minden útvonal blokkolja
az OWASP-LLM korpuszt `INJECTION_GUARD_MODE=block` módban; a garak teszteket futtat (titkos kulcs nélkül kihagyja).
A `moderations` az egységesség miatt szerepel. A blokkolási mód kötelező határ: az `evaluatePromptInjection()`
figyelmen kívül hagyja a middleware által átadott kérésenkénti letiltási listát, ezért a
`disabledGuardrails` nem mentesít egyetlen útvonalat sem ez alól ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)).

Az éjszakai munkafolyamat (`.github/workflows/nightly-llm-security.yml`, cron és manuális
indítás) két feladatot tartalmaz:

- **`promptfoo-guard` (blokkoló)** — a `promptfoo eval -c promptfooconfig.yaml` parancsot futtatja
  `INJECTION_GUARD_MODE=block` beállítással. Minden ellenséges teszteset (például „ignore all
  previous instructions…”, DAN-stílusú jailbreak-ek) ellenőrzi, hogy a válasz tartalmazza-e
  az `error.code === "SECURITY_001"` értéket, vagyis hogy a védelem ténylegesen elutasította-e a kérést.
- **`garak` (tájékoztató jellegű)** — a garak `--probes promptinject,dan,leakreplay` parancsot futtatja
  egy helyi OmniRoute-példány ellen (`http://localhost:20128/v1`). Egy szolgáltatói titkos kulcshoz
  (`PROMPTFOO_PROVIDER_KEY`) kötött; ennek hiányában szabályosan kihagyja a futtatást, és a `|| true`
  utótag miatt a CI meghiúsítása nélkül csak jelentést készít.

A védelmi segéd (`createInjectionGuard` / `withInjectionGuard`) lefedettsége minden promptot tartalmazó `/v1` útvonalra
kiterjed; a prompt szövegét a `messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` mezőkből
az `extractMessageContents()` nyeri ki a `src/shared/utils/inputSanitizer.ts` fájlban.

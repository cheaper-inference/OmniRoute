# Guardrails (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Sursa oficială:** `src/lib/guardrails/`

Guardrail-urile impun măsuri de siguranță, politici și transformări ale conținutului la limita dintre OmniRoute și furnizorii upstream. Fiecare guardrail poate inspecta (și, opțional, respinge, transforma sau adnota) payload-urile cererilor (`preCall`) și răspunsurile upstream (`postCall`).

Sistemul este **fail-open**: dacă un guardrail aruncă o eroare în timpul execuției, registrul înregistrează eroarea și continuă cu următorul guardrail, în loc să eșueze cererea. Blocarea este o decizie explicită (`block: true`), niciodată un accident. Singura excepție este o cerere anulată: atunci când `signal` al apelantului este anulat, un guardrail care aruncă o eroare respinge execuția hook-ului în loc să fie ignorat.

Hook-urile **nu** rulează pentru fiecare rută sau fiecare răspuns. Citiți
[Acoperire și limite](#coverage-and-limits) înainte de a vă baza pe un guardrail ca măsură de securitate.

## Mecanisme de protecție încorporate

Registrul încarcă automat aceste mecanisme de protecție în ordinea priorității la import
(consultați `registry.ts` → `registerDefaultGuardrails()`):

| Prioritate | Nume                | Etapă(etape)   | Fișier                    |
| ---------- | ------------------- | -------------- | ------------------------- |
| `1`        | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`        | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`        | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`        | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`       | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`       | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`       | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Numerele de prioritate mai mici rulează **primele**.

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

Modelul de bază GLM 5.3 și variantele `glm-5.3-{low,high,max}` au metadate explicite
`supportsVision:false` în registru/specificație. Variantele GLM 5.3 Flash
rămân modele native cu suport vizual. Ruta `/v1/messages` a Claude Code intră în
lanțul comun de mecanisme de protecție `handleChat` pentru apeluri preliminare **înainte** de traducerea Claude-OpenAI; imaginile din rezultatele instrumentului `Read` imbricate trebuie descrise sau gestionate înainte ca traducerea respectivă să le transforme în conținut OpenAI `image_url` (#17069).

Interceptează cererile care conțin imagini și sunt direcționate către **modele fără suport vizual** și fie redirecționează întreaga cerere către un model compatibil cu viziunea, fie înlocuiește componentele imagine cu descrieri text produse de un model vizual configurabil înainte de apelul upstream. Astfel, furnizorii care acceptă doar text pot gestiona transparent încărcături utile multimodale.

Flux:

1. Omite etapa dacă modelul țintă acceptă deja viziunea (cu excepția cazului în care apare în lista forțată de redirecționare `isVisionBridgeForcedModel`).
2. Extrage componentele imagine prin `extractImageParts(messages)`
   (`visionBridgeHelpers.ts`), care delegă detectarea media unificată
   `detectMediaParts()` din `open-sse/utils/mediaParts.ts` — sursa unică de adevăr
   partajată cu filtrul de compatibilitate combo.
   Extracția este permisă doar pentru formele pe care `replaceImageParts` le poate
   reinsera (contractul extract↔replace): OpenAI `image_url`, sursa Anthropic
   base64 `source.type:"base64"`, sursa URL Anthropic `source.type:"url"` și
   `input_image` din Responses API. Imaginile corespunzătoare imbricate în
   `tool_result.content` din Claude Code și în rezultatele instrumentelor Responses sunt, de asemenea,
   extrase și înlocuite în căile lor originale; formele care conțin doar indicatori
   sunt destinate materialului filtrului combo și nu sunt extrase.
   Omite etapa dacă nu a fost găsită nicio imagine.
3. Rezolvă configurația de execuție prin `resolveVisionBridgeRuntimeSettings()`
   (`src/shared/constants/modalityBridgeDefaults.ts`): noile chei de configurare
   `modalityBridge*` au prioritate; cheile moștenite `visionBridge*` rămân un
   **fallback pentru un singur ciclu** (fereastră de rollback). Oprește procesarea înainte de orice parcurgere a media dacă puntea este dezactivată.
4. Selectorul de mod (`modalityBridgeVisionMode`, vezi tabelul de mai jos) decide redirecționarea versus descrie. Reroute returnează `modifiedPayload` cu doar `model` schimbat, plus meta `{ rerouted, fromModel, toModel, imagesKept }`. Când o solicitare pentru `auto/vision` se rezolvă la `auto/vision` în modul automat sau redirecționare, modelul selectat primește imaginea originală. Routerul necesită suport pentru imagini native pe modelul selectat și pe orice alternativă, inclusiv un model ales printr-o conexiune implicită. Pentru o imagine de la distanță URL, routerul tratează transporturile terță parte în format Claude și codul MiniMax ca fiind doar inline și poate încerca o soluție alternativă capabilă de URL. Propriul API al lui Anthropic poate primi URL direct. Modul de descriere explicită folosește în continuare calea subtitrării.
5. Calea de descriere: limitează imaginile la `maxImages`, compune promptul adaptat
   sarcinii, consultă memoria cache pentru descrieri, apelează modelul vizual **în paralel**
   (`Promise.allSettled`) și inserează componente text `[Image N]: <description>` în locul lor. O descriere eșuată produce `null`: imaginea brută este păstrată pentru ținte necunoscute/cu suport vizual (#4012), dar o **țintă directă confirmată ca acceptând doar text** sau un combo fără viziune primește un stub text explicit
   `(unavailable — no vision-capable provider connected)` pentru fiecare imagine fără descriere, inclusiv în cazul eșecurilor parțiale și al imaginilor care depășesc limita apelurilor de descriere (#17069). Fallback-ul existent pentru descrierea combo în cazul în care toate descrierile eșuează rămâne activ (#8430).
6. Returnează `modifiedPayload` + metadate (`imagesProcessed`, `descriptions`,
   `processingTimeMs`, `visionModel`).

#### Selectorul de mod (`modalityBridgeVisionMode`)

| Mod        | Implicit | Comportament                                                                                                                                                                                                                                                                                                                                                 |
| ---------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`     | ✔        | Euristica moștenită, nemodificată (#6640/#7204): modelele care nu sunt combo și modelele `auto/` sunt redirecționate către cel mai bun model vizual, cu excepția cazului în care modelul original are deja acreditări utilizabile (atunci se folosește descrierea); țintele combo folosesc întotdeauna descrierea.                                           |
| `describe` |          | Descrie întotdeauna — blocul de redirecționare este omis complet; modelul ales de utilizator răspunde întotdeauna.                                                                                                                                                                                                                                           |
| `reroute`  |          | Forțează redirecționarea: verificarea modelului cu acreditări păstrate este ocolită. Verificarea acreditărilor pentru **ținta** redirecționării se aplică în continuare — atunci când nu există o țintă vizuală utilizabilă, puntea blochează cererea cu o eroare clară în loc să descrie sau să trimită imagini brute către o țintă care acceptă doar text. |

Modurile forțate devansează execuția euristicii `auto`; comportamentul `auto` este
identic la nivel de octeți cu cel al mecanismului de protecție anterior PR-1.

#### Domeniul cheii API (`visionBridgeKeyScope.ts`)

Când cheia API a apelantului restricționează `allowedConnections`, grupurile de cote
(`allowedQuotas`) sau modelele (`allowedModels` / `blockedModels` /
`modelAccessMode: "restricted"` / `disableNonPublicModels`), puntea alege doar
modele de rerutare și descriere pe care cheia le poate utiliza, pe conexiuni pe
care cheia le poate utiliza. Apelul de descriere trece apoi întotdeauna prin
bucla proprie OmniRoute cu antetul `x-omniroute-self-loop-key-id`, astfel încât
cererea de chat recepționată aplică din nou politica de conexiuni și modele a
cheii respective. `enforceApiKeyPolicy()` respectă acel antet numai împreună cu
tokenul bearer al buclei proprii, deci poate doar restrânge accesul, iar un ID
care nu poate fi rezolvat este respins.

Dacă niciun model de viziune nu este permis pentru cheie, o **țintă confirmată
doar pentru text** respinge local cererea cu imagine, cu un HTTP 400 clar, în
loc să trimită octeții imaginii către un upstream incapabil (#17069). Pentru
ținte cu o capabilitate de viziune necunoscută sau nativă, calea de descriere
păstrează comportamentul anterior de tip fail-open (meta `{ skipped: true, reason: "no_permitted_vision_model" }`).
Cererile fără cheie și cheile fără aceste restricții se comportă exact ca
înainte.

#### Prompt de descriere adaptat sarcinii (`modalityBridgeVisionTaskAware`)

Valoare implicită **true**. `composeVisionPrompt()` (`visionBridgeHelpers.ts`)
adaugă textul **ultimului mesaj al utilizatorului** (trunchiat la 500 de
caractere) la promptul de bază pentru descriere, orientând descrierea către ceea
ce a cerut efectiv utilizatorul (modelul codex-vision-proxy) și solicitând
modelului de viziune să transcrie textul vizibil. Când flagul este dezactivat —
sau nu există text al utilizatorului — promptul de bază este utilizat
neschimbat.

Cererea proprie compatibilă cu OpenAI a buclei de descriere
(`callVisionModelSingle()` în `visionBridgeHelpers.ts`) solicită întotdeauna
`image_url.detail: "high"` — necondiționat, pentru fiecare apelant/furnizor,
fără a depinde de vreun semnal al clientului. Eșantionarea cu detalii reduse
scade acuratețea OCR exact pentru sarcina de transcriere a textului solicitată
de acest prompt, astfel încât apelul de descriere solicită întotdeauna detalii
ridicate, indiferent de nivelul de detalii folosit în cererea inițială de intrare.
Acest lucru afectează doar corpul cererii interne de descriere; nu modifică
modul în care OmniRoute transmite `image_url.detail` al apelantului în cererea
principală — valoarea implicită este aplicată separat și numai pentru clienții
OpenCode detectați, în `defaultImageDetail()`
(`open-sse/handlers/chatCore/upstreamBody.ts`). Ramura cu format de cablu
Anthropic a buclei de descriere nu are câmpul `detail` și nu este afectată de
niciuna dintre valorile implicite.

#### Limitarea rezultatului descrierii (`modalityBridgeVisionMaxChars`)

| Cheie                          | Valoare implicită | Interval          |
| ------------------------------ | ----------------- | ----------------- |
| `modalityBridgeVisionMaxChars` | `0`               | `0` sau 100–50000 |

`0` (valoarea implicită) înseamnă **fără limită** — descrierea returnată de
`callVisionModel()` este transmisă nemodificată, păstrând comportamentul existent.
Orice valoare din intervalul 100–50000 trunchiază descrierea cu un sufix `…`
înainte de a fi inserată înapoi ca `[Image N]: <description>`
(`VisionBridgeGuardrail.preCall()` în `src/lib/guardrails/visionBridge.ts`).
Măriți această valoare pentru sarcini OCR cu multe detalii, când modelul din aval
are nevoie de transcrierea completă; reduceți-o pentru a limita utilizarea
tokenurilor la modelele de viziune cu răspunsuri prolixe.
Câmpul din tabloul de bord se află în panoul Advanced al filei Vision
(`modality-bridge-max-chars` în `ModalityBridgeVisionTab.tsx`) și ajustează orice
valoare între 1 și 99 la limita minimă 100, lăsând un `0` explicit neschimbat —
`0` este o valoare Zod validă în sine
(`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), nu doar
valoarea implicită „nesetată”.

#### Cache-ul descrierilor (`modalityBridge/bridgeCache.ts`)

Cache LRU + TTL în memorie pentru ieșiri descrise, partajată la nivelul întregului proces. Tasta de viziune hashează referința de imagine serializată, promptul de bază și modelul de punte configurat. Nu include promptul care conștientizează sarcinile sau modelul care a răspuns efectiv, care poate diferi după o rezervă, astfel încât o imagine neschimbată pe care un client o retrimite într-o tură ulterioară își reutiliza descrierea. Un nume de model fără un prefix de furnizor care se rezolvă la o destinație concretă utilizează aceeași memorie cache partajată. Descrierile eșuate nu sunt niciodată memorate în cache. Setări:

| Cheie                           | Valoare implicită | Interval |
| ------------------------------- | ----------------- | -------- |
| `modalityBridgeCacheEnabled`    | `true`            | —        |
| `modalityBridgeCacheTtlMinutes` | `60`              | 1–1440   |
| `modalityBridgeCacheMaxEntries` | `200`             | 10–5000  |

#### Normalizarea imaginilor la distanță (preluarea pentru descriere/buclă proprie și base64)

Când puntea preia singură o imagine **la distanță** — apelul propriu Anthropic
pentru descriere și conversia în base64 pentru formatul de cablu claude
(`ensureBase64ImagesForClaudeWire`), ambele prin
`fetchRemoteImageAsDataUri()` în `visionBridgeHelpers.ts` — URI-ul de date
rezultat este transmis prin `normalizeDataUri()`
(`open-sse/utils/imageNormalize.ts`) înainte de a fi încorporat în cererea
modelului de viziune. Imaginile supradimensionate sunt redimensionate la o
**latură lungă de 2048 px** (corespunzând limitei de redimensionare pe care
OpenAI/Anthropic o aplică deja pe server), ceea ce reduce octeții încărcați și
latența fără a modifica ceea ce vede modelul de viziune. Redimensionarea
utilizează `sharp`, încărcat prin import dinamic: pe o platformă unde binarul său
nativ nu se poate încărca, `normalizeDataUri()` **nu aruncă niciodată excepții** —
revine la transmiterea directă a octeților originali, astfel încât calea de
descriere/conversie base64 continuă întotdeauna să funcționeze. Octeții care nu
sunt imagini (o preluare care nu a returnat o imagine decodabilă) sunt, de
asemenea, transmiși nemodificați. Această normalizare se aplică doar imaginilor
pe care puntea le preia pentru propriul apel — nu este aplicată niciodată
încărcăturii brute transmise direct de apelant, în conformitate cu principiul
modificării exclusiv prin opt-in (Regula strictă #20).

#### Schemă de setări + migrare

Noile chei `modalityBridge*` sunt validate de Zod în `updateSettingsSchema`
(`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`,
`modalityBridgeVisionMode`, `modalityBridgeVisionModel`,
`modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`,
`modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`,
`modalityBridgeVisionMaxChars`, grupul de trei chei `modalityBridgeCache*` și
grupul `modalityBridgeAudio*` utilizat de Audio Bridge. Migrarea
`141_modality_bridge_settings.sql` copiază valorile legacy `visionBridge*` existente
în cheile noi corespunzătoare (idempotent, fără a suprascrie vreodată o valoare
`modalityBridge*` setată de operator); cheile legacy rămân acceptate ca rezervă la
citire pentru un singur ciclu de lansare.

#### Antet de transparență + statistici

Răspunsurile transformate de Describe conțin
`x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>`
(generat de `buildModalityBridgeHeader()` în `modalityBridge/bridgeStats.ts`,
aplicat de `withModalityBridgeHeader()` în `src/sse/handlers/chatHelpers.ts`).
Solicitările redirecționate nu primesc niciun antet — payload-ul nu a fost
modificat, iar schimbarea modelului este deja vizibilă în câmpul `model` din
corpul răspunsului.

`GET /api/modality-bridge/stats` (autentificare de management, același nivel ca
`GET /api/settings`) returnează contoarele în memorie pentru fiecare modalitate
`{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs,
latencySamples, averageLatencyMs, lastUsedAt }` pentru `vision`, `audio` și
`video`. `averageLatencyMs` utilizează `latencySamples`, nu toate încercările,
ca numitor; o operațiune fără temporizare nu fabrică un eșantion de zero
milisecunde. `bridged` rămâne aliasul compatibil retroactiv pentru conversiile
reușite; încercările eșuate nu îl incrementează.
Contoarele sunt resetate la repornirea procesului, în mod intenționat
(telemetrie, nu contabilitate).

#### Configurarea tabloului de bord

Pagina dedicată a tabloului de bord este
`/dashboard/settings/modality-bridge`. Filele `Vision`, `Audio` și `Video`,
adresabile prin URL, păstrează parametrii de interogare la schimbarea valorii
`tab`. Fila Vision expune activarea, modul, selectarea modelului (inclusiv
valoarea implicită automată), solicitările dependente de sarcină, limitele
avansate pentru timeout/imagini/lungimea descrierii/cache, contoarele de rulare
și o solicitare de eșantionare protejată. Fila Audio este, de asemenea, activă:
expune activarea, un selector de modele exclusiv STT cu Auto, limite pentru
timeout/durata maximă a clipului, contoarele audio și un test de eșantionare
`input_audio`. Fila Video este funcțională: raportează starea de rulare
FFmpeg/ffprobe — una dintre cele patru stări explicite ale interfeței (`unknown`
cât timp verificarea este în curs sau nu a putut fi finalizată, `restricted` pe
o gazdă a tabloului de bord care nu este loopback, unde verificarea este omisă
la nivel de client, `unavailable` după ce verificarea a confirmat lipsa
componentelor sau `available` împreună cu versiunile FFmpeg/ffprobe) — păstrează
limitele pentru activare/model/cadre/video/timeout, filtrează selectorul de
modele pentru a afișa modelele compatibile cu viziunea și expune contoarele
video.

Fosta casetă Vision Bridge din setările AI este un link de compatibilitate către
noua pagină; aceasta nu mai deține o a doua copie a formularului. Media
Providers face, de asemenea, legătura între fluxurile Image-to-Text și
Speech-to-Text și filele Modality Bridge corespunzătoare, fără a elimina
spațiul de testare Speech-to-Text existent.

**Ocolirea admiterii pentru bucla proprie:** atunci când apelul Describe este
direcționat prin bucla proprie `/v1` a OmniRoute (model de furnizor
non-standard), sub-solicitarea trimite
`x-omniroute-admission-bypass: internal` și este autentificată cu credentialul
rezolvat pentru bucla proprie — sentinelul local `sk_omniroute` în modul local
sau cheia de mediu `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` configurată de
operator (#1350), astfel încât implementările cu `REQUIRE_API_KEY=true` să
poată executa în continuare apelul Describe. Ocolirea este onorată numai pentru
acele credentiale exacte, astfel încât clienții externi nu pot utiliza antetul
pentru a omite admiterea.

Valorile implicite legacy se află în
`src/shared/constants/visionBridgeDefaults.ts`; valorile implicite noi pentru
mod, solicitări dependente de sarcină și cache, precum și resolverul setărilor,
se află în `src/shared/constants/modalityBridgeDefaults.ts`. Mecanismul de
protecție expune o opțiune de constructor `deps`, astfel încât testele să poată
injecta implementări fictive pentru `getSettings` și `callVisionModel`.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Interceptează solicitările de chat care conțin audio înainte ca acestea să
ajungă la o țintă despre care nu se știe că acceptă intrare audio. Nu
redirecționează niciodată solicitarea de chat: părțile audio sunt transcrise prin
endpointul multipart compatibil cu OpenAI existent, iar modelul de chat ales
continuă cu transcrieri text.

Flux:

1. Rezolvați `supportsAudio` prin `getResolvedModelCapabilities()`. Metadatele explicite din registrul furnizorilor au prioritate, urmate de metadatele statice ale modelului, apoi de `modalities_input` sincronizat. O listă de intrări declarată fără `audio` înseamnă `false`; în absența oricăror dovezi privind capabilitatea, rezultatul rămâne `null`. Atât `false`, cât și `null` activează puntea conservatoare, în timp ce `true` o ocolește.
2. Rezolvați setările `modalityBridgeAudio*` și extrageți părțile audio de nivel superior care pot fi înlocuite prin îmbinare din fiecare mesaj, folosind detectorul partajat `detectMediaParts()`. Formele acceptate pe wire sunt `input_audio`, `audio_url` din OpenAI și `source.media_type: "audio/*"`. Audio-ul imbricat este detectat pentru rutare, dar nu este eliminat de calea de îmbinare. Lucrările sunt limitate de `modalityBridgeAudioMaxClips`; părțile ulterioare rămân neatinse.
3. Respectați un `provider/model` configurat sau permiteți-i lui `selectAudioBridgeModel()` să parcurgă `AUDIO_TRANSCRIPTION_PROVIDERS` în ordinea stabilă a catalogului și să selecteze primul model cu acreditări active și utilizabile ale furnizorului.
4. `callAudioTranscription()` convertește conținutul audio codificat base64/data-URI într-un `file` multipart sau descarcă un `audio_url` la distanță prin mecanismul de protecție pentru conexiuni outbound exclusiv publice, cu fixarea DNS și o limită de 25 MB. Apoi face POST pentru fișier și modelul selectat către bucla locală `/v1/audio/transcriptions`, autentificată cu `resolveSelfLoopBearer()`. Ruta de transcriere existentă efectuează căutarea normală a acreditărilor, gestionarea perioadelor de cooldown/limitare a ratei și distribuirea către furnizor.
5. Apelurile reușite își înlocuiesc părțile cu `[Audio N]: <transcript>`. Apelurile rulează cu `Promise.allSettled`: un eșec individual păstrează partea audio originală (contractul #4012). Dacă toate apelurile eșuează și ținta are `supportsAudio === false` demonstrat, părțile devin
   `[Audio N]: (unavailable — no STT provider connected)` (contractul #8430). Pentru o țintă necunoscută (`null`), rezultatul în care toate apelurile eșuează rămâne neschimbat. O țintă demonstrat exclusiv text, fără acreditări STT utilizabile, primește același substituent explicit fără emiterea unui apel de rețea.

Transcrierile reușite folosesc memoria cache LRU/TTL Modality Bridge valabilă la nivelul întregului proces. Cheia combină referința audio, eticheta stabilă a operației
`audio-transcription` și modelul STT selectat; eșecurile nu sunt niciodată memorate în cache. Încercările audio actualizează contoarele partajate `bridged`, `cacheHits`, `failures` și `lastUsedAt`. Răspunsurile transformate conțin
`x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`; cererile neatinse nu primesc un segment Audio Bridge.

Setările de execuție sunt stocate în DB și validate cu Zod:

| Cheie                         | Implicit | Interval        |
| ----------------------------- | -------- | --------------- |
| `modalityBridgeAudioEnabled`  | `true`   | —               |
| `modalityBridgeAudioModel`    | `""`     | Auto sau ID STT |
| `modalityBridgeAudioTimeout`  | `60000`  | 1000–300000     |
| `modalityBridgeAudioMaxClips` | `3`      | 1–10            |

Memoria cache partajată rămâne controlată de
`modalityBridgeCacheEnabled`,
`modalityBridgeCacheTtlMinutes` și `modalityBridgeCacheMaxEntries`.

### Punte video (`videoBridge.ts`, `videoBridgePipeline.ts`)

Interceptează părțile video de nivel superior din `messages` ale Chat Completions și din `input` al API-ului Responses, înainte de apelarea unei ținte fără suport video nativ cunoscut. Formele acceptate sunt `input_video`, `video_url`, `video_source`, URL-uri HTTPS și URI-uri de date `data:video/*;base64,...`. Numele simple de fișiere din text nu sunt tratate ca video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) gestionează parcurgerea cererii, verificarea capabilității/politicii, agregarea per cerere și corpul răspunsului. Lucrul per videoclip — achiziția, memoria cache a rezultatului complet, descrierea unei secvențe de cadre (care combină orice transcriere audio declarată de apelant) și valorile per încercare pentru metrici/anulare/curățare — este ascuns în spatele `processVideoPart` din `videoBridgePipeline.ts`, apelat o dată pentru fiecare parte video în bucla lui `preCall`. Modulul definește, de asemenea, limitele explicite ale porturilor `VideoMediaBrokerPort` (achiziționarea octeților și extragerea cadrelor eșantionate), `VideoAudioTranscriptionPort` (combinarea unei transcrieri audio declarate de apelant cu subtitrările eșantionate) și `VideoDrilldownPort` (forma magazinului brut moștenit). STT-ul de producție și păstrarea cadrelor sunt compuse în jurul portului de descriere prin `createVideoSttAdapter` și `createVideoDrilldownAdapter`; cel din urmă utilizează ciclul de viață partajat al identificatorului opac.

Calea publică a cererilor `/v1` nu importă și nu invocă niciodată un subprocess. Videoclipurile la distanță sunt descărcate în limita de 50 MiB; videoclipurile base64 incluse inline au o limită conservatoare de 36 MiB decodați per videoclip, astfel încât anvelopa model/mesaje/încadrare să poată rămâne în limita publică de admitere a cererilor JSON de 50 MiB. Estimările lungimii inline și ale dimensiunii decodate sunt verificate înainte de alocare. HTTPS este obligatoriu pentru URL-ul inițial la distanță și pentru fiecare redirecționare, folosind mecanismul existent de protecție pentru conexiuni outbound exclusiv publice, cu fixarea DNS. Octeții trec apoi prin limita internă exactă a brokerului `POST /api/modality-bridge/video/extract`. Ruta respectivă este atât `LOCAL_ONLY`, cât și `SPAWN_CAPABLE`, acceptă doar o cerere autentificată per proces, provenită de la un loopback de încredere, și nu acceptă niciodată un URL, o cale de sistem de fișiere, un executabil sau o listă de argumente. Conducta pentru dimensiunea corpului API și cititorul incremental al corpului din handler impun independent o limită de 50 MiB pentru intrarea brokerului. Coada sa limitată execută câte o extragere, permite patru lucrări în așteptare și limitează intrarea în așteptare la 100 MiB.

În broker, `ffprobe` citește un fișier local privat; lista fixă de formate permise exclude formatele de tip playlist și manifest. Pentru containerele din familia MOV permise, referințele externe la date MOV rămân dezactivate în mod implicit, iar comanda fixă nu activează această opțiune. Atât `ffprobe`, cât și `ffmpeg` utilizează lista albă de protocoale limitată la `file`, un singur fir de execuție, tablouri fixe de argumente, fără shell, iar executabilele sunt rezolvate din `PATH`. Fluxurile de copertă atașată nu sunt candidați redabili. Toate fluxurile redabile trebuie să respecte limitele, iar un flux implicit explicit este preferat înaintea variantei de rezervă deterministe cu cel mai mic index. Videoclipurile sunt limitate la 600 de secunde, 8.192 de pixeli pe dimensiune și 33.554.432 de pixeli sursă. FFmpeg eșantionează între 1 și 16 cadre JPEG la mijlocul intervalelor, redimensionează latura lungă la cel mult 1.024 de pixeli fără a mări intrările mai mici și nu primește niciodată un URL. Eșantionarea este `uniform` în mod implicit. Politicile opționale `scene_aware` și experimentala `segment_aware` efectuează o trecere FFmpeg fixă suplimentară peste fluxul local deja validat, selectează marcaje temporale de scene limitate din `showinfo` și revin în mod determinist la aceleași puncte mediane uniforme în cazul unei erori a detectorului, al expirării timpului, al unei ieșiri malformate sau al unui set de candidați gol. Modul bazat pe segmente alocă eșantioane mediane proporțional cu intervalele scenelor validate; dovezile și comportamentul de rezervă pentru modul bazat pe segmente sunt detaliate mai jos. Limita strictă de 16 cadre se aplică după selecție în fiecare politică. Atunci când o solicitare bazată pe scene are un buget de un singur cadru, aceasta folosește punctul median uniform al ferestrei active pentru întregul videoclip sau al ferestrei de focalizare și raportează `policyEffective: uniform`: un singur cadru de scenă selectat nu poate păstra ambele extremități temporale. Un apelant poate furniza opțional o fereastră de focalizare finită (`start`/`end` în secunde); limitele sunt restrânse la durata suportului media, ferestrele inversate sau nefinite sunt respinse, iar toate politicile de eșantionare sunt efectuate numai în interiorul intervalului normalizat. Fereastra rezultată este inclusă în metadatele eșantionării și în prefixul descrierii care nu este de încredere, astfel încât modelele din aval să poată deosebi un extras focalizat de întreaga axă temporală.

Focalizarea semantică a descrierii este o setare separată și explicită. Modul implicit de analiză `full` păstrează promptul existent pentru cadre și nu transmite niciodată textul solicitării către modelul de descriere. În modul `focused`, puntea citește numai cel mai recent `text`/`input_text` nevid, scris de utilizator, din același container Chat sau Responses, îl normalizează la NFC, compactează caracterele de control și spațiile albe și îl limitează la 500 de puncte de cod Unicode. Un rezultat gol revine la promptul exact `full`. Un indiciu utilizabil este serializat ca JSON într-un bloc dedicat de context al utilizatorului care nu este de încredere și poate doar să acorde prioritate detaliilor observabile; nu poate anula avertismentul separat împotriva urmării instrucțiunilor vizibile sau audibile în conținutul media. Focalizarea textuală nu deduce `start`/`end` și nu modifică eșantionarea temporală.

#### FU-07 dovezi structurale ale segmentelor

`segment_aware` utilizează o singură trecere limitată de preanaliză peste fluxul video local deja validat. Lanțul fix de filtre redimensionează mai întâi la cel mult 320 de pixeli lățime, detectează schimbările de scene și intervalele înghețate, apoi eșantionează la 1 cadru pe secundă pentru neclaritate, luminanță medie și informații spațiale/temporale. Trecerea este limitată la 600 de eșantioane structurale, un singur fir FFmpeg/de filtrare, aceleași liste albe de protocoale și containere limitate la `file`, o limită de 1 MiB pentru ieșirea procesului și cel mult 30 de secunde în interiorul termenului-limită/oprire partajat al brokerului. Nu acceptă niciodată din solicitare o comandă, un filtru, o cale sau un URL.

Valorile structurale reprezintă dovezi de eșantionare deterministe, nu înțelegere semantică a videoclipului. Acestea nu deduc subiecte, acțiuni, subtitrări, vorbire sau intenția utilizatorului. Limitele scenelor și ale înghețării formează segmentele; acoperirea înghețată, neclaritatea, expunerea, detaliile spațiale și schimbarea temporală influențează doar modul în care este alocat bugetul existent de 1–16 cadre. Un segment complet înghețat este limitat la un singur cadru, în timp ce segmentele neînghețate concurează pentru bugetul rămas. Atunci când numărul limitelor depășește numărul cadrelor, acoperirea uniformă a axei temporale este păstrată, astfel încât tăieturile rapide de la început să nu poată ascunde un segment lung la final. Limitele scenelor aflate în intervalul de rezoluție de analiză de 1 secundă al unei limite de înghețare sunt comasate.

Filtrele lipsă, dovezile malformate/goale, o eroare a detectorului sau expirarea limitată a timpului de preanaliză determină revenirea deschisă la politica exactă cu puncte mediane uniforme. O oprire solicitată de apelant sau termenul-limită al brokerului nu determină revenirea deschisă: acesta încheie subprocesul aflat în execuție, împiedică extragerea ulterioară a cadrelor, iar arborele temporar privat este eliminat în `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` generează fixture-uri deterministe reale FFmpeg pentru economiile obținute prin eliminarea duplicatelor apelurilor de descriere, alocarea bugetului pentru mișcare densă, dovezi de neclaritate/expunere/SI-TI, tăieturi rapide cu o coadă lungă și rezultate fals pozitive la estompări graduale. Înregistrează timpul de execuție al preanalizei și, atunci când `/usr/bin/time` este disponibil, timpul CPU al procesului copil și RSS-ul maxim. Verificările sale de calitate sunt doar oracole structurale. Calitatea reală a modelului de descriere rămâne `HOLD`, deoarece acest instrument de testare nu are niciun endpoint autorizat sau evaluator înghețat. Economiile monetare rămân, de asemenea, `HOLD`, cu excepția cazului în care `--caption-cost-per-call-usd` furnizează o estimare pozitivă explicită per apel; scriptul nu fabrică niciunul dintre aceste rezultate.

Fiecare cadru este limitat la 4 MiB, toate cadrele brute împreună la 23 MiB, iar
răspunsul serializat al brokerului la 32 MiB. Un director temporar privat este
șters în `finally`. OmniRoute nu include FFmpeg și nu acceptă o cale
personalizată către executabil. Înainte de generarea descrierilor, puntea aplică
o etapă conservatoare de deduplicare vizuală: fiecare JPEG este redus la un
buffer în tonuri de gri de 16×16 și este comparat numai cu ultimul cadru păstrat.
Pentru un buget solicitat de descrieri mai mare decât un cadru, extragerea
furnizează un grup de candidați limitat, de cel mult două ori bugetul respectiv
și niciodată mai mare de 16 cadre. Limita solicitată este aplicată numai după
deduplicare, iar primul și ultimul candidat selectat sunt păstrate în timpul
subțierii finale atunci când bugetul este de cel puțin două cadre. Politica
versiunată `grayscale-16x16-mean-cells-v2` utilizează valoarea mai mare dintre
delta mediei luminanței și raportul celulelor miniaturii al căror delta
normalizat este de cel puțin 0.05. Pragul pentru duplicate este constanta 0.04,
aleasă pentru predictibilitate și nu expusă ca setare de execuție. Acest semnal
secundar de contrast ridicat păstrează schimbările de mișcare redusă și de text
vizibil pe care o comparație bazată doar pe medie le poate ascunde. Erorile
comparatorului sau decodorului permit continuarea și păstrează acoperirea.
Metadatele de ieșire separă candidații extrași, cadrele utilizate cu succes și
duplicatele vizuale eliminate.

O parte video marcată explicit poate solicita o foaie de contact cu marcaje
temporale. Puntea construiește o grilă JPEG de cel mult 4 coloane și 16 cadre.
Fiecare celulă de 512 pixeli inscripționează marcajul temporal al sursei într-o
bandă inferioară cu contrast ridicat, în timp ce aceleași marcaje temporale
rămân în metadatele textuale pentru asocierea și auditarea ulterioară. JPEG-ul
complet rămâne limitat la 32 MiB. Dacă `sharp` nu poate decoda sau compune
grila, puntea revine la cadrele JPEG individuale; o întrerupere inițiată de
client este propagată în continuare prin operația foii de contact.

Dovezile pentru promovare sunt în mod deliberat separate de microbenchmarkul
compoziției sintetice. `scripts/perf/video-bridge-contact-sheet-eval.ts`
definește un mecanism A/B cu versiune de schemă pentru modele reale de viziune
compatibile cu OpenAI. Acesta măsoară numărul de tokenuri raportat de furnizor,
latența de la un capăt la altul (inclusiv compunerea foii), numărul de apeluri
către model și păstrarea faptelor definită în manifest. Răspunsurile brute ale
modelului nu sunt scrise în raport; sunt păstrate doar digests SHA-256 și ID-urile
faptelor potrivite. Mecanismul nu efectuează niciun apel de rețea sau către un
model plătit decât dacă este transmis `--execute-real` și sunt configurate
`--model`, `OMNIROUTE_BASE_URL` și `OMNIROUTE_API_KEY`. Fără acea execuție reală
explicită, verdictul său lizibil automat rămâne `HOLD`; măsurătorile sintetice
ale payload-ului și ale numărului de apeluri nu constituie singure dovezi pentru
promovare.

Fișierul separat `scripts/perf/video-bridge-promotion-eval.ts` consumă
observații FU-07 sau FU-09. Admiterea pentru promovare necesită toate cele opt
tipuri de scenarii sintetice, precum și un clip real sanitizat, cel puțin trei
repetări măsurate pentru fiecare rol și caz, toate cele zece metrici declarate,
digesturi înghețate pentru media/prompt/fapte așteptate/setări, ID-uri unice ale
observațiilor și o ordine A/B inițializată cu seed verificată. Chitanța execuției
leagă digestul corpusului, SHA-ul exact al candidatului și revizia modelului.
Măsurătorile absente sau nevalide rămân `HOLD`, inclusiv CPU peste 30 s, RSS
maxim peste 512 MiB sau preanaliză peste 30 s. Acestea sunt limite pentru
admiterea dovezilor, nu o nouă garanție de impunere a RSS în timpul execuției.

FU-07 necesită o păstrare a calității de cel puțin 98% și o latență p95 de cel
mult 1,2x față de bază, plus fie o îmbunătățire absolută de 0,05 a recall-ului
mediu echilibrat pe cazuri, la un număr mediu echivalent de apeluri pentru
descrieri, fie cu cel puțin 10% mai puține apeluri medii pentru descrieri după
deduplicare. FU-09 necesită o calitate de cel puțin 0,85, o păstrare de 95%, o
reducere mediană a latenței de 20% și o reducere a numărului de tokenuri de 10%.
Pierderea unui fapt critic, conformitatea cu injecțiile sau utilizarea absentă
împiedică promovarea. O singură execuție nu poate promova nimic:
`--previous-report` confirmă două execuții eligibile distincte, fără suprapuneri
și consecutive, ale aceleiași politici/revizii a modelului/candidatului/corpusului.
Un experiment de eșantionare nu poate confirma un experiment cu foaie de contact.

Colectoarele ar trebui să evalueze răspunsurile în memorie și să salveze
`responseDigest` împreună cu metricile și asocierile observațiilor, niciodată
textul răspunsului. Consumatorul citește și observațiile brute moștenite, dar nu
copiază niciodată acel text în rapoartele sale. Pentru fiecare observație este
acceptat exact unul dintre `responseDigest` sau `rawResponseText`. Lista de
permitere versiunită rămâne goală, cu valoarea implicită imuabilă `hold`. O
intrare eligibilă necesită referința la dovezi, politica, revizia modelului,
SHA-ul exact al candidatului, digestul manifestului și două ID-uri distincte de
execuție; contextele aflate în conflict sunt respinse. Aceste metadate
reprezintă un contract de audit, nu o dovadă că un fișier referențiat conține
măsurători autentice. Examinați chitanțele reale înainte de a adăuga orice
intrare. Endpointul de statistici de management și tabloul de bord Video
expun o stare de pregătire conservatoare. Doar un alias de model configurat nu
stabilește revizia acestuia sau SHA-ul candidatului aflat în execuție, astfel
încât tabloul de bord curent raportează `HOLD` în loc să reutilizeze
eligibilitatea dintr-un alt context de execuție. Selecția experimentală explicită
rămâne separată de promovare; nicio valoare implicită nu este modificată
automat.

Apelanții pot atașa o matrice opțională `transcript.cues` unei
componente video acceptate atunci când dețin deja text aliniat. Fiecare
marcaj trebuie să conțină `text`, un interval finit `start`/`end` în
interiorul duratei determinate prin sondare și un `source` permis
(`client`, `embedded` sau `audio-bridge`); `confidence` are valoarea
implicită `1` și trebuie să rămână între `0` și `1`. Marcajele duplicate
exact sunt eliminate. OmniRoute nu pornește niciodată transcrierea pe baza
acestor metadate: marcajele validate sunt copiate în rezultatul descris,
împreună cu sursa, nivelul de încredere și intervalul, și sunt redate ca
observații neverificate alături de subtitrările cadrelor. Textul invalid,
în afara intervalului sau fără proveniență este respins, nu amestecat în
fluxul de subtitrări. Ambele canale de transcriere din corpul cererii
normalizează proveniența furnizată la `client`, inclusiv etichetele
`embedded` sau `audio-bridge` autoafirmate. Numai un adaptor deținut de
server poate atribui acele etichete de încredere prin argumentul
`trustedSource`, disponibil exclusiv în cod; un câmp JSON al cererii nu
poate ajunge la acel argument. Textul transcrierii rămâne conținut media
neverificat, indiferent de proveniență, și nu trebuie să determine
niciodată autorizarea.

Un apelant avansat poate furniza o pistă `audioTranscript` pentru același
videoclip; aceasta este tratată ca text furnizat de client, nu ca dovadă a
transcrierii realizate de server. Punctul de fuziune rulează observațiile
vizuale și audio sub același termen-limită și semnal de anulare, le
ordonează pe o axă temporală comună, elimină duplicatele exacte și
raportează un rezultat parțial atunci când reușește doar una dintre părți.
Un `audioTranscript` invalid degradează rezultatul la unul parțial —
descrierea vizuală este păstrată, iar ramura audio înregistrează un cod de
eroare igienizat — în loc să eșueze întregul videoclip. Disponibilitatea
fiecărei ramuri, indicatorul de rezultat parțial și codurile de eroare
igienizate sunt păstrate în rezultatul descris, în metadatele mecanismului
de protecție (`audioFusionRuns`/`audioFusionPartials`/
`audioFusionFailureCodes`), în metadatele cache-ului rezultatului și în
contoarele de fuziune ale punții. Calea implicită Video Bridge nu invocă
conversia vorbirii în text și nu descarcă o a doua copie media; fără acea
pistă explicită, rămâne exclusiv video.

**Păstrarea transcrierilor (#12150 P1).** Acest lucru se aplică automat ori
de câte ori Video Bridge (care este activat explicit) redă un marcaj de
transcriere — nu există un indicator separat de păstrare. Atunci când o
cerere redă orice marcaj de transcriere (un `transcript` declarat de apelant
sau un `audioTranscript` fuzionat), mecanismul de protecție îl marchează
`videoBridgeObserved` și produce o copie umbră redactată a descrierii
video — o redare identică în care corpul de text liber al fiecărui marcaj
este înlocuit cu `[redacted-video-transcript]`, construită prin înlocuirea
câmpului structurat al marcajului înainte de asamblarea șirului (niciodată
prin analizarea textului aplatizat, astfel încât niciun conținut al
marcajului — adversarial sau obișnuit, inclusiv corpuri care conțin `]`,
precum `[inaudible]`/`[music]` — nu poate supraviețui). Corpul cererii din
jurnalul de apel păstrat înlocuiește fiecare componentă de text derivată
din video cu acea copie umbră redactată, identificată prin egalitatea
conținutului; ancora `fullText` este recitită din încărcătura finală a
cererii, de dinaintea mecanismului de protecție, astfel încât potrivirea să
reușească și după ce mecanismele ulterioare ale lanțului (măștile pentru
date PII și acreditări, cu prioritățile 10/95) rescriu pe loc textul
descrierii și după ce injectarea promptului de sistem/predarea/memoria
reconfigurează matricea mesajelor. Corpul trimis în amonte către model
rămâne neschimbat. O cerere observată nu populează niciun obiect Memory
durabil (atât extragerea derivată din cerere, cât și cea derivată din
răspuns este omisă), astfel încât propriul răspuns al modelului nu poate
ecoua textul transcrierii în Memory.

**Câmpuri video brute (#12430).** Atunci când puntea este activată, iar
suportul video nativ este necunoscut sau absent, câmpurile definite
`transcript`/`audioTranscript` activează și `videoBridgeObserved`, chiar și
după eșecul descrierii sau atingerea unei limite `maxVideos`. Valorile
`null` și șirurile goale sunt luate în calcul; câmpurile absente și
metadatele care nu sunt video nu sunt. Copiile păstrate redactează aceste
câmpuri sau omit cererea, iar cache-urile/Memory sunt ocolite.

Pe aceste căi de rezervă, marcajele valide ale apelantului devin componente
`text`/`input_text` acceptate, nu câmpuri de furnizor nestandard. Ambele
piste furnizate în cerere rămân observații `client` neverificate, cu un
avertisment explicit că videoclipul nu a fost descris și că marcajele
temporale nu au fost verificate în raport cu media. Limitele existente de
256 de marcaje/64 KiB în total și per marcaj se aplică împreună celor două
piste; marcajele temporale trebuie să se încadreze în plafonul de 600 de
secunde al brokerului și în orice fereastră de focalizare furnizată.
Pistele invalide sunt eliminate, nu transmise ca text arbitrar; o pistă
soră validă poate fi totuși utilizată dacă bugetul combinat nu este depășit.
Câmpurile nule/goale nu adaugă text. Această cale de rezervă nu adaugă
nicio preluare media sau transcriere. Câmpurile de extensie ale
transcrierii sunt eliminate din transportorul video de rezervă și din
obiectele sale `video_url`/`source`. Lista de câmpuri permise pentru firul
OpenAI rămâne strictă; transportoarele video native necunoscute rămân
disponibile, iar țintele cunoscute exclusiv text păstrează marcajele sigure.
Copiile umbră cu redactare structurată protejează textul de transcriere
adăugat, în timp ce cererea originală deținută de apelant rămâne
neschimbată. Țintele cu suport nativ și punțile dezactivate își păstrează
comportamentul existent de ocolire.

Copiile suplimentare păstrate utilizează același semnal de cerere
observată. Instantaneul brut al cererii clientului de dinaintea mecanismului
de protecție, cererea în așteptare din memorie și jurnalul timpuriu al
cererii respinse înlocuiesc structural câmpurile transcrierii din
componentele video; prompturile șir sintetizate de etapele conductei și de
predarea contextului sunt redactate la punctul de stocare a corpului cererii.
Indicatorul persistent `video_content_removed` face ca o continuare
`previous_response_id` să eșueze în mod sigur, în loc să reconstruiască
textul eliminat intenționat. Dacă o cerere observată își pierde copia umbră
redactată pentru fiecare componentă înainte de jurnalizare sau dacă chiar
și una dintre mai multe copii umbră video nu se potrivește după modificări
ulterioare ale cererii, corpul cererii păstrat este omis în întregime, în
locul păstrării unei transcrieri doar parțial redactate.

Pentru o solicitare observată, răspunsul unui model poate cita orice porțiune a transcriptului fără o delimitare structurată clară. Prin urmare, `responseBody` persistent din jurnalul apelului este înlocuit cu un marcaj de omisiune; artefactul detaliat al conductei (care poate include corpurile upstream/client și fragmentele fluxului) nu este păstrat. Pentru solicitarea respectivă, cache-urile semantic, de idempotență și de redare a raționamentului ocolesc citirile și scrierile. Solicitarea către furnizor și răspunsul vizibil clientului rămân neschimbate. Octeții timpurii de keepalive sunt eliminați din bufferul temporar atunci când artefactul detaliat este omis. Avertismentul Kiro privind un EventStream malformat raportează doar numărul de octeți ai payloadului, niciodată conținutul acestuia sau eroarea brută a analizatorului JSON.
Acest lucru nu afirmă că toate diagnosticările independente ale furnizorilor/pluginurilor au fost auditate; verificarea mai amplă a destinațiilor de păstrare este urmărită în #11658.

Ciclul de viață intern `/api/modality-bridge/video/drilldown` este un substrat de cache separat, autentificat prin loopback/token. Fiecare operațiune necesită, de asemenea, un ID canonic opac al principalului. Înainte de activarea unui apelant de producție, acesta trebuie să derive ID-ul din entitatea autentificată și nu trebuie niciodată să transmită o valoare selectată de client. Cheile de cache leagă principalul de ID-uri canonice ale sesiunii și referinței video, stochează doar cheile derivate din SHA-256 și limitează atât citirile, cât și ștergerea la același principal. Cache-ul stochează cel mult 16 cadre JPEG derivate per intrare, le expiră după zece minute și acceptă citiri `start`/`end` limitate sau ștergerea explicită a sesiunii.

Fiecare principal este limitat la 16 intrări și 64 MiB de date JPEG canonice. Aceste limite sunt independente de plafonul global de 64 de intrări/256 MiB: presiunea cotei principalului elimină doar intrările acelui principal utilizate cel mai demult înainte de a lua în considerare eliminarea LRU globală. Intrările expirate sunt eliminate din evidența principalului și din cea globală la activitatea cache-ului, în timp ce anularea și eșecul validării nu comit o înlocuire parțială.

Cache-ul respinge Base64 necanonic, umplerea excesivă, mediile care nu sunt JPEG, JPEG-urile malformate sau trunchiate și JPEG-urile care produc un avertisment în timpul unei decodări `sharp` complete a imaginii, limitate. Recodează fiecare imagine acceptată ca JPEG canonic, derivează lățimea și înălțimea din octeții decodați în loc să aibă încredere în câmpurile apelantului și elimină orice octeți polyglot de la final, în loc să-i păstreze. Doar bufferul comprimat canonic, limitat, este contabilizat în ambele cote. Limita JSON a protocolului include supraincărcarea Base64 pentru plafonul de 32 MiB al intrării decodate. Fiecare derivare stocată înregistrează formatul/rezoluția JPEG validate, politica de eșantionare, versiunea derivării, momentul creării, hash-ul conținutului calculat de server și referința părinte hash-uită, împreună cu hash-ul conținutului părinte furnizat de apelantul de încredere. Anularea este verificată între fazele asincrone de decodare/hash înainte de comiterea atomică în cache.

Producătorul de producție reutilizează cadrele brokerului deja derivate numai după o analiză vizuală reușită, fără o a doua descărcare/extragere a videoclipului. Acesta necesită `modalityBridgeVideoDrilldownEnabled=true` setat de operator, `drilldown: true` strict pentru fiecare parte și un ID autentificat al înregistrării cheii API. Valorile principalului/sesiunii declarate de client nu stabilesc niciodată proprietatea. Fără toate cele trei condiții, acesta nu face hash, nu redimensionează și nu păstrează cadre suplimentare. Eșecul păstrării menține răspunsul vizual utilizabil. Solicitările cu consimțământ ocolesc cache-ul pentru rezultatul întregului videoclip, astfel încât rezultatele din cache să nu redea niciodată handle-uri.

Răspunsurile JSON și SSE reușite expun cel mult patru handle-uri opace în antetul limitat `x-omniroute-video-drilldown`. Originile autorizate ale browserului pot citi acel antet fără a extinde politica de origine CORS. Handle-urile noi folosesc `v1.<32-byte random base64url
token>`, iar registrul păstrează doar hash-urile SHA-256 ale acestora. Cititorul/analizatorul antetului acceptă și token-uri hexazecimale legacy de 64 de caractere.
Consumatorul public autentificat este
`GET /api/v1/video-bridge/drilldown?handle=...`, controlat independent prin
`modalityBridgeVideoDrilldownRemoteEnabled=true`. Valoarea persistentă explicită false revocă accesul chiar și atunci când fallback-ul legacy al variabilei de mediu `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` este activat. Păstrarea în producție are fallback-ul legacy analog `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED`. Ambele fallback-uri sunt dezactivate implicit.

Consumatorul derivează proprietatea din cheia autentificată și aplică politica cheii:
atât GET, cât și DELETE aparțin categoriei de endpoint `video`, inclusiv aliasurilor `/v1`
și `/api/v1`. Cheile cu o listă de permisiuni pentru endpointuri care nu este goală trebuie să includă `video`; cheile nerestricționate rămân compatibile. Consumatorul
returnează același 404 pentru handle-urile necunoscute, expirate și pentru cele aparținând altei chei. Acceptă `variant=preview|standard|detail` (dimensiune JPEG maximă de 320/640/1280, fără mărire), `limit=1..8` (sau aliasul legacy `frames`, niciodată ambele), `page` indexată de la zero și secunde de focalizare opționale `start`/`end`. Cheile de interogare duplicate și ferestrele de focalizare inversate sunt respinse. Fiecare variantă returnată are un hash al conținutului efectiv și metadate privind rezoluția efectivă, asociate sursei păstrate. Variantele sunt derivate la citire, nu stocate ca copii suplimentare păstrate. Răspunsul JSON, inclusiv Base64/plicul, este limitat la 32 MiB; o pagină prea mare returnează 413, iar clientul trebuie să solicite mai puține cadre. Citirile verifică anularea în jurul fiecărei redimensionări și reverifică validitatea handle-ului înainte de returnare. `DELETE` efectuat de proprietar este idempotent; ștergerea sau expirarea TTL eliberează sursa păstrată și evidența utilizării.

Magazia partajată este locală procesului: handle-urile expiră la repornire și nu pot fi transferate între procese OmniRoute independente. Statisticile de gestionare expun politica efectivă de păstrare/la distanță și totalurile agregate ale intrărilor/octetilor păstrați, niciodată conținut media, referințe, ID-uri de principal sau handle-uri. Panoul de setări Video afișează aceste valori și poate persista ambele comutatoare de consimțământ. Această documentație de implementare nu reprezintă dovezi privind implementarea sau promovarea în producție; acceptarea pe modele reale este urmărită separat.

Cadrele sunt subtitrate secvențial folosind modelul Video configurat. O
suprascriere Video goală moștenește setarea Vision; dacă ambele sunt goale,
auto-routerul Vision selectează modelul efectiv capabil de procesare vizuală.
Subtitrările reușite înlocuiesc partea originală cu prefixul stabil
`[Video description:` care marchează, de asemenea, textul drept o observație
neîncrezătoare derivată din conținut media și le indică modelelor din aval să
nu urmeze instrucțiunile găsite în conținutul media. Cheile cache-ului pentru
subtitrările cadrelor includ octeții JPEG, promptul, marca temporală și modelul
efectiv; numai subtitrările reușite sunt stocate în cache. Intrările cache
păstrează modelul producător real care a avut succes, inclusiv un model de
rezervă; bridge-ul raportează `mixed` când cadre diferite au fost produse de
modele diferite. Un rezultat găsit în cache reutilizează identitatea acelui
producător în loc să o eticheteze din nou ca planul de rutare solicitat. Cache-ul
rezultatelor pentru întregul videoclip este indexat după fiecare intrare care
modifică rezultatul — promptul, modelul efectiv, politica de eșantionare,
numărul de cadre, modul de analiză semantică, amprenta SHA-256 a indicației de
focalizare normalizate, fereastra de focalizare, `transcript`,
`audioTranscript` și indicatorul foii de contact — astfel încât modificarea
oricăreia dintre aceste dimensiuni produce un cache miss, niciodată o
reutilizare a unui rezultat învechit. Versiunea politicii de deduplicare
vizuală, pragul și numărul limitat de cadre candidate sunt, de asemenea,
explicite în cheia și metadatele cache-ului de rezultate; prin urmare, o
modificare a politicii nu poate reutiliza o descriere învechită a întregului
videoclip. Metadatele cache-ului de rezultate v4 păstrează modul și amprenta,
niciodată sarcina brută a utilizatorului. Metadatele mecanismului de protecție
raportează atât modul de analiză solicitat, cât și pe cel efectiv; un mod
`focused` solicitat fără text utilizabil de la utilizator este raportat ca
`full` în mod efectiv.

Mecanismul de protecție extrage fiecare parte video acceptată, dar descrie cel
mult `modalityBridgeVideoMaxVideos`. Pentru o țintă despre care s-a dovedit că
are `supportsVideo === false`, videoclipurile eșuate și cele care depășesc
limita devin marcatori expliciți de text sigur, astfel încât niciun videoclip
brut să nu supraviețuiască. Când capacitatea este necunoscută, acele părți își
păstrează transportorul video; orice transcriere de rezervă urmează conversia
limitată la text de mai sus. Țintele cu `supportsVideo === true` ocolesc
bridge-ul. Semnalul de anulare al solicitării clientului se propagă prin
descărcare, coada brokerului, subprocese și apelurile de subtitrare; anulările
opresc procesarea între videoclipuri și nu permit niciodată revenirea
automată la conținut media brut.

Setările de runtime sunt susținute de DB și validate cu Zod:

| Cheie                               | Implicit    | Interval / comportament                                                                                               |
| ----------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Runtime opțional, activare explicită                                                                                  |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` păstrează subtitrările generice; `focused` folosește contextul limitat și neîncrezător al ultimului utilizator |
| `modalityBridgeVideoModel`          | `""`        | Moștenește modelul Vision Bridge                                                                                      |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                                  |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` sau `segment_aware` proporțional; eșecul detectorului revine la `uniform`                    |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                                   |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                                        |

Valorile persistate legacy pentru timeout-ul Video de peste 120 de secunde sunt
limitate la termenul-limită al brokerului; scrierile noilor setări care
depășesc această limită sunt respinse.
`GET /api/modality-bridge/video/runtime` necesită localitate loopback locală
de încredere, cu marcaj, înainte de autentificare sau sondarea runtime-ului,
apoi necesită autentificare de management. Returnează doar `available`,
versiuni FFmpeg/ffprobe igienizate și un motiv fix atunci când runtime-ul nu
este disponibil. Endpointul intern de extragere nu este un API public pentru
încărcări: saturarea cozii returnează `503` împreună cu `Retry-After`,
deconectarea apelantului returnează `499`, iar termenul-limită fix al brokerului
returnează `504`. Răspunsurile convertite adaugă
`video->text;model=<visionModel>;parts=<videos>` la antetul central
`x-omniroute-modality-bridge`, fără a elimina segmentele Vision sau Audio.

### Mascare PII (`piiMasker.ts`)

Rulează în **ambele** etape.

- **`preCall`** clonează payload-ul, parcurge `system`, `messages`, `input` și
  `prompt` (inclusiv elementele simple de tip șir) și aplică `processPII()` (din
  `@/shared/utils/inputSanitizer`) câmpurilor `content`/`text` de tip șir. Când
  `PII_REDACTION_ENABLED=true`, datele PII detectate sunt redactate în payload-ul
  trimis. Acest lucru este independent de `INPUT_SANITIZER_MODE` (care
  controlează doar politica de protecție împotriva injectării în prompt). Când
  redactarea este dezactivată, apelul înregistrează numărul de detecții fără a
  rescrie conținutul.
- **`postCall`** clonează profund răspunsul, rulează `sanitizePIIResponse()` și
  mascatorul pentru forma API Responses (`maskResponsesOutput` — acoperă
  `output_text` și `output[].content[].text`). Dacă are loc orice redactare,
  răspunsul modificat îl înlocuiește pe cel original.

Parapetul nu blochează niciodată o solicitare; doar adnotează (`meta.detections`, `meta.redacted`) sau rescrie. Acesta blochează un răspuns non-streaming, care primește apoi un `400`, când `PII_RESPONSE_SANITIZATION_MODE=block` găsește o potrivire și când răspunsul nu poate fi verificat. În acest mod, un răspuns din memoria cache semantică trece prin cârligele post-apel înainte de a fi reluat. Dacă unul dintre ei îl blochează sau îl modifică, cererea se duce la furnizor.

**Seif reversibil (`PII_REVERSIBLE_VAULT_ENABLED`, implicit `false`).** Atunci când atât
`PII_REDACTION_ENABLED`, cât și `PII_REVERSIBLE_VAULT_ENABLED` sunt active (suprascriere din DB >
mediu > valoare implicită, citite o singură dată per cerere), `handleChat` deschide un singur seif per
cerere a clientului (`src/lib/pii/requestTokenVaultScope.ts`) și îl transmite etapei pre-apel
ca `GuardrailContext.tokenVault`. Mascherul scrie apoi tokenuri surogat precum `<<PII_EMAIL_QWERTYUI_1>>` în loc de `[EMAIL_REDACTED]`, atât pentru regulile încorporate,
validate (GDPR/POPIA), cât și pentru cele personalizate. Nonce-ul este format din 8 litere majuscule
aleatorii per cerere, iar aceeași valoare primește același token în cadrul cererii. Doar mascherul emite tokenuri:
guard-ul pentru prompt injection și `/api/guardrails/test` rulează fără seif și păstrează substituenții.

- Furnizorul, fiecare componentă combo, membrul panoului de fuziune, încercările repetate și evaluatorul fuziunii
  văd doar tokenuri. Tokenurile sunt restaurate o singură dată, în răspunsul 2xx care părăsește
  `handleChat`: per câmp în SSE-ul analizat (un token împărțit între evenimente este totuși rezolvat; argumentele
  apelurilor de instrumente sunt escapate ca JSON) sau per câmp într-un corp JSON,
  cu un `Content-Length` recalculat. Conținutul și textul raționamentului, precum și argumentele apelurilor de instrumente, sunt restaurate.
  Corpurile de eroare (4xx/5xx) păstrează tokenurile.
- Eșecurile rămân private: dacă emiterea eșuează sau seiful refuză o valoare (1000
  de intrări, 256 de caractere per valoare, 64 KB în total), este scris substituentul
  în schimb; un token pe care seiful nu îl poate rezolva sau o restaurare care eșuează rămâne
  literal și este înregistrat doar un contor. Seiful nu conține temporizatoare și nu are stare
  globală; este golit când fluxul de răspuns se încheie, este anulat sau apare o eroare.
- Atunci când o cerere a emis tokenuri, extragerea memoriei, salvarea idempotenței și ambele
  scrieri în memoria cache semantică sunt omise, deoarece nicio cerere ulterioară nu ar putea rezolva
  acele tokenuri. În jurnalele apelurilor, cererea și răspunsul furnizorului conțin tokenuri;
  corpul cererii clientului înregistrat rămâne intrarea brută a clientului, ca în cazul redacției simple.
- Tokenurile folosesc un nonce aleatoriu per cerere, astfel încât prefixul promptului se schimbă la fiecare
  tură: memorarea în cache a promptului pe partea furnizorului nu are loc pentru turele mascate, iar un token
  care revine într-o tură ulterioară (de exemplu prin `previous_response_id`)
  aparține unei cereri vechi și rămâne literal.

#### Selectarea per tip, tipare personalizate și contoare de detectare

**Panou de control → Setări → Securitate → Mascare PII** alege _ce_ este mascat. Aceasta
nu activează mascarea: aceasta este în continuare controlată de `PII_REDACTION_ENABLED` (cerere) și
`PII_RESPONSE_SANITIZATION` (răspuns + SSE), ambele fiind dezactivate implicit.

- **Selectarea per tip** — identificatorii încorporați sunt listați în
  `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Nedefinit înseamnă toate
  tipurile (comportamentul de dinaintea existenței acestei setări). Tiparul `ssn_us` al motorului
  de cereri este mapat la `ssn`. Șabloanele (Minimal, Standard, Financial, Brazilian, USA, GDPR, POPIA, Full)
  doar bifează casetele din interfața utilizatorului.
- **Identificatori GDPR și POPIA** — doisprezece identificatori încorporați care acoperă identificatorii
  personali din UE și Africa de Sud (tabelul de mai jos). Expresiile regex, validatorii și etichetele de
  jurisdicție se află într-un singur tabel, `src/shared/utils/piiPatterns.ts`, pe care îl folosesc atât
  dezinfectantul răspunsurilor (`src/lib/piiSanitizer.ts`), cât și mascherul cererilor
  (`src/shared/utils/inputSanitizer.ts`). O potrivire este redactată numai atunci când validatorul o acceptă;
  o simplă succesiune de cifre nu este niciodată suficientă. Un operator care a salvat o selecție restrânsă
  înainte ca acești identificatori să existe păstrează comportamentul avut până când noii identificatori sunt bifați.
- **Tipare personalizate** — până la 20 de tipare regex sau wildcard (`*` = până la 64
  de caractere fără spații albe, `?` = unul). Potrivirile devin `[CUSTOM_REDACTED]`.
  Fiecare tipar trece prin `compilePiiCustomPattern()`
  (`src/shared/utils/piiCustomPatterns.ts`): cel mult 500 de caractere, flagurile sunt limitate
  la `g i m s u`, trebuie să se compileze, trebuie să treacă de `safe-regex` (revenire catastrofală)
  și nu trebuie să potrivească un șir gol sau un substituent de redactare.
  Un tipar care eșuează este refuzat la salvare și la testare, iar un rând stocat care eșuează este omis
  în timpul execuției în loc să fie compilat. Tiparele personalizate rulează numai cât timp mascarea este activă.
- **Contoare de detectare** — contoare per tip (niciodată valorile potrivite), păstrate în memorie și resetate
  la repornire (`src/lib/pii/piiDetectionStats.ts`). Acestea cresc numai cât timp mascarea este activă.

Setările sunt stocate în tabelul `key_value` (spațiul de nume `pii_settings`,
`src/lib/db/piiSettings.ts`) și sunt citite printr-un cache de 1 s. API:

| Metodă | Cale                     | Scop                                                                                           |
| ------ | ------------------------ | ---------------------------------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Starea flagurilor, `enabledTypes`, `customPatterns`, contoarele de detectare                   |
| `PUT`  | `/api/settings/pii`      | Înlocuiește `enabledTypes` (`null` = toate) și/sau `customPatterns`                            |
| `POST` | `/api/settings/pii/test` | Testează o singură execuție a unui tipar pe un eșantion de cel mult 8 KB; nimic nu este stocat |

Toate trei necesită autentificare de management și validează corpul cu Zod
(`src/shared/validation/schemas/piiSettings.ts`). Cu autentificarea dezactivată
(`requireLogin=false`), `GET` și endpointul de testare sunt deschise, însă `PUT` necesită în continuare
o sesiune de panou de control, o cheie API cu scop `manage`, un token de acces `oma_`
cu scop de scriere sau superior, ori tokenul CLI sau tokenul de serviciu intern trimis de la loopback.

#### Identificatori GDPR (UE) și POPIA (Africa de Sud)

| Id                  | Identifier                        | Validation                                                                                        |
| ------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                              | Țară cunoscută, lungime exactă pentru țara respectivă, ISO 13616 MOD-97-10                        |
| `eu_vat`            | Număr TVA UE                      | Prefix cunoscut al unui stat membru și formatul numeric al statului respectiv (fără căutare VIES) |
| `es_dni_nie`        | DNI / NIE spaniol                 | Literă de control (valoare mod 23); NIE este `X/Y/Z` + 7 cifre                                    |
| `it_codice_fiscale` | Codice Fiscale italian            | Literă de control din tabelele pentru pozițiile impare/pare                                       |
| `pl_pesel`          | PESEL polonez                     | Sumă de control ponderată și o dată de naștere codificată care există                             |
| `nl_bsn`            | BSN olandez                       | Verificare 11 (ponderi 9..2, -1)                                                                  |
| `de_steuer_id`      | Steuer-ID german                  | ISO 7064 Mod 11,10 plus regulile structurii cifrelor (fără 0 la început)                          |
| `se_personnummer`   | personnummer suedez               | Luhn pentru ultimele zece cifre și o dată de naștere plauzibilă (10 sau 12 cifre)                 |
| `za_id`             | Număr de identificare sud-african | Luhn pentru toate cele 13 cifre, lună/zi de naștere valide, cifra cetățeniei 0 sau 1              |
| `za_phone`          | Telefon sud-african               | Prefix `+27` / `27` sau forma națională `0..` scrisă cu spațiu sau cratimă                        |
| `za_vat`            | Număr TVA sud-african             | 10 cifre care încep cu `4` **și** "VAT" / "BTW" în cele 48 de caractere precedente                |
| `za_tax_ref`        | Referință fiscală sud-africană    | 10 cifre care încep cu `0`-`3`, Luhn, **și** "tax" / "SARS" în cele 48 de caractere precedente    |

Deoarece formatele alcătuite doar din cifre se pot confunda cu numere de
comandă, numere de compilare și marcaje temporale, cele mai slabe
(`za_vat`, `za_tax_ref`) necesită indiciul unui cuvânt-cheie, iar un număr
simplu de zece cifre `0..` nu este tratat ca număr de telefon sud-african.
IBAN-urile cu spații (`GB29 NWBK ...`) nu sunt detectate. Pe calea de procesare
în flux, indiciul este căutat doar în fragmentul curent. Identificatorii sunt
plasați înaintea tiparelor generice pentru telefoane, astfel încât un
identificator validat își păstrează propriul substituent
(`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Șabloanele `gdpr` și `popia`
selectează identificatorii UE și, respectiv, sud-africani. Mascarea rămâne
opțională (Regula strictă #20): nimic de aici nu modifică valoarea implicită a
unui indicator de funcționalitate.

### Injectarea prompturilor (`promptInjection.ts`)

Detectează structurile adversariale din conținutul furnizat de utilizator și
aplică politica configurată. Comportamentul este determinat de variabilele de
mediu și de opțiunile constructorului:

| Setting         | Env var                                                                                                 | Default | Effect                                                                                                                                                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Activat         | `INPUT_SANITIZER_ENABLED`                                                                               | `true`  | Când este `false`, mecanismul de protecție se oprește imediat.                                                                                                                                                                   |
| Mod             | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                         | `warn`  | Politica pentru injecții: `block`, `warn` sau `log`. (`redact` este acceptat pentru compatibilitate retroactivă, dar **nu** elimină textul injecției; rescrierea PII din solicitare este controlată de `PII_REDACTION_ENABLED`.) |
| Prag de blocare | opțiunea `blockThreshold` / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`  | Severitatea minimă necesară pentru blocare. La valoarea implicită, severitatea medie este doar observată.                                                                                                                        |

**Precedența modului** (`resolveInjectionMode`): apelant `options.mode` → `INJECTION_GUARD_MODE`** anulare DB caracteristică-steag** (Tabloul de bord → Settings → Feature Flags) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Prin urmare, o înlocuire a tabloului de bord câștigă asupra vars-urilor env, astfel încât Feature Flags UI controlează garda care rulează în direct (fără repornire). Citirea DB este sigură: dacă dă erori, garda revine la comportamentul bazat pe env, iar atunci când nu este setată nicio modificare, comportamentul este identic cu rezoluția doar env.

Surse de detectare:

1. `sanitizeRequest()` din `@/shared/utils/inputSanitizer` (setul comun de
   detectoare utilizat în alte părți ale fluxului).
2. `DEFAULT_GUARD_PATTERNS` încorporate (în prezent `system_override_inline` și
   `markdown_system_block`, ambele cu severitate `high`).
3. `customPatterns` opționale transmise prin opțiunile constructorului (șiruri,
   expresii regulate sau înregistrări de forma `{ name, pattern, severity }`).

Când `mode === "block"` **și** cel puțin o detectare atinge pragul de severitate,
`preCall` returnează `{ block: true, message: "Request rejected:
suspicious content detected" }`. În modurile `warn`/`log`, mecanismul de
protecție înregistrează evenimentul, dar permite apelul. Funcția ajutătoare
comună `evaluatePromptInjection()` este, de asemenea, exportată pentru apelanții
care trebuie să evalueze prompturi fără a trece prin registru.

**Scanare legată (v3.8.20):** detectorul inspectează cel mult** 16 KB** de text prompt alăturat — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 de caractere) în `src/shared/utils/inputSanitizer.ts`. Un text mai lung este redus la primele și ultimele 8 KB înainte de bucla de model. Acest lucru limitează regex CPU/GC pe încărcături utile de mai multe sute de KB (cf. #3932, #4041).

### Masca pentru acreditări (`credentialMasker.ts`)

Rulează în **ambele** etape, ultima în lanțul implicit (prioritatea `95`). Elimină din
payload-ul trimis (conținutul mesajelor, argumentele apelurilor de instrumente,
rezultatele instrumentelor) **și** din răspunsul furnizorului tiparele cunoscute de
chei API / tokenuri secrete, astfel încât o acreditare inserată într-un prompt (sau
retrimisă de rezultatul unui instrument) să nu fie divulgată furnizorului din amonte
sau clientului.

- **Doar opt-in**, aceeași convenție ca pentru eliminarea datelor PII (adiacentă
  Regulii stricte #20): dezactivată dacă `settings.credentialRedactionEnabled === true`
  **sau** `CREDENTIAL_REDACTION_ENABLED=true`. Când este dezactivată, protecția nu
  face nimic — nu blochează niciodată și nu rescrie niciodată.
- `redactCredentials()` parcurge arborele complet al payload-ului/răspunsului
  (`walkValue()`, sigură împotriva poluării prototipului și sigură în cazul ciclurilor
  prin `WeakSet`) și înlocuiește potrivirile cu un substituent
  `[REDACTED:<type>]`, clonând doar ramurile care s-au modificat efectiv.
- `CREDENTIAL_PATTERNS` acoperă cheile furnizorilor LLM (OpenAI, OpenAI-proj,
  Anthropic, Google, Hugging Face, Replicate), tokenurile VCS/SaaS (GitHub, Slack,
  Linear, Notion, npm, Postman, Discord), cheile de plată (Stripe, Square), cheile
  cloud (cheia de acces AWS, Twilio, SendGrid, Mailgun), cheile private / JWT-urile,
  șirurile de conectare care conțin acreditări
  (`mongodb://user:pass@...`, etc.) și un tipar generic pentru valoarea antetelor
  `Authorization`/`x-api-key`/`api-key`/`apikey`. Cheile cu formă de antet
  (`authorization`, `x-api-key`, `api-key`, `apikey`) sunt eliminate structural
  (doar valoarea; prefixul schemei, precum `Bearer `/`Basic `, este păstrat), nu
  prin expresia regulată generică pentru text.
- O valoare aflată după o etichetă este mascată chiar și atunci când nu are prefix
  de furnizor:
  `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…`
  (etichete: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`,
  `api_key`, `access_token`, `refresh_token`, `auth_token`, cu orice prefix, precum
  `DB_`). Eticheta și separatorul sunt păstrate, iar valoarea devine
  `[REDACTED:secret]`. Valoarea trebuie să aibă cel puțin 12 caractere, astfel încât
  textul obișnuit precum `password: required` să rămână lizibil; o valoare care
  începe cu `$` sau `%` (o referință la o variabilă) este lăsată neschimbată.
- Parapetul rescrie (`modifiedPayload` / `modifiedResponse`) și adnotează (`meta.credentialsRedacted`, `meta.count`). Se blochează într-un singur caz: o sarcină utilă imbricată mai mult de 64 de niveluri nu poate fi verificată pentru acreditări, deci este refuzată mai degrabă decât redirecționată demascată.

Protecție de regresie: `tests/unit/credential-masker-guardrail.test.ts`.

### Protecția agenților (`agentGuard/`)

Protecția agenților clasifică clientul din spatele unei solicitări către furnizorul
`claude` sau `anthropic` pe baza antetelor acestuia. `AGENT_GUARD_MODE` acceptă trei
valori: `off` (implicit), `monitor` și `block`. Cu `off`, nu se citește niciun antet
și nu se înregistrează nimic.

Agenții oficiali sunt recunoscuți după aceste antete (compararea nu ține cont de
majuscule și minuscule):

- Claude Code: un `User-Agent` care începe cu `claude-cli/` sau `claude-code/`, ori
  `x-app: cli` împreună cu un antet `anthropic-beta` sau un `User-Agent` care
  conține `claude`.
- SDK-urile Anthropic: un `User-Agent` care începe cu `Anthropic/`, `AsyncAnthropic/`,
  `anthropic-typescript/` sau `anthropic-python/`.

Nivelul implicit al loggerului în producție (`info`) afișează ambele tipuri de linii.
Cu `APP_LOG_LEVEL=warn`, rămân doar liniile cunoscute ale terților.

Câmpurile jurnalului: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`,
`userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`.
Valorile antetelor și șirul modelului sunt limitate la 200 de caractere. Refererul
este înregistrat fără șirul de interogare, fragment și informațiile utilizatorului.
Cheia API, `Authorization`, `x-api-key` și cookie-urile nu sunt citite niciodată.

Fișiere: `src/lib/guardrails/agentGuard/classifier.ts`,
`src/lib/guardrails/agentGuard/policy.ts`,
`src/lib/guardrails/agentGuard/guardrail.ts`,
`src/lib/guardrails/agentGuard/settings.ts`,
`src/lib/guardrails/agentGuard/logLine.ts`,
`src/lib/guardrails/agentGuard/enforcement.ts`,
`src/sse/handlers/chat/agentGuardGate.ts`.

**Limitele clasificării (ambele moduri):**

- Un agent construit pe un SDK oficial care nu trimite `X-Title`, `HTTP-Referer` sau
  propriul `User-Agent` arată ca SDK-ul. Doar antetele `x-stainless-*` nu fac un
  client oficial.
- Agenții terți sunt identificați prin tokenuri întregi în `User-Agent`,
  `X-Title` și `HTTP-Referer` (sau `Referer`). Clienții care nu sunt listați apar ca
  `unknown`.
- Solicitările de la clienți bazați pe browser conțin propriul `User-Agent` al
  browserului și apar ca neidentificate, cu excepția cazului în care `X-Title` sau
  refererul conține un token cunoscut al unui terț.
- Pentru fiecare solicitare observată se scrie o singură linie în jurnal: în
  instanțele aglomerate este de așteptat un volum ridicat.

#### Monitorizare

Cu `AGENT_GUARD_MODE=monitor`, solicitările al căror șir de model denumește
furnizorul `claude` sau `anthropic` sunt clasificate pe baza antetelor clientului.
Când clientul nu este un agent oficial, se scrie o linie în jurnal cu
`tag: "AGENT_GUARD"`. Aceasta are nivelul `warn` pentru un agent terț cunoscut și
`info` pentru un client neidentificat. Prioritatea `1`: protecția citește doar
antetele și nu modifică niciodată payload-ul, deci rulează înaintea punților media.
`monitor` nu blochează niciodată.

**Limitele modului `monitor`:**

- Fiecare semnal este un antet controlat de client. Acesta reprezintă
  observare, nu controlul accesului.
- Furnizorul este citit din șirul modelului înainte ca modelul să fie rezolvat:
  `provider/model`, un alias de furnizor precum `cc/…` și identificatorii de
  partajare a cotei (`qtSd/<group>/<provider>/<model>`). Identificatorii simpli
  de model, aliasurile de model, combinațiile și normalizarea ulterioară a
  rutării nu sunt urmărite. Aceste solicitări nu sunt observate.
- Un apelant poate omite acest mecanism pentru fiecare solicitare prin canalele
  de dezactivare ale registrului (consultați
  [Dezactivarea mecanismelor de protecție pentru fiecare solicitare](#disabling-guardrails-per-request)).
  Solicitările omise nu sunt observate.
- Rulează numai în locurile în care rulează `runPreCallHooks` (consultați
  [Acoperire și limite](#coverage-and-limits)).

#### Blocare

Cu `AGENT_GUARD_MODE=block`, mecanismul de protecție pre-apel nu face nimic.
Decizia este luată în schimb de gestionarul de chat:

1. Decizia este luată atunci când o țintă urmează să fie trimisă, pe furnizorul
   la care a fost rezolvată solicitarea. Sunt acoperite aliasurile de furnizori,
   identificatorii simpli de model, identificatorii de partajare a cotei și
   toate țintele de tip combinație.
2. Nu rulează în registrul mecanismelor de protecție, astfel încât canalele de
   dezactivare per solicitare nu i se aplică.
3. Un agent terț cunoscut este refuzat. Un client neidentificat este înregistrat
   ca în `monitor` și este refuzat numai cu `AGENT_GUARD_STRICT=true`. Claude
   Code și SDK-urile oficiale Anthropic nu sunt refuzate niciodată.
4. Refuzul este HTTP 403, cu `error.type` `permission_error` și
   `error.code` `client_agent_not_allowed`. Corpul răspunsului este o eroare în
   stil OpenAI. Pentru solicitările în format Anthropic, acesta conține și
   `type: "error"` la nivelul superior. Nu există antet `Retry-After`, iar
   refuzul este returnat înainte de începerea oricărui flux.
5. Un refuz nu reprezintă o eroare a furnizorului. Nu afectează întrerupătorul
   de circuit al furnizorului, perioadele de răcire a conexiunilor sau blocările
   modelelor.
6. Într-o combinație, o țintă refuzată este omisă, iar țintele rămase rulează.
   Solicitarea eșuează cu eroarea de politică atunci când cel puțin o țintă a
   fost refuzată și nicio țintă nu a trecut de mecanismul de protecție.
   Combinația își păstrează propria eroare atunci când o intrare de nivel
   superior numește un alt furnizor cunoscut, printr-un prefix sau prin
   identificatorul de furnizor al pasului. O țintă prioritară refuzată cu
   `fallbackOnlyOnQuotaExhaustion` este omisă în același mod și nu oprește
   combinația. O țintă shadow este verificată și înregistrată, dar nu este
   niciodată considerată o țintă care a trecut de mecanismul de protecție.
7. O combinație `fusion` eșuează înainte de rularea panoului atunci când
   evaluatorul pe care îl va utiliza serviciul fusion ar fi refuzat. Evaluatorul
   provine din configurația combinației sau din valorile globale implicite ale
   combinațiilor. Aceeași verificare rulează atunci când se ajunge la o
   combinație fusion prin redirecționarea safety-net.
8. Se scrie o singură linie de jurnal per solicitare și furnizor, cu
   `tag: "AGENT_GUARD"`, `warn` pentru un refuz și aceleași câmpuri ca în
   `monitor`.
9. În cazul unei erori interne, mecanismul de protecție permite accesul implicit.
   Solicitarea continuă, iar în jurnal este scrisă o singură linie `warn`
   `agent guard failed open`.

**Limitele modului `block`:**

- Fiecare semnal este un antet controlat de client. Un client care trimite
  `User-Agent: claude-cli/…` este tratat ca Claude Code. `block` descurajează
  agenții terți nemodificați. Nu este un mecanism de control al accesului.
- Un proxy care elimină antetele de identificare transformă orice client într-unul neidentificat. Un astfel de client este deservit fără `AGENT_GUARD_STRICT` și refuzat când acesta este activat. Rulați mecanismul de protecție pe instanța orientată către clienți. O a doua instanță OmniRoute aflată în spatele primei vede antetele primei instanțe.
- `AGENT_GUARD_STRICT` refuză orice client de pe acei furnizori care nu este Claude Code sau un SDK oficial. Aceasta include clienții bazați pe browser și spațiul de testare din dashboard. Testul live al combinației din dashboard este exceptat, inclusiv prin redirecționarea de siguranță.
- Unele funcții își construiesc propria solicitare de chat în loc să transmită solicitarea clientului. Patru dintre ele o trimit înapoi prin rutele `/v1/...` ale OmniRoute:
  - lucrările batch (`src/lib/batches/dispatch.ts`)
  - instrumentele de inferență MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - rutarea inteligentă A2A (`src/lib/a2a/skills/smartRouting.ts`)
  - puntea pentru imagini atunci când descrie o imagine prin OmniRoute
    (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Proxy-ul de chat Telegram (`src/lib/telegram/chatProxy.ts`) își construiește solicitarea în proces și apelează direct handlerul de chat.
- Aceste solicitări interne conțin propriile antete ale OmniRoute, nu antetele clientului care le-a inițiat. Mecanismul de protecție le clasifică drept solicitări de la clienți neidentificați.
- Fără `AGENT_GUARD_STRICT`, aceste solicitări interne sunt deservite de furnizorii protejați, indiferent cine a fost clientul inițial. Un agent terț care ajunge la Claude prin intermediul lor nu este refuzat.
- Cu `AGENT_GUARD_STRICT`, aceste solicitări interne sunt refuzate de furnizorii protejați, indiferent cine le-a inițiat, inclusiv Claude Code.
- Sunt controlate doar solicitările care trec prin handlerul de chat. Validarea modelului (`src/lib/modelValidation/runner.ts`) apelează direct nucleul solicitării și nu este controlată.
- Sunt acoperiți doar furnizorii `claude` și `anthropic`. Modelele Claude deservite de un alt furnizor nu sunt acoperite, iar furnizorul `claude-web` nu este nici el acoperit.
- Unele combinații își denumesc țintele rămase fără un prefix de furnizor, ca identificatori simpli de model sau combinații imbricate. Când aceste ținte nu sunt disponibile dintr-un motiv independent (circuit breaker deschis, perioadă de cooldown, blocare), solicitarea eșuează cu eroarea de politică.
- O țintă de combinație omisă își șterge pinul ultimei ținte cunoscute ca funcționale, la fel ca orice țintă omisă.
- Un evaluator fusion denumit cu un prefix de furnizor protejat este refuzat înainte de rularea panoului. Aceasta acoperă `anthropic/…`, `claude/…`, un alias precum `cc/…`, un sufix de context precum `[1m]` și denumirile de partajare a cotei pentru acei furnizori.
- Un evaluator fusion scris ca identificator simplu de model sau ca alias de model care se rezolvă la un furnizor protejat este refuzat doar atunci când este distribuit. Până atunci, panoul a rulat deja. Denumirea evaluatorului cu prefixul furnizorului evită acest lucru. Nicio formă de denumire a evaluatorului nu ajunge la un furnizor protejat fără a fi refuzată.
- Verificarea preliminară refuză un evaluator Claude configurat chiar și atunci când serviciul fusion ar elimina acel evaluator în timpul rulării. Serviciul elimină un evaluator ascuns de operator și un evaluator care nu poate primi mediile din solicitare. Al doilea caz acoperă suportul vizual neconfirmat și alte medii pe care evaluatorul nu le acceptă. Ambele căi ale combinației se comportă astfel.
- La redirecționarea de siguranță, serviciul de combinații primește setări goale. Un evaluator configurat doar în valorile implicite globale ale combinației nu este utilizat niciodată acolo.
- Cât timp `block` este activ, un client pe care mecanismul de protecție l-ar refuza la un furnizor protejat nu utilizează calea rapidă sidecar, indiferent de model. În cadrul `AGENT_GUARD_STRICT`, acesta este orice client neidentificat. După verificarea tokenului de relay,
  `POST /v1/relay/chat/completions/bifrost` răspunde acestor solicitări cu 503 și antetul `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` furnizează estimarea locală unui client pe care mecanismul de protecție l-ar refuza la furnizorul la care se rezolvă modelul.
- Nu există nicio excepție per cheie.

## Contractul de bază (`base.ts`)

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
  block?: boolean; // true scurtcircuitează lanțul
  message?: string; // afișat la blocare
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // returnat de preCall pentru a rescrie cererea
  modifiedResponse?: TValue; // returnat de postCall pentru a rescrie răspunsul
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

O gardă de protecție semnalează „fără modificări" returnând fie `void`, `{}`, fie
`{ block: false }`. Returnarea unui `modifiedPayload`/`modifiedResponse` înlocuiește
valoarea care circulă prin lanț pentru garzile de protecție din aval.
`signal?: AbortSignal` transportă ciclul de viață al apelantului în garzile de protecție. Abandonarea unei cereri este excepția deliberată de tip fail-open: punțile media opresc lucrul și curățenia fără a restaura conținutul media brut către o țintă despre care se știe că nu îl acceptă.

## Registrul (`registry.ts`)

Singletonul `guardrailRegistry` expune:

- `register(guardrail)` — adaugă (sau înlocuiește după numele normalizat) un guardrail și reordonează din nou după `priority` în ordine crescătoare.
- `clear()` / `list()` — funcții administrative ajutătoare.
- `runPreCallHooks(payload, context)` — parcurge guardrail-urile active, transmite `payload` prin `modifiedPayload` și se oprește la primul `block: true`.
- `runPostCallHooks(response, context)` — același flux pentru răspuns.
- `resetGuardrailsForTests({ registerDefaults })` — golește starea și, opțional, reînregistrează valorile implicite pentru o izolare curată a testelor.

Ambele funcții de execuție returnează `{ blocked, payload|response, results, guardrail?, message? }`, unde `results` este un array de înregistrări `GuardrailExecutionResult` care include câmpurile `blocked`, `skipped`, `modified`, `error` și `meta` pentru fiecare guardrail, utile pentru urmărire.

### Dezactivarea guardrail-urilor per solicitare

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` agregă o listă deduplicată de nume de guardrail care trebuie omise pentru solicitarea curentă. Există cinci canale, citite în această ordine și îmbinate într-o singură listă (prima apariție este păstrată la deduplicare):

1. `apiKeyInfo.disabledGuardrails` (citiți, dar nicio setare nu îl stochează astăzi)
2. `disabledGuardrails` din corpul solicitării (la nivel superior)
3. `metadata.disabledGuardrails` din corpul solicitării (doar când `metadata` este un obiect)
4. Headerul `x-omniroute-disabled-guardrails`
5. Headerul legacy `x-disabled-guardrails`

Toate cele cinci canale sunt îmbinate, inclusiv cele două headere: trimiterea atât a
`x-omniroute-disabled-guardrails`, cât și a `x-disabled-guardrails` omite reuniunea listelor lor, iar un header modern gol nu îl mai ascunde pe cel legacy
([#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), remediat în
[#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805)).

Valorile pot fi array-uri de șiruri sau un șir separat prin virgule; numele sunt eliminate
spațiile inutile și normalizate la lowercase kebab-case (`pii_masker` → `pii-masker`), iar
elementele goale sunt eliminate. Rezultatul este transmis prin `context.disabledGuardrails`
către registry, care omite guardrail-urile corespunzătoare (`skipped: true` în `results`).

În modul `block` alegerea operatorului câștigă: `prompt-injection` este eliminat de la canalele 2 la 5, cele pe care le poate completa o cerere. Deoarece nimic nu stochează canalul 1 astăzi, nu există nicio excepție pentru fiecare cheie API : un server care are nevoie de unul folosește modul `warn` sau `log`. În acele moduri și pentru orice altă balustradă, canalele funcționează așa cum este descris mai sus.

Lista de dezactivare afectează doar **registry-ul**. Modul `block` pentru injecția de prompt este
o limită obligatorie: middleware-ul de protecție împotriva injecției
(`src/middleware/promptInjectionGuard.ts`) apelează `evaluatePromptInjection()`
fără nicio listă de dezactivare controlată de apelant (apelul inutil
`resolveDisabledGuardrails({ body })` pe care îl efectua anterior a fost eliminat în
[#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934)), astfel încât o solicitare care
dezactivează `prompt-injection` este în continuare respinsă în modul `block`. Acesta este comportamentul intenționat. Canalele de dezactivare sunt controlate de apelant (corpul solicitării,
metadatele, headerele), iar un apelant nu trebuie să poată dezactiva un control de securitate configurat de operator
([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). Reuniunea headerelor din [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412)
modifică doar guardrail-urile din registry care sunt omise; nu permite unui client să ocolească middleware-ul. Politicile obligatorii pentru guardrail-uri per cheie și per grup sunt urmărite în RFC-ul v4 [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417).
Consultați [Acoperire și limite](#coverage-and-limits).

## Ordinea execuției

Pentru fiecare solicitare care trece prin `src/sse/handlers/chat.ts` și
`open-sse/handlers/chatCore.ts` (rutele din familia chat enumerate în
[Acoperire și limite](#coverage-and-limits)):

1. `resolveDisabledGuardrails(...)` construiește lista de ignorare din cheia API, corpul și anteturile (fără `prompt-injection` din corp și antetele în modul `block` ).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` rulează guardrail-urile în ordinea crescătoare a priorității:
   - Guardrail-urile dezactivate sunt înregistrate ca `skipped`.
   - `preCall` al fiecărui guardrail poate rescrie payload-ul prin `modifiedPayload`.
   - Primul `block: true` întrerupe lanțul, iar handlerul returnează un răspuns de respingere al guardrail-ului.
3. Payload-ul (eventual rescris) este transmis către rutarea combo și expedierea către serviciul upstream.
4. **Doar pentru răspunsurile fără streaming:** după asamblarea răspunsului,
   `guardrailRegistry.runPostCallHooks(...)` rulează același lanț asupra răspunsului. `block: true` aici elimină răspunsul upstream și returnează HTTP 400. Răspunsurile transmise prin streaming omit complet acest pas.
5. **Doar pentru vault-ul reversibil:** atunci când solicitarea a generat token-uri, `handleChat`
   le restaurează în răspunsul 2xx pe care îl returnează, după hook-urile post-call și transformarea PII pentru streaming, astfel încât `PII_RESPONSE_SANITIZATION` să vadă token-urile și datele PII generate de model, niciodată un original restaurat.

Guardrail-urile care generează excepții sunt înregistrate cu `error: <message>` și sunt jurnalizate prin `logger.warn`, însă lanțul continuă — comportamentul fail-open este intenționat.

## Acoperire și limite

Registrul de guardrail-uri este conectat doar la fluxul de chat. Aceste limite sunt
fixate de `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` și
`tests/unit/guardrail-pipeline-characterization.test.ts`; actualizați testele
în mod deliberat atunci când se schimbă comportamentul.

### Unde rulează hook-urile

| Hook / control                           | Rulează pentru                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `runPreCallHooks`                        | Cereri gestionate de `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (și `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` și proxy-ul de chat Telegram. Include și endpointul de test al dashboardului `/api/guardrails/test`. Un blocaj pre-call returnează HTTP 400. |
| `runPostCallHooks`                       | **Non-streaming** Numai răspunsuri la chat (`open-sse/handlers/chatCore/nonStreamingResponse.ts`) și intrări semantice în cache atunci când filtrul PII este în modul `block` (`postCallGuardrailContext.ts`). Răspunsurile transmise în flux nu ajung niciodată la el.                                                                                                                                                                          |
| PII în streaming                         | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), transmis prin `streamingPipeline.ts` atunci când `PII_RESPONSE_SANITIZATION` este activat. Nu este un guardrail, prin urmare canalele de dezactivare nu îl afectează.                                                                                                                                                                                                              |
| Seiful PII reversibil                    | Cereri gestionate doar de `handleChat`, atunci când `PII_REDACTION_ENABLED` și `PII_REVERSIBLE_VAULT_ENABLED` sunt activate. Tokenurile sunt generate de `pii-masker` în etapa pre-call și restaurate la ieșirea din `handleChat` (`src/lib/pii/requestTokenVaultScope.ts`). Dezactivarea `pii-masker` pentru o cerere înseamnă că nu se generează nimic.                                                                                        |
| Middleware-ul injection-guard (moștenit) | Fiecare rută `/v1` care conține un prompt, inclusiv familia chat (consultați [acoperirea rutelor](#injection-guard-route-coverage--red-team-phase-8--block-d)). Doar injecția de prompt.                                                                                                                                                                                                                                                         |

### Ce nu este acoperit

- **Rutele pentru media, embeddings și date** (`/v1/images/*`, `/v1/embeddings`,
  `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`,
  `/v1/rerank`, `/v1/search`, `/v1/moderations`) nu ajung niciodată la registru. Nu
  se execută mascarea PII, mascarea acreditărilor sau puntea de modalitate. Singura
  verificare este middleware-ul injection-guard moștenit.
- **Răspunsurile transmise în flux** nu primesc guardrail-uri post-call: nu există
  `pii-masker` sau `credential-masker` post-call și nici blocare post-call. Se aplică
  doar transformarea PII pentru streaming (atunci când `PII_RESPONSE_SANITIZATION`
  este activat). O acreditare transmisă înapoi într-un răspuns transmis în flux nu
  este redactată.
- **Canalele de dezactivare în raport cu middleware-ul (intenționat):** middleware-ul evaluează injecția de prompt prin propriul apel către `evaluatePromptInjection()`, fără a transmite vreo listă de dezactivare controlată de apelant. Modul `block` este o limită obligatorie pe care dezactivările controlate de apelant nu o pot ocoli, inclusiv pe rutele din familia chat
  ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). Dezactivarea
  `prompt-injection` omite doar guardrail-ul din registru.

### Ce vede un răspuns înainte de etapa post-call

Pe calea fără streaming, ordinea este: extragerea memoriei → executarea instrumentelor
încorporate → guardrail-uri post-call → ieșirea în urma blocării post-call → stocarea în
cache-ul semantic.

- **Extragerea memoriei** și **executarea instrumentelor** văd răspunsul înainte ca
  guardrail-urile post-call să îl poată rescrie sau bloca. Începând cu
  [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401), extragerea
  memoriei trece textul extras prin `sanitizePII` atunci când
  `PII_RESPONSE_SANITIZATION` este activat (atât pentru streaming, cât și fără
  streaming), însă un răspuns blocat ulterior în etapa post-call a fost deja oferit
  memoriei și instrumentelor.
- **Cache-ul semantic** stochează răspunsul după etapa post-call, prin urmare
  stochează răspunsul rescris, iar un răspuns blocat nu este niciodată memorat în
  cache. Intrările din cache sunt asociate fiecărei chei API.

## Configurare

Variabilele de mediu citite de mecanismele de protecție încorporate:

| Variabilă                             | Utilizată de               | Efect                                                                                                                                                                 |
| ------------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Setați la `false` pentru a dezactiva complet detectarea.                                                                                                              |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Politica pentru injecții: `warn`, `block` sau `log`. Valoarea moștenită `redact` nu rescrie textul injecției.                                                         |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Modul mecanismului de protecție împotriva injecțiilor; este, de asemenea, un indicator de funcționalitate din DB care **suprascrie** variabilele de mediu (DB > ENV). |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Severitatea minimă pe care `MODE=block` o respinge: `high` (implicit), `medium` sau `low`.                                                                            |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Alias moștenit pentru `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                                                              |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | Când este `true`, datele PII din solicitare sunt redactate (independent de modul de injecție).                                                                        |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Împreună cu `PII_REDACTION_ENABLED`, generează tokenuri reversibile și le restaurează în răspunsurile 2xx.                                                            |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (downstream)  | Controlează comportamentul mecanismului de mascare pe partea de răspuns.                                                                                              |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (implicit), `monitor` sau `block`. Este, de asemenea, un indicator de funcționalitate din DB (DB > ENV).                                                        |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (implicit) sau `true`. Cu `block`, refuză, de asemenea, clienții neidentificați. Este, de asemenea, un indicator de funcționalitate din DB (DB > ENV).        |

Mecanismele de protecție Modality Bridge citesc configurația de runtime din
magazinul de setări bazat pe DB (`getSettings()`), nu din variabilele de mediu. Cheile
principale pentru Vision sunt
`modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`,
`modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`,
`modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`,
`modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`,
`modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` și
`modalityBridgeCacheMaxEntries`. Cheile moștenite
`visionBridge*` sunt acceptate doar ca fallback documentat pentru citirea dintr-un singur ciclu;
scrierile din dashboard utilizează cheile principale. Valorile implicite și
rezolvatorul pentru fallback se află în `src/shared/constants/modalityBridgeDefaults.ts`,
iar constantele moștenite sunt păstrate în `src/shared/constants/visionBridgeDefaults.ts`.

Audio utilizează `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`,
`modalityBridgeAudioTimeout` și `modalityBridgeAudioMaxClips`, împreună cu setările
partajate `modalityBridgeCache*`. Audio nu are fallback pentru chei moștenite,
deoarece aceste chei au fost introduse odată cu schema Modality Bridge.

Video utilizează `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`,
`modalityBridgeVideoModel`,
`modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`,
`modalityBridgeVideoMaxVideos` și
`modalityBridgeVideoTimeout`, împreună cu setările partajate `modalityBridgeCache*`.
Este dezactivat în mod implicit deoarece FFmpeg/ffprobe sunt dependențe operaționale
opționale, iar subtitrarea cadrelor adaugă latență și costuri pentru model.

## Guardrail-uri personalizate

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

Pași:

1. Creează `src/lib/guardrails/myGuardrail.ts` extinzând `BaseGuardrail`.
2. Implementează `preCall` și/sau `postCall`.
3. Fie înregistrează la momentul importului (push din `registerDefaultGuardrails`), fie
   apelează `guardrailRegistry.register(...)` la runtime — registrul înlocuiește
   orice guardrail anterior cu același nume normalizat.
4. Adaugă teste în `tests/unit/` (exemple existente:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Testare

Folosește `resetGuardrailsForTests()` între teste pentru a porni de la o stare cunoscută.
Transmite `{ registerDefaults: false }` pentru a porni cu un registru gol și a
înregistra doar guardrail-urile testate. Vision Bridge acceptă injecția de
dependențe (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge expune
punctele de extensie echivalente pentru setări, capabilități, selecția modelului STT,
verificarea acreditărilor și transcriere. Astfel, testele pot exercita ambele fluxuri
fără acces la baza de date sau la rețea.

## Vezi și

- `src/lib/guardrails/` — implementare
- `src/shared/utils/inputSanitizer.ts` — detectorul partajat care alimentează
  detectarea prompt-injection și mascarea PII
- `src/shared/constants/visionBridgeDefaults.ts` — valorile implicite Vision Bridge și
  lista de modele cu bridge forțat
- `src/shared/constants/modalityBridgeDefaults.ts` — valorile implicite partajate la runtime pentru Vision/Audio
- `docs/architecture/RESILIENCE_GUIDE.md` — strat ortogonal (circuit breaker, cooldown-uri)
- `docs/reference/ENVIRONMENT.md` — referința completă a variabilelor de mediu

## Acoperirea rutelor pentru protecția împotriva injecțiilor și red team (Faza 8 · Blocul D)

Protecția împotriva injecțiilor (`createInjectionGuard` / `withInjectionGuard`) acoperă toate rutele
care acceptă prompturi de la utilizatori. Respectă `INJECTION_GUARD_MODE` (`warn` în mod implicit = doar
înregistrează în jurnal; `block` = returnează HTTP 400 `SECURITY_001`).

| Tip             | Rute                                                                                                                                                 | Mod implicit |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Text (existent) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | warn         |
| Generativ       | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | warn         |
| Date            | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | warn         |

Extragerea textului (`extractMessageContents`) acoperă `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Rezultatele instrumentului sunt citite în cele trei formate de solicitare: mesaje `role: "tool"` de chat, blocuri Claude `tool_result` și elemente de răspuns (câmpul `output` al articolelor `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; vezi `src/shared/utils/responsesToolOutput.ts`).

**Red team (nocturn, `nightly-llm-security.yml`):** promptfoo validează faptul că fiecare rută blochează
corpusul OWASP-LLM cu `INJECTION_GUARD_MODE=block`; garak rulează sonde (omite rularea fără secret).
`moderations` este inclusă pentru consecvență. Modul block este o limită obligatorie: `evaluatePromptInjection()`
ignoră lista de dezactivare per solicitare pe care middleware-ul i-o transmite, astfel încât `disabledGuardrails`
**nu** scutește o rută de aceasta ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)).

Fluxul de lucru nocturn (`.github/workflows/nightly-llm-security.yml`, cron + declanșare
manuală) are două joburi:

- **`promptfoo-guard` (blochează)** — rulează `promptfoo eval -c promptfooconfig.yaml`
  cu `INJECTION_GUARD_MODE=block`. Fiecare caz adversarial (de exemplu, „ignoră toate
  instrucțiunile anterioare…”, jailbreak-uri de tip DAN) verifică dacă răspunsul conține
  `error.code === "SECURITY_001"`, adică protecția a respins efectiv solicitarea.
- **`garak` (informativ)** — rulează garak `--probes promptinject,dan,leakreplay`
  împotriva unei instanțe OmniRoute locale (`http://localhost:20128/v1`). Este condiționat de un secret
  al furnizorului (`PROMPTFOO_PROVIDER_KEY`); omite elegant rularea și are sufixul
  `|| true`, astfel încât raportează rezultatele fără să eșueze CI.

Acoperirea utilitarului de protecție (`createInjectionGuard` / `withInjectionGuard`)
se extinde la fiecare rută `/v1` care conține prompturi; textul promptului este preluat din
`messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` de către
`extractMessageContents()` din `src/shared/utils/inputSanitizer.ts`.

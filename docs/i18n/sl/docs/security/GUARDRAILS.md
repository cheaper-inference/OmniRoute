# Guardrails (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Vir resnice:** `src/lib/guardrails/`

Zaščitne ograje uveljavljajo varnost, politiko in transformacije vsebine na meji med OmniRoute in ponudniki navzgor. Vsaka zaščitna ograja lahko pregleda (in po želji zavrne, preoblikuje ali komentira) koristne obremenitve zahtev (`preCall`) in odzive navzgor (`postCall`).

Sistem je** neuspešno odprt** : če zaščitna ograja vrže med izvajanjem, register zabeleži napako in nadaljuje z naslednjo zaščitno ograjo, namesto da zahteva ne uspe. Blokiranje je izrecna odločitev (`block: true`), nikoli nesreča. Edina izjema je prekinjena zahteva: ko je klicateljev `signal` prekinjen, zaščitna ograja zavrne zagon, namesto da bi bila preskočena.

Kavlji delajo** ne** teči na vsaki poti ali vsakem odzivu. Preberite [Pokritost in omejitve,](#coverage-and-limits) preden se zanesete na zaščitno ograjo kot varnostni nadzor.

## Vgrajene zaščitne ograje

Register ob uvozu samodejno naloži te zaščitne ograje v prednostnem vrstnem redu (glejte `registry.ts` → `registerDefaultGuardrails()`):

| Prioriteta | Ime                 | stopnja(e)     | Datoteka                  |
| ---------- | ------------------- | -------------- | ------------------------- |
| `1`        | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`        | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`        | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`        | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`       | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`       | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`       | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Nižje prioritetne številke tečejo** prvi** .

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

Osnovni model GLM 5.3 in `glm-5.3-{low,high,max}` imata eksplicitne metapodatke `supportsVision:false` registry/spec. Različice GLM 5.3 Flash ostajajo modeli z izvorno vizijo. pot Claude Code `/v1/messages` vstopi v skupno verigo zaščitne ograje pred klicem `handleChat`** prej** prevod Claude-to-OpenAI; ugnezdene slike rezultatov orodja `Read` je treba opisati ali obdelati, preden jih prevod dvigne v vsebino OpenAI `image_url` (#17069).

Prestreže zahteve, ki nosijo sliko in so namenjene** nevizijski modeli** in bodisi preusmeri celotno zahtevo na vizualno zmožen model ali zamenja dele slike z besedilnimi opisi, ki jih ustvari nastavljiv vizualni model pred klicem navzgor. To ponudnikom samo besedila omogoča pregledno upravljanje večmodalnih tovorov.

pretok:

1. Preskočite, če ciljni model že podpira vision (razen če je prikazan na seznamu prisilnih mostov `isVisionBridgeForcedModel`).
2. Ekstrahirajte dele slike prek `extractImageParts(messages)` (`visionBridgeHelpers.ts`), ki prenese na** enoten detektor medijev** `detectMediaParts()` v `open-sse/utils/mediaParts.ts` — edini vir resnice v skupni rabi s kombiniranim filtrom združljivosti. Ekstrakcija je na seznamu dovoljenih za oblike, ki jih lahko `replaceImageParts` spoji nazaj (izvleček ↔ zamenja pogodbo): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` in Responses API `input_image`. Ujemajoče se slike, ugnezdene znotraj Claude Code `tool_result.content` in izhodi orodja Responses, so prav tako ekstrahirane in zamenjane na njihovih izvirnih poteh; oblike samo za indikatorje so material kombiniranega filtra in se ne ekstrahirajo. Preskoči, če ni najden.
3. Razreši konfiguracijo izvajalnega časa prek `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): novi ključi za nastavitve `modalityBridge*` zmagajo; stari `visionBridge*` ključi ostanejo a** enociklično rezervno delovanje** (povratno okno). Preskoči pred kakršnim koli medijskim prehodom, ko je most onemogočen.
4. Vgrajena pot `auto` odloča s pravili same poti: glejte [Slike na poti `auto`](#images-on-an-auto-route).
5. Za vse druge modele se izbirnik načina (`modalityBridgeVisionMode`, glejte spodnjo tabelo) odloči za preusmeritev proti opisu. Preusmeritev vrne `modifiedPayload` z zamenjanim samo `model` in meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Opišite pot: omejite slike na `maxImages`, sestavite poziv za upoštevanje opravil, poglejte v predpomnilnik opisa, pokličite model vizije** vzporedno** (`Promise.allSettled`) in na njihovo mesto vstavite besedilne dele `[Image N]: <description>`. Neuspešen opis prinese `null`: neobdelana slika se ohrani za cilje unknown/vision-capable (#4012), vendar** potrjen neposredni cilj samo z besedilom** ali zero-vision combo dobi eksplicitno besedilno škrbino `(unavailable — no vision-capable provider connected)` za vsako neopisano sliko, vključno z delnimi napakami in slikami, ki presegajo zgornjo mejo opisa klica (#17069). Obstoječa popolnoma neuspešna kombinacija opisuje nadomestno ostanke na mestu (#8430).
7. Vrni `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Izbirnik načina (`modalityBridgeVisionMode`)

| Način      | Privzeto | Vedenje                                                                                                                                                                                                                                                                               |
| ---------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔        | Podedovana hevristika, nedotaknjena (#6640/#7204): nekombinirani modeli se preusmerijo na najboljši model vida, razen če izvirni model že ima uporabne poverilnice (nato opišite); kombinirani cilji vedno opisujejo.                                                                 |
| `describe` |          | Vedno opišite — blok preusmeritve je v celoti preskočen; vedno odgovarja uporabnikov izbrani model.                                                                                                                                                                                   |
| `reroute`  |          | Prisilna preusmeritev: zaščita modela ohranjanja poverilnic je zaobljena. Preusmeritev -** tarča** varovalo poverilnic še vedno uporablja — ko ni uporabnega ciljnega vida, most blokira z jasno napako, namesto da bi opisoval ali pošiljal neobdelane slike cilju samo z besedilom. |

Prisilni načini kratkega stika** prej** teče samodejna hevristika.

#### Slike na poti `auto`

Slike zahteve za vgrajeno pot `auto` ali za vzdevek ene sledijo pravilom, ki jim sledijo njene besedilne zahteve (`src/sse/handlers/chat/autoRouteImages.ts`): računi, ki jih ključ API izključi, računi in modeli, ki jih ključ lahko uporablja, `hidePaidModels`, `freeAccessPolicy`, seznami vidnosti modela, `excludeTosAvoid` in stroškovna raven poti (`free`, `subscription`, `thrifty`, `cheap`, `floor`).

- **Pot ima dovoljen model, ki bere slike** (vedno za `auto/vision`): zahteva ohrani svoje slike in nanjo lahko odgovorijo samo ti modeli, vključno z nadomestnimi možnostmi. Za oddaljeno sliko URL se prenosi v formatu Claude tretjih oseb in koda MiniMax štejejo samo za vstavljene, tako da lahko odgovori nadomestni URL, ki podpira URL. lastni Anthropic API prejme URL.
- **Modeli poti berejo samo besedilo** , kot v `auto/qwen` z enim samim besedilom Qwen: model vizije, ki prepušča ista pravila, opisuje slike, pot pa odgovarja. Prvi je model v `modalityBridgeVisionModel`, ko to dovoljujejo pravila, nato modeli v `PREFERRED_IMAGE_DESCRIBERS`, nato drugi ponudniki po vrstnem redu poti in nazadnje ostali modeli navedenega ponudnika. Na poti s cenovno stopnjo gredo brezplačni modeli in modeli naročnine takoj za konfiguriranim. Do trije poskusi so porazdeljeni po modelih in računih in vsak ostane na zanj izbranem računu. Ni nujno, da se opisovalnik ujema s kategorijo ali družino poti.
- **Noben dovoljen model ne bere slik:** nič drugega jih ne vzame. Zahteva se nadaljuje nespremenjena, z meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

način `describe` opisuje slike, tudi če jih pot lahko prebere. Z načinom `reroute`, `visionBridgeRerouteTextOnly` in sliko znotraj rezultata orodja se pot odzove z dovoljenimi modeli vida namesto z lastnimi. Pot ohrani svoje ime, z njim pa tudi račune in dovoljenja, ki jih ima ključ tam. V načinu `reroute` pot brez dovoljenega modela vida zavrne zahtevo z HTTP 400.

#### Opišite izbiro modela (`visionBridgeDescribers.ts`)

Konfigurirani model (`modalityBridgeVisionModel` ali privzeti) se najprej pokliče, ko ima njegov ponudnik uporabno povezavo. Ko jih nima, most sam izbere model: OpenAI in Anthropic ponujata modele, ki so jima navedeni v `PREFERRED_IMAGE_DESCRIBERS`, najprej najcenejši, kateri koli drug ponudnik pa ponuja vse svoje modele vision. Račun OpenAI ali Anthropic z dostopom do nobenega od navedenih modelov ponuja tudi vse svoje modele vision. Video okvirji sledijo isti izbiri. Preusmeritev ne, ker tam model odgovori na celotno zahtevo.

Ko klic ne uspe, most poskusi modele, navedene za tega ponudnika, nato drugega navedenega ponudnika, če je povezan, in se tam ustavi: največ trije klici na sliko. Naveden model se šteje kot neuspešen po dveh zaporednih neuspelih klicih; zavrnjena slika ali zahteva, ki jo je naročnik preklical, ne šteje. Klici ključa API, omejenega na nekatere povezave, štejejo samo za ta ključ. Medtem ko vse, kar ponuja navedeni ponudnik, odpove, gredo slike kateremu koli drugemu povezanemu ponudniku. Ponudnik, ki ne potrebuje računa, na primer lokalni CLI, dobi sliko le, če ga je povezal operater ali če ni povezan noben ponudnik na seznamu. Povezava, katere ključ je bil zavrnjen, se ne šteje kot povezana. Neuspešni model dobi svoje mesto nazaj, ko odgovori ali pet minut kasneje.

#### Obseg ključa API (`visionBridgeKeyScope.ts`)

Ko ključ API klicatelja omejuje `allowedConnections`, kvotne skupine (`allowedQuotas`) ali modele (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), most samo izbere preusmeritev in opiše modele, ki jih ključ lahko uporablja, na povezavah, ki jih lahko uporablja ključ. Klic describe gre nato vedno skozi samozanko OmniRoute z glavo `x-omniroute-self-loop-key-id`, tako da prejemna zahteva za klepet znova uveljavi povezavo in politiko modela tega ključa. `enforceApiKeyPolicy()` spoštuje to glavo samo skupaj z nosilcem samozanke, tako da lahko le zoži dostop, ID, ki se ne razreši, pa je zavrnjen.

Če za ključ ni dovoljen noben vizualni model, a** potrjen samo besedilni cilj** lokalno zavrne slikovno zahtevo s čistim HTTP 400, namesto da posreduje bajte slike nezmožnemu navzgor (#17069). Za cilje z neznano ali izvorno vidno sposobnostjo opisna pot ohrani svoje prejšnje vedenje pri odpiranju (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Zahteve brez ključa in ključi brez teh omejitev lahko uporabljajo vsak model vida. V samozanki klic opisa katerega koli shranjenega ključa tudi poimenuje ta ključ: deluje z nastavitvami ključa in njegova uporaba se šteje za ključ.

#### Poziv za opis, ki upošteva opravilo (`modalityBridgeVisionTaskAware`)

Privzeto** res** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) doda besedilo** zadnje uporabniško sporočilo** (prirezano na 500 znakov) v poziv za osnovni opis, usmerja opis k temu, kar je uporabnik dejansko vprašal (vzorec codex-vision-proxy) in zahteva od modela vida, da prepiše vidno besedilo. Če je zastavica izklopljena — ali brez uporabniškega besedila — se osnovni poziv uporablja nespremenjen.

Opišite lastno zahtevo samozanke, združljivo z OpenAI (`callVisionModelSingle()` in `visionBridgeHelpers.ts`), vedno brezpogojno zahteva `image_url.detail: "high"` — za vsak caller/provider, ki ni prepuščen nobenemu signalu odjemalca. Vzorčenje z nizkimi podrobnostmi poslabša natančnost OCR za točno tisto nalogo prepisa besedila, ki jo zahteva ta poziv, zato sam klic describe vedno zahteva visoko podrobnost, ne glede na to, katero raven podrobnosti je uporabila izvirna vhodna zahteva. To vpliva samo na notranji opis telesa zahteve; ne spremeni, kako OmniRoute posreduje klicateljev lasten `image_url.detail` na primarni zahtevi — ta privzetek se uporablja ločeno in samo za zaznane odjemalce OpenCode v `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). Veja z žično obliko Anthropic opisne samozanke nima polja `detail` in nobena privzeta vrednost nanjo ne vpliva.

#### Opišite zgornjo mejo izhoda (`modalityBridgeVisionMaxChars`)

| Ključ                          | Privzeto | Razpon            |
| ------------------------------ | -------- | ----------------- |
| `modalityBridgeVisionMaxChars` | `0`      | `0` ali 100–50000 |

`0` (privzeto) pomeni** brez kapice** — se opis, ki ga vrne `callVisionModel()` posreduje nespremenjen, pri čemer se ohrani obstoječe vedenje. Vsaka vrednost v razponu 100–50000 skrajša opis s pripono `…`, preden se zlepi nazaj kot `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` v `src/lib/guardrails/visionBridge.ts`). Zvišajte to vrednost za naloge OCR, ki zahtevajo veliko podrobnosti, kjer spodnji model potrebuje popolno transkripcijo; znižajte na uporabo vezanega žetona na modelih klepetavega vida. Polje nadzorne plošče se nahaja na plošči Napredno zavihka Vizija (`modality-bridge-max-chars` in `ModalityBridgeVisionTab.tsx`) in zaklene katero koli vrednost med 1 in 99 do nadstropja 100, medtem ko pušča eksplicitno `0` nedotaknjeno — `0` je sama po sebi veljavna vrednost Zod (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), ne le "nenastavljena" privzeta vrednost.

#### Opišite predpomnilnik (`modalityBridge/bridgeCache.ts`)

Predpomnilnik LRU + TTL v pomnilniku za opis izhodov, v skupni rabi celotnega procesa. Ključ vida zgosti serijsko referenco slike, osnovni poziv in konfigurirani model mostu. Ne vključuje poziva za upoštevanje opravila ali modela, ki je dejansko odgovoril, kar se lahko razlikuje po nadomestnem načinu, tako da nespremenjena slika, ki jo odjemalec znova pošlje pozneje, ponovno uporabi svoj opis. Ime modela brez predpone ponudnika, ki se razreši na konkreten cilj, uporablja isti predpomnilnik v skupni rabi. Neuspeli opisi se nikoli ne shranijo v predpomnilnik. nastavitve:

| Ključ                           | Privzeto | Razpon  |
| ------------------------------- | -------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`   | —       |
| `modalityBridgeCacheTtlMinutes` | `60`     | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`    | 10–5000 |

#### Oddaljena normalizacija slike (pridobivanje describe/base64 lastno zanko)

Ko most prinese a** na daljavo** sama slika — Anthropic opisujeta samoklic in pretvorbo base64 formata claude-wire (`ensureBase64ImagesForClaudeWire`), oboje prek `fetchRemoteImageAsDataUri()` v `visionBridgeHelpers.ts` — dobljeni podatki URI so posredovani skozi `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`), preden so vdelani v zahtevo za vizijski model. Prevelike slike so zmanjšane na a** Dolg rob 2048px** (ujema se z omejitvijo za spreminjanje velikosti OpenAI/Anthropic ki že velja na strani strežnika), kar zmanjša nalaganje bytes/latency ne da bi spremenilo tisto, kar vidi model vizije. Spreminjanje velikosti uporablja `sharp`, naložen prek dinamičnega uvoza: na platformi, kjer se izvirna dvojiška datoteka ne naloži, `normalizeDataUri()`** nikoli ne vrže** — se vrne na prehod izvirnih bajtov, tako da pot describe/base64-conversion vedno deluje. Neslikovni bajti (pridobivanje, ki ni vrnilo slike, ki jo je mogoče dekodirati) se prav tako prenesejo nedotaknjeni. Ta normalizacija je namenjena slikam, ki jih most pridobi za svoj lastni samoklic — nikoli pa se ne uporabi za klicateljev neobdelani prehodni koristni tovor, skladno z načelom mutacije opt-in-only (trdo pravilo #20).

#### Selitev + sheme nastavitev

Novi ključi `modalityBridge*` so potrjeni z Zod v `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, trio `modalityBridgeCache*` in skupina `modalityBridgeAudio*`, ki jo uporablja Audio Bridge. Selitev `141_modality_bridge_settings.sql` kopira obstoječe podedovane vrednosti `visionBridge*` v ustrezne nove ključe (idempotenten, nikoli ne prepiše vrednosti `modalityBridge*` ki jo nastavi operater); podedovani ključi ostanejo sprejeti kot nadomestni za branje za en cikel izdaje.

#### Preglednost glave + statistika

Opisno preoblikovani odgovori nosijo `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (sestavil `buildModalityBridgeHeader()` v `modalityBridge/bridgeStats.ts`, žigosal `withModalityBridgeHeader()` v `src/sse/handlers/chatHelpers.ts`). Preusmerjene zahteve dobijo** št** header — koristni tovor je bil nedotaknjen in zamenjava modela je že vidna v polju `model` telesa odgovora.

`GET /api/modality-bridge/stats` (avtor upravljanja, ista raven kot `GET /api/settings`) vrne števce v pomnilniku na modalnost `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` za `vision`, `audio` in `video`. `averageLatencyMs` kot imenovalec uporablja `latencySamples`, ne vseh poskusov; operacija brez merjenja časa ne izdela vzorca nič milisekund. `bridged` ostaja nazaj združljiv vzdevek za uspešne konverzije; neuspeli poskusi ga ne povečajo. Števci se ponastavijo ob ponovnem zagonu procesa po načrtu (telemetrija, ne računovodstvo).

#### Konfiguracija nadzorne plošče

Namenska stran nadzorne plošče je `/dashboard/settings/modality-bridge`. Njegovi zavihki `Vision`, `Audio` in `Video` ki jih je mogoče nasloviti na URL, ohranjajo poizvedbene parametre, medtem ko spreminjajo vrednost `tab`. Zavihek Vision razkriva omogočanje, način, izbiro modela (vključno s samodejno privzeto), pozive glede na opravila, napredne omejitve timeout/image/description-length/cache, števce časa izvajanja in varovano zahtevo za vzorec. Zavihek Zvok je prav tako v živo: razkriva omogočanje, izbirnik modela samo za STT s funkcijo Auto, omejitve timeout/max-clip, števce zvoka in vzorčni preizkus `input_audio`. Zavihek Video je funkcionalen: poroča o stanju izvajalnega časa FFmpeg/ffprobe — eno od štirih eksplicitnih stanj UI (`unknown` medtem ko je sonda v letu ali se ne more dokončati, `restricted` na gostitelju nadzorne plošče brez povratne zanke, kjer je sonda preskočena na strani odjemalca, `unavailable` ko je enkrat testiran in potrjeno manjka, ali `available` z različicami FFmpeg/ffprobe ) — ohranja omejitve enable/model/frame/video/timeout, filtrira izbirnik modela vizualno sposobne modele in izpostavi video števce.

Prejšnja kartica Vision Bridge pod nastavitvami AI je združljivostna povezava do nove strani; nima več drugega izvoda obrazca. Ponudniki medijev tudi povezujejo poteke dela Image-to-Text in Speech-to-Text z ustreznimi zavihki Modality Bridge, ne da bi odstranili obstoječe igrišče Speech-to-Text.

**Obvod vstopa v lastno zanko:** ko opisujejo poti klica prek OmniRoute-jeve lastne `/v1` samozanke (nestandardni model ponudnika ali OpenAI ali Anthropic model brez ključa v okolju), podzahteva pošlje `x-omniroute-admission-bypass: internal` in je overjena z razrešeno samozanko poverilnico — lokalnega stražarja `sk_omniroute` v lokalnem načinu ali operaterjevo konfiguriranim ključem `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env (#1350), tako da `REQUIRE_API_KEY=true` razmestitve lahko še vedno izvajajo klic describe. Obvod je upoštevan samo za te natančne poverilnice, tako da zunanji odjemalci ne morejo uporabiti glave za preskok sprejema.

Podedovane privzete vrednosti so v živo v `src/shared/constants/visionBridgeDefaults.ts`; nove privzete nastavitve mode/task-aware/cache in razreševalec nastavitev so v živo v `src/shared/constants/modalityBridgeDefaults.ts`. Zaščitna ograja razkriva možnost konstruktorja `deps`, tako da lahko testi vbrizgajo lažne izvedbe `getSettings` in `callVisionModel`.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Prestreže zahteve za klepet z zvokom, preden dosežejo cilj, za katerega ni znano, da sprejema zvočni vnos. Zahteve za klepet nikoli ne preusmeri: zvočni deli se prepišejo prek obstoječe večdelne končne točke, združljive z OpenAI, izbrani model klepeta pa se nadaljuje z besedilnimi prepisi.

pretok:

1. Razreši `supportsAudio` prek `getResolvedModelCapabilities()`. Zmagajo eksplicitni metapodatki registra ponudnika, nato metapodatki statičnega modela, nato sinhronizirani `modalities_input`. Deklariran vhodni seznam brez `audio` je `false`; ni nobenega dokaza o zmogljivosti `null`. Tako `false` kot `null` aktivirata konzervativni most, medtem ko ga `true` obide.
2. Razrešite nastavitve `modalityBridgeAudio*` in izvlecite spojljive zvočne dele najvišje ravni iz vsakega sporočila prek skupnega detektorja `detectMediaParts()`. Podprte oblike žic so OpenAI `input_audio`, `audio_url` in `source.media_type: "audio/*"`. Ugnezdeni zvok je zaznan za usmerjanje, vendar ga povezovalna pot ne odstrani. Delo je omejeno z `modalityBridgeAudioMaxClips`; kasnejši deli ostanejo nedotaknjeni.
3. Za vgrajeno pot `auto` ali njen vzdevek pravila poti odločajo o tem, kdo prepisuje: glejte [Avdio in video na poti `auto`](#audio-and-video-on-an-auto-route). Za kateri koli drug model upoštevajte konfiguriran `provider/model` ali pustite, da `selectAudioBridgeModel()` hodi `AUDIO_TRANSCRIPTION_PROVIDERS` v stabilnem kataloškem vrstnem redu in izberite prvi model z uporabnimi aktivnimi poverilnicami ponudnika.
4. `callAudioTranscription()` pretvori zvok base64/data-URI v večdelni `file` ali prenese oddaljeni `audio_url` prek javnega samo izhodnega varovala s pripenjanjem DNS in vezavo 25 MB. Nato POSTs datoteko in izbrani model v lokalno samozanko `/v1/audio/transcriptions`, overjeno z `resolveSelfLoopBearer()`. Obstoječa pot prepisa izvaja običajno iskanje poverilnic, ravnanje cooldown/rate-limit in odpošiljanje ponudnika.
5. Uspešni klici zamenjajo svoje dele z `[Audio N]: <transcript>`. Klici se izvajajo z `Promise.allSettled`: posamezna napaka ohrani tisti izvirni zvočni del (pogodba #4012 ). Če vsak klic ne uspe in je tarča dokazana `supportsAudio === false`, deli postanejo `[Audio N]: (unavailable — no STT provider connected)` (pogodba #8430 ). Pri neznani tarči (`null`) rezultat popolne napake ostane nedotaknjen. Preizkušen samo besedilni cilj brez uporabne poverilnice STT prejme isto eksplicitno škrbino brez izdaje omrežnega klica.

#### Avdio in video na poti `auto`

Transkripcija zvoka, opis sličic videoposnetka in transkripcija njegovega zvočnega zapisa sledijo istim pravilom kot [slike na poti `auto`](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Avdio in zvočni posnetek:** transkripcijski modeli prevzamejo mesto klepetalnih modelov poti. Pri modelu v `modalityBridgeAudioModel` se uporablja le ta, kadar pravila to dovoljujejo; imenovan brez ponudnika, se uporablja pri vsakem ponudniku, ki ga ima. Tam imenovana kombinacija ni uporabljena. Sicer se preizkusi en model vsakega ponudnika, po vrstnem redu kataloga; na poti s stopnjo stroškov so prvi modeli, ki ne dodajajo stroškov. Model, ki si deli svoje ime s shranjeno kombinacijo, je preskočen, prav tako je preskočen račun z izklopljenim prepisom. Model, skrit samo pred klepetom, še vedno prepisuje. Do trije poskusi delijo `modalityBridgeAudioTimeout` in vsak ostane na zanj izbranem računu.
- **Okvirji:** modeli, ki opisujejo slike poti, jih opisujejo, video model pa prevzame mesto `modalityBridgeVisionModel`.
- **Ni dovoljen model:** nič drugega ne prevzame zvoka ali videa, kot če za to ni povezan noben ponudnik.

Uspešni prepisi uporabljajo predpomnilnik LRU/TTL Modality Bridge za celoten proces. Ključ združuje zvočno referenco, oznako stabilnega delovanja `audio-transcription` in izbrani model STT ; napake se nikoli ne shranijo v predpomnilnik. Zvočni poskusi posodobijo skupne števce `bridged`, `cacheHits`, `failures` in `lastUsedAt`. Transformirani odgovori nosijo `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>` z modelom, ki je prepisal (`mixed` ko jih je naredilo več kot eden); nedotaknjene zahteve ne prejmejo segmenta Audio Bridge.

Nastavitve izvajalnega okolja so podprte z DB in potrjene z Zodom:

| Ključ                         | Privzeto | Razpon          |
| ----------------------------- | -------- | --------------- |
| `modalityBridgeAudioEnabled`  | `true`   | —               |
| `modalityBridgeAudioModel`    | `""`     | Auto ali STT ID |
| `modalityBridgeAudioTimeout`  | `60000`  | 1000–300000     |
| `modalityBridgeAudioMaxClips` | `3`      | 1–10            |

Predpomnilnik v skupni rabi še naprej nadzorujejo `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` in `modalityBridgeCacheMaxEntries`.

### Video Bridge (`videoBridge.ts`, `videoBridgePipeline.ts`)

Prestreže video dele najvišje ravni v zaključkih klepeta `messages` in Responses API `input` preden se pokliče cilj brez znane izvorne podpore za video. Podprte oblike so `input_video`, `video_url`, `video_source`, HTTPS URLs in `data:video/*;base64,...` podatki URIs. Navadna imena datotek v besedilu se ne obravnavajo kot video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) ima v lasti prečkanje zahtev, preverjanje capability/policy, združevanje na zahtevo in obremenitev odgovora. Pridobivanje — za delo na videoposnetek, predpomnilnik celotnega rezultata, ki opisuje zaporedje okvirjev (ki združuje vsak zvočni zapis, ki ga je prijavil klicatelj), in metrics/abort/cleanup na poskus — je skrit za `processVideoPart` v `videoBridgePipeline.ts`, ki se kliče enkrat na video del znotraj zanke `preCall`. Ta modul definira tudi eksplicitne meje vrat `VideoMediaBrokerPort` (pridobivanje bajtov in ekstrahiranje vzorčenih okvirjev), `VideoAudioTranscriptionPort` (združevanje zvočnega prepisa, ki ga je prijavil klicatelj, z vzorčenimi napisi) in `VideoDrilldownPort` (podedovana oblika surovega shranjevanja). Proizvodni STT in zadrževanje okvirja sta sestavljena okoli opisanih vrat skozi `createVideoSttAdapter` in `createVideoDrilldownAdapter`; slednji uporablja skupni življenjski cikel opačnega ročaja.

Javna pot zahteve `/v1` nikoli ne uvozi ali prikliče podprocesa. Oddaljeni videoposnetki se prenašajo pod omejitvijo 50 MiB ; videoposnetki inline base64 imajo konzervativno omejitev 36 MiB, dekodirano na videoposnetek, tako da lahko ovojnica model/messages/framing ostane znotraj omejitve sprejema javne zahteve JSON 50 MiB. Dolžina v vrstici in ocene dekodirane velikosti se preverijo pred dodelitvijo. HTTPS je potreben na začetnem oddaljenem URL in vsaki preusmeritvi z uporabo obstoječega javnega izhodnega varovala s pripenjanjem DNS. Bajti nato prečkajo natančno notranjo mejo posrednika `POST /api/modality-bridge/video/extract`. Ta pot je tako `LOCAL_ONLY` kot `SPAWN_CAPABLE`, sprejme le zahtevo za preverjanje pristnosti, zaupanja vredne povratne zanke za vsak proces in nikoli ne sprejme URL, poti do datotečnega sistema, izvršljive datoteke ali seznama argumentov. Cevovod velikosti telesa API in inkrementalni bralnik telesa upravljavca neodvisno uveljavljata omejitev vnosa posrednika 50 MiB. Njegova omejena čakalna vrsta izvaja eno ekstrakcijo naenkrat, omogoča štiri čakajoča opravila in omejuje čakajoči vnos na 100 MiB.

Znotraj posrednika `ffprobe` bere zasebno lokalno datoteko; seznam dovoljenih s fiksno obliko izključuje oblike seznama predvajanja in manifestov. Za dovoljene vsebnike družine MOV ostanejo zunanji sklici na podatke MOV privzeto onemogočeni, fiksni ukaz pa se jim ne pridruži. Tako `ffprobe` kot `ffmpeg` uporabljata seznam dovoljenih protokolov `file` -only, eno nit, fiksna polja argumentov, brez lupine in izvedljive datoteke, razrešene iz `PATH`. Tokovi naslovnic s priloženimi slikami niso kandidati za predvajanje. Vsi tokovi, ki jih je mogoče predvajati, morajo izpolnjevati omejitve, pri čemer ima prednost eksplicitni privzeti tok pred determinističnim nadomestnim indeksom z najnižjim indeksom. Videoposnetki so omejeni na 600 sekund, 8.192 slikovnih pik na dimenzijo in 33.554.432 izvornih slikovnih pik. FFmpeg vzorči 1–16 srednjih okvirjev JPEG, pomanjša dolgi rob na največ 1024 slikovnih pik brez povečanja manjših vnosov in nikoli ne prejme URL. Vzorčenje je privzeto `uniform`. Izbirni pravilniki `scene_aware` in eksperimentalni `segment_aware` izvedejo en dodaten fiksni prehod FFmpeg čez že preverjen lokalni tok, izberejo omejene časovne žige scene `showinfo` in se deterministično vrnejo na iste enotne srednje točke ob okvari detektorja, časovni omejitvi, nepravilno oblikovanem izhodu ali praznem naboru kandidatov. Način z upoštevanjem segmentov dodeli vzorce sredinske točke sorazmerno potrjenim intervalom prizora; dokazi, ki se zavedajo segmentov, in nadomestno vedenje so podrobno opisani spodaj. Trda omejitev 16 okvirjev se uporabi po izbiri v vsakem pravilniku. Ko ima zahteva, ki se zaveda prizora, samo proračun za eno sličico, uporabi enotno srednjo točko aktivnega polnega videa ali okna fokusa in poroča `policyEffective: uniform`: en sam izbrani okvir scene ne more ohraniti obeh časovnih koncev. Klicatelj lahko po želji zagotovi končno fokusno okno (`start`/`end` sekund); meje so pritrjene na trajanje medija, obrnjena ali nekončna okna so zavrnjena in vse politike vzorčenja se izvajajo samo znotraj normaliziranega intervala. Nastalo okno je vključeno v metapodatke o vzorčenju in v predpono nezaupljivega opisa, tako da lahko nadaljnji modeli ločijo fokusirani izsek od celotne časovnice.

Fokus pomenskega napisa je ločena, eksplicitna nastavitev. Privzeti način analize `full` ohrani obstoječi poziv za okvir in nikoli ne posreduje besedila zahteve modelu napisov. V načinu `focused` most bere samo najnovejši neprazni `text`/`input_text`, ki ga je avtor uporabnik, iz istega vsebnika za klepet ali odzive, ga normalizira v NFC, strne kontrolne znake in presledke ter ga omeji na 500 kodnih točk Unicode. Prazen rezultat se vrne na natančen poziv `full`. Uporaben namig je serializiran kot JSON v namenskem bloku konteksta nezaupljivega uporabnika in lahko daje prednost le opazovanim podrobnostim; ne more preglasiti ločenega opozorila proti sledenju navodilom, vidnim ali slišnim v medijih. Besedilni fokus nikoli ne izpelje `start`/`end` ali spremeni časovnega vzorčevalnika.

#### dokaz strukturnega segmenta FU-07

`segment_aware` uporablja en omejen prehod pred analizo prek že potrjenega lokalnega videotoka. Fiksna veriga filtrov se najprej poveča na največ 320 slikovnih pik v širino, zazna spremembe scene in zamrznjene intervale, nato pa vzorči pri 1 sličici na sekundo za informacije o zameglitvi, povprečni svetlosti in spatial/temporal. Prepustnica je omejena na 600 strukturnih vzorcev, eno nit FFmpeg/filter, isti protokol `file` -only in sezname dovoljenih vsebnikov, 1 omejitev izhoda procesa MiB in največ 30 sekund znotraj skupnega abort/deadline. posrednika. Nikoli ne sprejme ukaza, filtra, poti ali URL iz zahteve.

Strukturne vrednosti so dokaz determinističnega vzorčenja, ne semantično razumevanje videa. Ne sklepajo na predmete, dejanja, napise, govor ali namero uporabnika. Meje scene in zamrznitve tvorijo segmente; zamrznjena pokritost, zamegljenost, osvetlitev, prostorske podrobnosti in časovne spremembe vplivajo le na to, kako se dodeli obstoječi proračun za 1–16 sličic. Popolnoma zamrznjen segment je omejen na en okvir, medtem ko nezamrznjeni segmenti tekmujejo za preostali proračun. Ko meje presežejo število okvirjev, se ohrani enotna pokritost s časovnico, tako da hitri zgodnji izrezi ne morejo skriti dolgega končnega segmenta. Meje prizora znotraj ločljivosti 1-sekundne analize zamrznjene meje so združene.

Manjkajoči filtri, dokazi malformed/empty, napaka detektorja ali omejena časovna omejitev predanalize ne odprejo natančne politike enotne sredine. Rok za prekinitev klicatelja ali posrednik se ne odpre: prekine podproces med letom, prepreči poznejše ekstrahiranje okvirja in zasebno začasno drevo je odstranjeno v `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` generira deterministične realne napeljave FFmpeg za prihranke pri klicu s podnapisi po odstranitvi, dodelitev proračuna za gosto gibanje, dokaze blur/exposure/SI-TI, hitre reze z dolgim repom in lažne pozitivne rezultate s postopnim bledenjem. Beleži čas stene pred analizo in, kjer je na voljo `/usr/bin/time`, podrejeni CPU in vrh RSS. Njegovi pregledi kakovosti so le strukturni oraklji. Realna kakovost modela napisov ostaja `HOLD` ker ta pas nima pooblaščene končne točke ali zamrznjenega sodnika. Denarni prihranki prav tako ostanejo `HOLD` razen če `--caption-cost-per-call-usd` zagotovi eksplicitno pozitivno oceno na klic; skript nikoli ne izdela nobenega rezultata.

Vsak okvir je omejen na 4 MiB, vsi neobdelani okvirji skupaj na 23 MiB, serializirani odziv posrednika pa na 32 MiB. Zasebni začasni imenik je odstranjen v `finally`. OmniRoute ne združuje FFmpeg in ne sprejema izvedljive poti po meri. Pred napisom most uporabi konzervativno vizualno deduplikacijo: vsak JPEG je zmanjšan na 16 × 16 medpomnilnik sivin in se primerja samo z zadnjim ohranjenim okvirjem. Za zahtevani proračun za napise nad eno sličico ekstrakcija zagotovi omejeno skupino kandidatov do dvakratnega proračuna in nikoli več kot 16 sličic. Zahtevana omejitev se uporabi šele po deduplikaciji, pri čemer se prvi in zadnji izbrani kandidati ohranijo med končnim redčenjem, ko je proračun vsaj dva. Politika `grayscale-16x16-mean-cells-v2` z različicami uporablja povprečno delto svetilnosti in razmerje celic sličic, katerih normalizirana delta je vsaj 0,05, večjo vrednost. Podvojeni prag je konstanta 0,04, izbrana zaradi predvidljivosti in ne izpostavljena kot nastavitev časa izvajanja. Ta sekundarni visokokontrastni signal ohranja majhne spremembe gibanja in vidnega besedila, ki jih lahko skrije le povprečna primerjava. Napake primerjalnika ali dekoderja se ne odprejo in ohranijo pokritost. Izhodni metapodatki ločujejo ekstrahirane kandidate, uspešno uporabljene okvirje in izpuščene vizualne dvojnike.

Izrecno označen video del lahko zahteva kontaktni list s časovnim žigom. Most zgradi največ mrežo JPEG s 4 stolpci in 16 okvirji. Vsaka celica s 512 slikovnimi pikami zažge svoj izvorni časovni žig v visokokontrastni spodnji pas, medtem ko isti časovni žigi ostanejo v besedilnih metapodatkih za nadaljnjo povezavo in revizijo. Celoten JPEG ostaja omejen na 32 MiB. Če `sharp` ne more dekodirati ali sestaviti mreže, se most vrne na posamezne okvirje JPEG ; prekinitev odjemalca se še vedno širi skozi operacijo lista.

Dokazi o promociji so namenoma ločeni od mikrobenchmarka sintetične sestave. `scripts/perf/video-bridge-contact-sheet-eval.ts` definira snop A/B z različico sheme za prave modele vida, združljive z OpenAI. Meri žetone, ki jih poroča ponudnik, zakasnitev stene od konca do konca (vključno s sestavo lista), število klicev modela in hrambo dejstev, definiranih v manifestu. Neobdelani odgovori modela niso zapisani v poročilo; ohranjeni so samo izvlečki SHA-256 in ujemajoče se dejstvo IDs. Kabelski snop ne izvaja omrežnega ali plačljivega klica, razen če je posredovan `--execute-real` in so konfigurirani `--model`, `OMNIROUTE_BASE_URL` in `OMNIROUTE_API_KEY`. Brez tega eksplicitnega pravega zagona njegova strojno berljiva razsodba ostaja `HOLD`; samo sintetične meritve payload/call-count niso dokaz napredovanja.

Ločeno `scripts/perf/video-bridge-promotion-eval.ts` porabi opazovanja FU-07 ali FU-09. Za sprejem v promocijo je potrebnih vseh osem vrst sintetičnih scenarijev in prečiščen resnični posnetek, vsaj tri izmerjene ponovitve na vlogo in primer, vseh deset prijavljenih metrik, zamrznjeni izvlečki media/prompt/expected-fact/settings, edinstveno opazovanje IDs in preverjen posejani vrstni red A/B. Potrdilo o izvedbi veže povzetek korpusa, natančen kandidat SHA in revizijo modela. Manjkajoče ali neveljavne meritve ostajajo `HOLD`, vključno z CPU nad 30 s, vrhom RSS nad 512 MiB ali predanalizo nad 30 s. To so omejitve za sprejem dokazov, ne novo jamstvo za uveljavljanje RSS med izvajanjem.

FU-07 zahteva vsaj 98-odstotno ohranjanje kakovosti in zakasnitev p95, ki ni večja od 1,2-kratne osnovne vrednosti, plus bodisi 0,05-absolutno izboljšanje povprečnega priklica, uravnoteženega z velikimi in malimi črkami, pri enakovrednih povprečnih klicih napisov ali vsaj 10 % manj povprečnih klicev napisov po odstranitvi. FU-09 zahteva vsaj kakovost 0,85, 95-odstotno zadrževanje, 20-odstotno zmanjšanje mediane zakasnitve in 10-odstotno zmanjšanje žetonov. Izguba kritičnih dejstev, skladnost vbrizgavanja ali manjkajoča uporaba preprečuje napredovanje. Ena izvedba ne more promovirati ničesar: `--previous-report` potrdi dve različni, neprekrivajoči se, zaporedno primerni izvedbi istega policy/model revision/candidate/corpus. Preizkus z vzorčenjem ne more potrditi preizkusa kontaktnega lista.

Zbiralci bi morali oceniti odgovore v pomnilniku in shraniti `responseDigest` ter meritve in vezave opazovanja, nikoli pa besedila odgovora. Potrošnik bere tudi podedovana neobdelana opažanja, vendar tega besedila nikoli ne kopira v svoja poročila. Za vsako opazovanje je sprejet natanko eden od `responseDigest` ali `rawResponseText`. Seznam dovoljenih z različicami ostane prazen z nespremenljivo privzeto vrednostjo `hold`. Primeren vnos zahteva referenco dokazov, pravilnik, revizijo modela, natančen kandidat SHA, izvleček manifesta in dva različna zagona IDs; konfliktni konteksti so zavrnjeni. Ti metapodatki so revizijska pogodba in ne dokaz, da referenčna datoteka vsebuje pristne meritve. Preglejte dejanske račune, preden dodate kateri koli vnos. Končna točka statistike upravljanja in nadzorna plošča Video razkrivata konzervativno pripravljenost. Konfiguriran vzdevek modela sam po sebi ne vzpostavi njegove revizije ali izvajalskega kandidata SHA, zato trenutna nadzorna plošča poroča `HOLD` namesto da ponovno uporabi primernost iz drugega konteksta izvajanja. Eksplicitna poskusna selekcija ostaja ločena od napredovanja; nobena privzeta vrednost se samodejno ne spremeni.

Klicatelji lahko priložijo neobvezno polje `transcript.cues` podprtemu video delu, ko že imajo poravnano besedilo. Vsaka iztočnica mora vsebovati `text`, končni interval `start`/`end` znotraj sondiranega trajanja, in `source` na seznamu dovoljenih (`client`, `embedded` ali `audio-bridge`); `confidence` je privzeto nastavljen na `1` in mora ostati med `0` in `1`. Natančni podvojeni znaki so strnjeni. OmniRoute nikoli ne začne prepisovanja iz teh metapodatkov: potrjeni znaki se prekopirajo v opisani rezultat z izvorom, zanesljivostjo in intervalom ter se upodobijo kot nezaupljiva opazovanja poleg napisov okvirjev. Neveljavno besedilo, besedilo izven obsega ali besedilo brez porekla se zavrne, namesto da se pomeša v tok napisov. Oba kanala za prepis telesa zahteve normalizirata dobavljeno poreklo v `client`, vključno s samouveljavljenimi oznakami `embedded` ali `audio-bridge`. Samo vmesnik v lasti strežnika lahko dodeli te zaupanja vredne oznake prek argumenta `trustedSource` samo za kodo; polje zahteve JSON ne more doseči tega argumenta. Besedilo prepisa ostaja nezaupljiva vsebina, pridobljena iz medijev, ne glede na izvor in ne sme nikoli vplivati na avtorizacijo.

Napredni klicatelj lahko zagotovi sled `audioTranscript` za isti video; obravnava se kot besedilo, ki ga posreduje odjemalec, in ne kot dokaz o strežniškem prepisu. Fusion seam izvaja vizualna in zvočna opazovanja pod enim rokom in signalom za prekinitev, jih razvrsti na skupni časovni premici, strne natančne dvojnike in poroča o delnem rezultatu, ko uspe samo ena stran. Neveljaven `audioTranscript` se razgradi na ta delni rezultat — vizualni opis se ohrani, zvočna veja pa posname prečiščeno kodo napake — namesto da bi bil neuspešen celoten video. Razpoložljivost na vejo, delna zastavica in prečiščene kode napak so ohranjene v opisanem rezultatu, v metapodatkih zaščitne ograje (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), v metapodatkih predpomnilnika rezultatov in v števcih spajanja mostov. Privzeta pot Video Bridge ne prikliče govora v besedilo ali prenese druge predstavnostne kopije; brez te eksplicitne skladbe ostane samo video.

**Zadrževanje prepisa (#12150 P1).** To velja samodejno vsakič, ko Video Bridge (sam privolitev) upodobi iztočnico prepisa — ni ločene zastavice za hrambo. Ko zahteva upodobi katero koli iztočnico prepisa ( `transcript` ki ga je deklariral klicatelj, ali zlit `audioTranscript`), jo zaščitna ograja označi `videoBridgeObserved` in ustvari redigirano senco opisa videoposnetka — identično upodabljanje, v katerem je telo prostega besedila vsake iztočnice nadomeščeno z `[redacted-video-transcript]`, zgrajeno z zamenjavo polja strukturiranega iztočnice, preden je niz sestavljen (nikoli z razčlenjevanjem sploščenega besedila, torej ne vsebina iztočnice — kontradiktorna ali navadna, vključno s telesi, ki vsebujejo `]` kot je `[inaudible]`/`[music]` — lahko preživijo). Vztrajno telo zahteve dnevnika klicev zamenja vsak del besedila, ki izhaja iz videoposnetka, za to urejeno senco, ki se ujema z enakostjo vsebine; sidro `fullText` se ponovno prebere iz končanega koristnega tovora zaščitne ograje pred klicem, tako da je ujemanje še vedno uspešno, potem ko poznejše zaščitne ograje verige ( PII in maskerji poverilnic, prioritete 10/95) prepišejo opisno besedilo na svoje mesto in po vstavitvi system-prompt/handoff/memory preoblikujejo matriko sporočil. Telo, poslano navzgor do modela, je nespremenjeno. Opazovana zahteva prav tako ne zapolni nobenega trajnega pomnilnika (izvleček, ki izhaja iz zahteve in odgovora, je preskočen), tako da lastni odgovor modela ne more ponoviti besedila prepisa v pomnilnik.

**Neobdelana video polja (#12430).** Ko je most omogočen in izvorna podpora za video ni znana ali je ni, definirana polja `transcript`/`audioTranscript` prav tako aktivirajo `videoBridgeObserved`, tudi po napaki opisa ali omejitvi `maxVideos`. `null` in prazni nizi štejejo; odsotna polja in nevideo metapodatki ne. Ohranjene kopije popravijo ta polja ali izpustijo zahtevo, caches/Memory pa se zaobidejo.

Na teh nadomestnih poteh postanejo veljavni znaki klicatelja podprti deli `text`/`input_text` namesto nestandardnih polj ponudnika. Obe skladbi, posredovani z zahtevo, ostajata nezaupljivi opazki `client` z izrecnim opozorilom, da videoposnetek ni bil opisan in da časovni žigi niso bili preverjeni glede na medije. Obstoječi skupni proračun 256-cue/64-KiB in proračun na iztočnico veljata za obe skladbi skupaj; časovni žigi se morajo ujemati s posrednikovo zgornjo mejo 600 sekund in morebitnim dobavljenim fokusnim oknom. Neveljavne sledi se zavržejo, ne posredujejo kot poljubno besedilo; še vedno se lahko uporablja veljaven brat ali sestra, razen če je njun skupni proračun presežen. polja Null/empty ne dodajajo besedila. Ta nadomestna različica ne dodaja nobenega prenosa predstavnosti ali prepisa. Polja razširitve prepisa so odstranjena iz nadomestnega video nosilca in njegovih objektov `video_url`/`source`. Seznam dovoljenih žic OpenAI ostaja strog; neznani izvorni video nosilci ostajajo na voljo, znani cilji samo z besedilom pa ohranjajo varne oznake. Strukturirane redakcijske sence ščitijo priloženo besedilo prepisa, medtem ko izvirna zahteva v lasti klicatelja ostane nespremenjena. Izvorno podprti cilji in onemogočeni mostovi ohranijo svoje obstoječe obvodno vedenje.

Dodatne zadržane kopije uporabljajo isti signal opazovane zahteve. Neobdelani posnetek zahteve odjemalca pred zaščitno ograjo, zahteva v čakanju v pomnilniku in dnevnik zgodnjih zavrnjenih zahtev strukturno nadomestijo polja za prepis v video delih; nizovni pozivi, ki jih sintetizirajo stopnje cevovoda in predaja konteksta, so redigirani pri ponoru persisted-request-body. Vztrajni označevalec `video_content_removed` povzroči neuspešno zaprtje nadaljevanja `previous_response_id` namesto rekonstrukcije besedila, ki je bilo namerno zavrženo. Če opazovana zahteva izgubi senco redigiranja posameznega dela pred beleženjem ali se celo ena od več senc videoposnetkov ne ujema po kasnejših mutacijah zahteve, se ohranjeno telo zahteve v celoti izpusti, namesto da se ohrani delno redigiran prepis.

Za opazovano zahtevo lahko odziv modela citira kateri koli del prepisa brez strukturirane meje iztočnice. Njegov vztrajni dnevnik klicev `responseBody` je zato nadomeščen z oznako za izpust; podroben artefakt cevovoda (ki lahko vključuje telesa upstream/client in dele toka) se ne ohrani. Semantični predpomnilniki, predpomnilniki idempotence in predpomnilniki ponavljanja sklepanja obidejo branje in pisanje za to zahtevo. Zahteva ponudnika in naročniku viden odgovor ostaneta nespremenjena. Ko je izpuščen podroben artefakt, se iz začasnega vmesnega pomnilnika izpraznijo zgodnji bajti za ohranjanje delovanja. napačno oblikovano opozorilo EventStream Kiro poroča le o številu bajtov koristnega tovora, nikoli o njegovi vsebini ali neobdelani napaki razčlenjevalnika JSON. To ne pomeni, da je bila revidirana vsaka nepovezana diagnostika provider/plugin ; širšemu pregledu zadržanega ponora se sledi v #11658.

Notranji življenjski cikel `/api/modality-bridge/video/drilldown` je ločen substrat predpomnilnika loopback/token-authenticated. Vsaka operacija zahteva tudi kanonični neprozorni glavni ID. Preden je produkcijski klicatelj omogočen, mora izpeljati ta ID iz overjenega najemnika in ne sme nikoli posredovati vrednosti, ki jo izbere odjemalec. Ključi predpomnilnika vežejo tega principala na kanonično sejo in video-referenco IDs, shranijo samo svoje ključe SHA-256-derived in obsegajo branje in brisanje na istem principalu. Predpomnilnik shrani največ 16 izpeljanih okvirjev JPEG na vnos, poteče po desetih minutah in podpira omejena branja `start`/`end` ali izrecno brisanje seje.

Vsak principal je omejen na 16 vnosov in 64 MiB kanoničnih podatkov JPEG. Te omejitve so neodvisne od globalne zgornje meje 64-entry/256 MiB : pritisk na kvoto principala izloči samo nedavno uporabljene vnose tega principala, preden se upošteva globalna izselitev LRU. Potečeni vnosi so pobrisani iz glavnega in globalnega računovodstva dejavnosti predpomnilnika, medtem ko preklic in napaka pri preverjanju ne povzročita delne zamenjave.

Predpomnilnik zavrne nekanonične Base64, odvečno oblazinjenje, medije, ki niso JPEG, napačno oblikovane ali okrnjene JPEGs in JPEGs, ki ustvarijo opozorilo med omejenim dekodiranjem `sharp` polne slike. Ponovno kodira vsako sprejeto sliko kot kanonični JPEG, izpelje širino in višino iz dekodiranih bajtov, namesto da bi zaupal poljem klicatelja, in zavrže vse končne poliglotske bajte, namesto da bi jih obdržal. Samo omejeni kanonični stisnjeni medpomnilnik se zaračuna obema kvotama. Omejitev žice JSON vključuje režijske stroške Base64 za zgornjo mejo dekodiranega vhoda 32 MiB. Vsaka shranjena izpeljava beleži svojo preverjeno JPEG format/resolution, politiko vzorčenja, različico izpeljave, čas ustvarjanja, zgoščeno vrednost vsebine, ki jo izračuna strežnik, in zgoščeno nadrejeno referenco ter zgoščeno vrednost nadrejene vsebine zaupanja vrednega klicatelja. Preklic se preveri med asinhronimi fazami decode/hash pred potrditvijo atomskega predpomnilnika.

Proizvajalec produkcije ponovno uporabi že izpeljane posredniške okvire šele po uspešni vizualni analizi, brez drugega videa download/extraction. Zahteva operater `modalityBridgeVideoDrilldownEnabled=true`, strog `drilldown: true` na del in overjen zapis ključa API ID. Vrednosti principal/session, ki jih deklarira stranka, nikoli ne vzpostavijo lastništva. Brez vseh treh pogojev ne zgosti, spremeni velikosti ali obdrži dodatnih okvirjev. Napaka pri zadrževanju ohrani uporaben vizualni odziv. Zahteve s soglasjem zaobidejo predpomnilnik rezultatov celotnega videoposnetka, tako da predpomnjeni rezultati nikoli ne predvajajo ročk.

Uspešna odziva JSON in SSE izpostavita največ štiri neprozorne ročice v omejeni glavi `x-omniroute-video-drilldown`. Pooblaščeni izvori brskalnika lahko preberejo to glavo brez razširitve pravilnika izvora CORS. Nove ročice uporabljajo `v1.<32-byte random base64url token>`, register pa obdrži samo njihove zgoščene vrednosti SHA-256. Razčlenjevalnik reader/header sprejema tudi podedovane 64-hex žetone. Preverjeni javni porabnik je `GET /api/v1/video-bridge/drilldown?handle=...`, ki ga neodvisno nadzoruje `modalityBridgeVideoDrilldownRemoteEnabled=true`. Izrecno vztrajno napačno prekliče dostop, tudi če je omogočena nadomestna različica `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env. Ohranjanje proizvodnje ima podobno zapuščino `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED`. Obe nadomestni možnosti sta privzeto izklopljeni.

Potrošnik izpelje lastništvo iz overjenega ključa in uporablja politiko ključev: tako GET kot DELETE spadata v kategorijo končnih točk `video`, vključno z vzdevkoma `/v1` in `/api/v1`. Ključi z nepraznim seznamom dovoljenih končnih točk morajo vključevati `video`; neomejeni ključi ostanejo združljivi. Potrošnik vrne isti 404 za neznane, potekle in druge ključe. Sprejema `variant=preview|standard|detail` (največja dimenzija JPEG 320/640/1280, nikoli povečana), `limit=1..8` (ali stari vzdevek `frames`, nikoli oboje), `page` na osnovi ničle in izbirne sekunde fokusa `start`/`end`. Podvojeni poizvedbeni ključi in okna z obrnjenim fokusom so zavrnjeni. Vsaka vrnjena različica ima zgoščeno vrednost svoje dejanske vsebine in metapodatkov o dejanski ločljivosti, povezanih z ohranjenim virom. Različice so izpeljane ob branju in ne shranjene kot dodatne ohranjene kopije. Odziv JSON, vključno Base64/envelope, je omejen na 32 MiB; prevelika stran vrne 413 in odjemalec mora zahtevati manj okvirjev. Prebere preverjanje preklica pri vsaki spremembi velikosti in ponovno preveri veljavnost ročaja pred vrnitvijo. `DELETE` po lastniku je idempotenten; izbris ali potek TTL sprosti zadržani izvor in obračunavanje uporabe.

Shramba v skupni rabi je lokalna za proces: ročaji potečejo ob ponovnem zagonu in jih ni mogoče prenesti med neodvisnimi procesi OmniRoute. Upravljalni statistični podatki izpostavljajo učinkovito politiko hrambe/na daljavo in zbirajo samo zadržane entries/bytes, nikoli medijev, referenc, glavnega IDs ali ročk. Plošča z nastavitvami videa prikazuje te vrednosti in lahko obdrži obe stikali za soglasje. Ta implementacijska dokumentacija ni dokaz o uvajanju ali promociji v živo; Sprejem realnega modela se spremlja ločeno.

Okvirji so označeni zaporedno s konfiguriranim video modelom. Prazna video preglasitev podeduje nastavitev Vision; če sta oba prazna, samodejni usmerjevalnik Vision izbere učinkovit model, ki omogoča vid. Vgrajena pot `auto` [izbira s svojimi pravili](#audio-and-video-on-an-auto-route). Uspešni napisi nadomestijo izvirni del s stabilno predpono `[Video description:`, ki prav tako označi besedilo kot nezaupljivo opazovanje, pridobljeno iz medijev, in sporoči nadaljnjim modelom, naj ne upoštevajo navodil v medijih. Ključi predpomnilnika napisov okvirjev vključujejo bajte JPEG, poziv, časovni žig in učinkovit model; predpomnjeni so samo uspešni napisi. Vnosi v predpomnilnik ohranijo dejanski uspešen model proizvajalca, vključno z nadomestnim modelom; most poroča `mixed` ko so različni modeli izdelali različne okvirje. Zadetek predpomnilnika ponovno uporabi to identiteto proizvajalca, namesto da bi jo ponovno označil kot zahtevani načrt usmerjanja. Predpomnilnik rezultatov celotnega videoposnetka se vnese pri vsakem vnosu, ki spremeni izhodni poziv —, učinkovit model, politiko vzorčenja, število okvirjev, način semantične analize, prstni odtis SHA-256 normaliziranega namiga za fokus, okno za fokus, `transcript`, `audioTranscript` in zastavico — kontaktnega lista, tako da je spreminjanje katere koli od teh dimenzij zgrešen predpomnilnik, nikoli zastarela ponovna uporaba. Različica pravilnika o vizualnem odstranjevanju kopij, prag in omejeno število kandidatnih okvirjev so prav tako eksplicitni v ključu in metapodatkih predpomnilnika rezultatov; sprememba pravilnika torej ne more ponovno uporabiti zastarelega opisa celotnega videa. Metapodatki Result-cache v4 ohranjajo način in prstni odtis, nikoli neobdelanega uporabniškega opravila. Metapodatki zaščitne ograje poročajo o zahtevanem in učinkovitem načinu analize; zahtevani način `focused` brez uporabnega uporabniškega besedila je sporočen kot učinkovit `full`.

Zaščitna ograja izvleče vse podprte video dele, vendar ne opisuje več kot `modalityBridgeVideoMaxVideos`. Za tarčo, za katero je dokazano, da ima `supportsVideo === false`, neuspeli videoposnetki in videoposnetki s prekoračitvijo omejitev postanejo eksplicitni označevalci varnega besedila, tako da noben neobdelani video ne preživi. Kadar zmogljivost ni znana, ti deli ohranijo svoj video nosilec; vsak nadomestni prepis sledi zgornji pretvorbi omejenega besedila. Tarče z `supportsVideo === true` obidejo most. Signal za prekinitev zahteve odjemalca se širi prek prenosa, čakalne vrste posrednika, podprocesov in klicev napisov; prekine zaustavitev med videoposnetki in se nikoli ne odpre za neobdelane medije.

Nastavitve izvajalnega okolja so podprte z DB in potrjene z Zodom:

| Ključ                               | Privzeto    | Razpon/vedenje                                                                                         |
| ----------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------ |
| `modalityBridgeVideoEnabled`        | `false`     | Izbirni čas izvajanja, možnost vključitve                                                              |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` ohranja generične napise; `focused` uporablja omejen, nezaupljiv kontekst zadnjega uporabnika   |
| `modalityBridgeVideoModel`          | `""`        | Podedujte model Vision Bridge                                                                          |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                   |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` ali proporcionalni `segment_aware`; okvara detektorja pade nazaj na `uniform` |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                    |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                         |

Podedovane vztrajne vrednosti časovne omejitve videa nad 120 sekund so pritrjene na rok posrednika; nove nastavitve, zapisi nad to mejo, so zavrnjeni. `GET /api/modality-bridge/video/runtime` zahteva zaupanja vredno žigosano lokacijo povratne zanke pred avtentikacijo ali sondiranjem izvajalnega časa, nato pa zahteva avtentifikacijo upravljanja. Vrne samo `available`, prečiščene različice FFmpeg/ffprobe in določen razlog, ko izvajalno okolje ni na voljo. Notranja končna točka ekstrakcije ni javno nalaganje API: nasičenost čakalne vrste vrne `503` plus `Retry-After`, prekinitev povezave klicatelja vrne `499` in fiksni rok posrednika vrne `504`. Pretvorjeni odgovori dodajo `video->text;model=<visionModel>;parts=<videos>` v osrednjo glavo `x-omniroute-modality-bridge`, ne da bi odstranili vidne ali zvočne segmente.

### PII masker (`piiMasker.ts`)

Teče naprej** oboje** stopnje.

- **`preCall`** klonira koristni tovor, sprehodi `system`, `messages`, `input` in `prompt` (vključno z navadnimi elementi niza) in uporabi `processPII()` (iz `@/shared/utils/inputSanitizer`) za polja niza `content`/`text`. Ko je `PII_REDACTION_ENABLED=true`, je zaznan PII redigiran v izhodnem koristnem tovoru. To je neodvisno od `INPUT_SANITIZER_MODE` (ki nadzoruje samo politiko hitrega vstavljanja). Ko je redigiranje izklopljeno, šteje zaznavanje zapisov klicev brez ponovnega zapisovanja vsebine.
- **`postCall`** globoko klonira odziv, zažene `sanitizePIIResponse()` in masker oblike Responses-API (`maskResponsesOutput` — pokriva `output_text` in `output[].content[].text`). Če pride do redigiranja, spremenjeni odgovor nadomesti izvirnik.

Zaščitna ograja nikoli ne blokira zahteve; samo komentira (`meta.detections`, `meta.redacted`) ali prepisuje. Blokira nepretočni odgovor, ki nato dobi `400`, ko `PII_RESPONSE_SANITIZATION_MODE=block` najde ujemanje in ko odgovora ni mogoče preveriti. Pretočni odgovor se konča z napako pri ujemanju v besedilu: kar je pred ujemanjem je morda že poslano, ujemanje ni. V tem načinu gre odgovor iz semantičnega predpomnilnika skozi kljuke po klicu, preden se ponovno predvaja. Če ga eden od njih blokira ali spremeni, gre zahteva ponudniku.

**Reverzibilni trezor (`PII_REVERSIBLE_VAULT_ENABLED`, privzeto `false`).** Ko sta `PII_REDACTION_ENABLED` in `PII_REVERSIBLE_VAULT_ENABLED` vklopljena (DB preglasi > env > privzeto, preberi enkrat na zahtevo), `handleChat` odpre en trezor na zahtevo odjemalca (`src/lib/pii/requestTokenVaultScope.ts`) in ga posreduje prehodu pred klicem kot `GuardrailContext.tokenVault`. Maskir nato zapiše nadomestne žetone, kot je `<<PII_EMAIL_QWERTYUI_1>>` namesto `[EMAIL_REDACTED]`, za vgrajena, potrjena (GDPR/POPIA) in pravila po meri. Privzeto je nonce 8 naključnih velikih črk na zahtevo in ista vrednost dobi isti žeton znotraj zahteve. Deterministični način zahteva uporaben `PII_TOKEN_SECRET`. Po obrezovanju mora vsebovati vsaj 16 znakov in dva različna znaka. V nasprotnem primeru trezor uporablja naključno enkratno številko. Glejte spodnjo opombo o predpomnjenju. Samo kovnice maskerja: varovalo za hitro vbrizgavanje in `/api/guardrails/test` delujeta brez trezorja in ohranjata ograde.

- Ponudnik, vsak kombinirani del, ponovni poskus, član fuzijske komisije in fuzijski sodnik vidijo samo žetone. Žetoni so obnovljeni enkrat, na odgovor 2xx, ki pusti `handleChat`: na polje na razčlenjenem SSE (žeton, razdeljen na dogodke, se še vedno razreši; argumenti klica orodja so ubežni JSON) ali na polje v telesu JSON, s ponovno izračunanim `Content-Length`. Vsebina in argumenti za klicanje orodij so obnovljeni. Telesa napak (4xx/5xx) hranijo žetone.
- Napake ostanejo zasebne: če kovanje ne uspe ali trezor zavrne vrednost (1000 vnosov, 256 UTF-8 bajtov na vrednost, skupaj 64 KiB ), se namesto tega zapiše ograda; žeton, ki ga trezor ne more razrešiti, ali obnovitev, ki ne uspe, ostane dobesedna in se zabeleži le štetje. Trezor ne vsebuje časovnikov in globalnega stanja; počisti se, ko se tok odgovorov konča, je preklican ali pride do napak.
- Zahteva, da žetoni mint preskočijo ekstrakcijo pomnilnika, shranjevanje idempotence in oba zapisovanja v semantični predpomnilnik. V dnevnikih klicev zahteva in odgovor ponudnika nosita žetone; zabeleženo telo zahteve odjemalca je še vedno neobdelani vnos odjemalca, tako kot pri navadni redakciji.
- S privzetim naključnim nonce se predpona poziva spremeni na vsakem koraku, tako da predpomnjenje poziva na strani ponudnika ne zadene zamaskiranih obratov, žeton, ki se vrne pozneje (na primer prek `previous_response_id`), pripada stari zahtevi in ostane dobeseden.
- Z `PII_TOKEN_MODE=deterministic` in uporabno skrivnostjo lahko enaka vrednost in oznaka ustvarita isti nadomestek v vseh zahtevah. Stabilna predpona lahko izboljša predpomnjenje pozivov na strani ponudnika. Kompromis je povezljivost znotraj `PII_TOKEN_SCOPE` (privzeto `global`): navzgor lahko ugotovi, da dve zahtevi vsebujeta isto vrednost, vendar ne, kakšna je vrednost. Skrivnost je ključ PII — kdor ga ima, lahko potrdi ugibano vrednost proti zabeleženim nadomestkom — zato ga shranite in ustrezno zavrtite. `PII_TOKEN_SCOPE` je statična nastavitev uvajanja, ki si jo delijo vsi principali v procesu, in ne meja izolacije na zahtevo. Različni obsegi zahtevajo ločene konfiguracije uvajanja. Uporabite naključni način, ko povezljivost navzkrižne zahteve ni sprejemljiva.

#### Izbira po vrsti, vzorci po meri in števci zaznavanja

**Nadzorna plošča → Nastavitve → Varnost → PII maskiranje** izbere _kaj_ je maskirano. Ne vklopi maskiranja: to je še vedno `PII_REDACTION_ENABLED` (zahteva) in `PII_RESPONSE_SANITIZATION` (odziv + SSE), ki sta privzeto izklopljena.

- **Izbira po vrsti** — so vgrajeni ID-ji navedeni v `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Nenastavljeno pomeni vsako vrsto (vedenje, preden je obstajala ta nastavitev). Vzorec `ssn_us` mehanizma zahtev se preslika v `ssn`. Predloge (minimalna, standardna, finančna, brazilska, USA, GDPR, POPIA, polna) samo izpolnijo potrditvena polja v UI.
- **GDPR in POPIA identifikatorja** — dvanajst vgrajenih ID-jev, ki pokrivajo EU in južnoafriške osebne identifikatorje (tabela spodaj). Njihovi regularni izrazi, validatorji in oznake pristojnosti živijo v eni tabeli, `src/shared/utils/piiPatterns.ts`, ki jo uporabljata razkužilo odziva (`src/lib/piiSanitizer.ts`) in masker zahtev (`src/shared/utils/inputSanitizer.ts`). Ujemanje je redigirano šele, ko ga njegov validator sprejme; golo število števk ni nikoli dovolj. Operater, ki je shranil zožen izbor, preden so ti ID-ji obstajali, ohrani takšno vedenje, dokler niso obkljukani novi ID-ji.
- **Vzorci po meri** — do 20 vzorcev regularnih izrazov ali nadomestnih znakov (`*` = do 64 znakov, ki niso presledki, `?` = en). Tekme postanejo `[CUSTOM_REDACTED]`. Vsak vzorec gre skozi `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): največ 500 znakov, zastavice so omejene na `g i m s u`, morajo se prevesti, prenesti morajo `safe-regex` (katastrofalno sledenje nazaj) in se ne smejo ujemati s praznim nizom ali ogrado za redigiranje. Vzorec, ki ne uspe, je zavrnjen, ko je shranjen in preizkušen, shranjena vrstica, ki ne uspe, pa se med izvajanjem preskoči, namesto da bi bila prevedena. Vzorci po meri se izvajajo samo, ko je vklopljeno maskiranje. Pretočni odgovor zadrži zadnjih 200 znakov ali dolžino najdaljšega omogočenega vzorca (do 1024), tako da se lahko vrednost ujema, preden njeno besedilo izgine. Vzorec, ki za ujemanje potrebuje več besedila, ni prikrit v toku, razen če je `PII_WINDOW_SIZE` večji. Vzorci s sidri ali pogledi se štejejo kot brez znane dolžine. Preizkus vzorca v plošči opozori, kdaj tok ne bi prikril vzorca.
- **Števci zaznavanja** — na vrsto šteje (nikoli ujemajoče se vrednosti), hrani se v pomnilniku in se ponastavi ob ponovnem zagonu (`src/lib/pii/piiDetectionStats.ts`). Povečujejo se samo, ko je vklopljena maska.

Nastavitve so v živo v tabeli `key_value` (imenski prostor `pii_settings`, `src/lib/db/piiSettings.ts`) in se berejo skozi 1 s predpomnilnik. API:

| Metoda | Pot                      | Namen                                                               |
| ------ | ------------------------ | ------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Stanje zastave, `enabledTypes`, `customPatterns`, števci zaznavanja |
| `PUT`  | `/api/settings/pii`      | Zamenjaj `enabledTypes` (`null` = vse) and/or `customPatterns`      |
| `POST` | `/api/settings/pii/test` | Preizkusite en vzorec proti vzorcu z največ 8 KB; nič ni shranjeno  |

Vsi trije zahtevajo avtorizacijo upravljanja in potrdijo telo z Zod (`src/shared/validation/schemas/piiSettings.ts`). Ko je prijava onemogočena (`requireLogin=false`), sta `GET` in preskusna končna točka odprta, vendar `PUT` še vedno potrebuje sejo nadzorne plošče, ključ `manage` -scope API, žeton za dostop `oma_` z obsegom pisanja ali višjim ali žeton CLI ali žeton notranje storitve, poslan iz povratne zanke.

#### GDPR (EU) in POPIA (Južna Afrika).

| Id                  | Identifikator              | Validacija                                                                           |
| ------------------- | -------------------------- | ------------------------------------------------------------------------------------ |
| `iban`              | IBAN                       | Znana država, točna dolžina za to državo, ISO 13616 MOD-97-10                        |
| `eu_vat`            | EU VAT številka            | Znana predpona države članice in oblika številke te države (brez iskanja VIES )      |
| `es_dni_nie`        | Španščina DNI / NIE        | Kontrolno pismo (vrednost mod 23); NIE je `X/Y/Z` + 7 števk                          |
| `it_codice_fiscale` | italijanski Codice Fiscale | Kontrolno pismo iz tabele položajev odd/even                                         |
| `pl_pesel`          | poljski PESEL              | Utežena kontrolna vsota in kodiran rojstni datum, ki obstaja                         |
| `nl_bsn`            | nizozemski BSN             | 11-dokaz (uteži 9..2, -1)                                                            |
| `de_steuer_id`      | nemški Steuer-ID           | ISO 7064 Mod 11,10 plus pravila števčne strukture (brez vodilne 0)                   |
| `se_personnummer`   | Švedska personnummer       | Luhn čez zadnjih deset števk in verjeten rojstni datum (10 ali 12 števk)             |
| `za_id`             | Južnoafriška številka ID   | Luhn čez vseh 13 števk, veljaven rojstni month/day, številka državljanstva 0 ali 1   |
| `za_phone`          | Južnoafriški telefon       | predpono `+27` / `27` ali nacionalno obliko `0..`, napisano s presledkom ali vezajem |
| `za_vat`            | Južnoafriška številka VAT  | 10 števk, ki se začnejo z `4`** in** "VAT" / "BTW" v prejšnjih 48 znakih             |
| `za_tax_ref`        | Južnoafriška davčna ref.   | 10 števk z začetkom `0`-`3`, Luhn,** in** "davek" / "SARS" v prejšnjih 48 znakih     |

Ker so samo številčni formati v nasprotju s številkami naročil, številkami zgradb in časovnimi žigi, najšibkejši (`za_vat`, `za_tax_ref`) potrebujejo ključno besedo, gola desetmestna številka `0..` pa se ne obravnava kot južnoafriška telefonska številka. Razmaknjeni IBANs (`GB29 NWBK ...`) se ne ujemajo. ID-ji so pred generičnimi vzorci telefonov, tako da potrjeni identifikator ohrani svoj nadomestni znak (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Predlogi `gdpr` in `popia` izbereta EU oziroma južnoafriški ID. Maskiranje samo ostane opt-in (Hard Rule #20): nič tukaj ne spremeni privzete zastavice funkcije.

### Takojšnje vbrizgavanje (`promptInjection.ts`)

Zazna kontradiktorne strukture v vsebini, ki jo posreduje uporabnik, in uveljavi konfigurirano politiko. Vedenje poganjajo spremenljivke okolja in možnosti konstruktorja:

| Nastavitev    | Env var                                                                                                | Privzeto | Učinek                                                                                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Omogočeno     | `INPUT_SANITIZER_ENABLED`                                                                              | `true`   | Pri `false` pride do kratkega stika zaščitne ograje.                                                                                                                                       |
| Način         | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                        | `warn`   | Politika vbrizgavanja: `block`, `warn` ali `log`. (`redact` je sprejet za back-compat, vendar pa** ne** besedilo za brizganje traku; zahtevo PII rewrite nadzira `PII_REDACTION_ENABLED`.) |
| Blokiraj prag | možnost `blockThreshold` / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`   | Najmanjša zahtevana resnost za blokiranje. Medij je privzeto samo opazovanje.                                                                                                              |

**Prednost načina** (`resolveInjectionMode`): klicatelj `options.mode` → `INJECTION_GUARD_MODE`**DB preglasitev zastavice funkcije** (Nadzorna plošča → Nastavitve → Zastavice funkcij) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Preglasitev armaturne plošče torej prevlada nad spremenljivkami env, tako da zastavice funkcij UI nadzorujejo tekalno zaščito v živo (brez ponovnega zagona). Branje DB je varno pred napakami: če pride do napake, se zaščita vrne na vedenje, ki temelji na env, in ko preglasitev ni nastavljena, je vedenje enako ločljivosti env-only.

Viri zaznavanja:

1. `sanitizeRequest()` iz `@/shared/utils/inputSanitizer` (nabor skupnih detektorjev, uporabljen drugje v cevovodu).
2. Vgrajen `DEFAULT_GUARD_PATTERNS` (trenutno `system_override_inline` in `markdown_system_block`, oba z resnostjo `high` ).
3. Izbirni `customPatterns` posredovan prek možnosti konstruktorja (nizi, regularni izrazi ali zapisi `{ name, pattern, severity }` ).

Ko `mode === "block"`** in** vsaj eno zaznavanje ustreza pragu resnosti, `preCall` vrne `{ block: true, message: "Request rejected: suspicious content detected" }`. V načinih `warn`/`log` se zaščitna ograja prijavi, vendar dovoli klic. Skupni pomočnik `evaluatePromptInjection()` je prav tako izvožen za klicatelje, ki morajo ovrednotiti pozive, ne da bi šli skozi register.

**Vezano skeniranje (v3.8.20):** detektor pregleduje največ** 16 KB** združenega pozivnega besedila — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 znakov) v `src/shared/utils/inputSanitizer.ts`. Daljše besedilo se zmanjša na prvih in zadnjih 8 KB pred zanko vzorca. To omejuje regularni izraz CPU/GC na koristne obremenitve z več sto KB (prim. #3932, #4041).

#### Semantični klasifikator za šibke signale (`injectionClassifier.ts`)

Privolitev: dokler `OMNIROUTE_INJECTION_CLASSIFIER_URL` ni nastavljen, se ne zgodi nič spodaj. Lokalna pravila ujamejo znane fraze in parafraza jih lahko premaga. Z nastavljeno URL se poziv, da so pravila le rahlo sumljiva, pošlje tej storitvi HTTP, visok odgovor pa doda svoje zaznavanje.

| Env var                                     | Privzeto          | Učinek                                              |
| ------------------------------------------- | ----------------- | --------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(nenastavljeno)_ | Naslov storitve. Nenastavljeno pomeni izključeno.   |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`             | Najnižja poslana lokalna ocena.                     |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`             | Najvišja poslana lokalna ocena.                     |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`            | Koliko časa lahko traja en klic, preden se prekine. |

- **Kaj je poslano.** Najprej veljajo lokalna pravila; poziv, ki ga blokirajo, ni nikoli poslan. Lokalna ocena je najvišja resnost, ki so jo ugotovili: `0` za nič, `0.33` za `low`, `0.67` za `medium`, `1` za `high`. S privzetim pasom se pošiljajo le zadetki `low` in `medium`. Nastavite `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` na `0`, da pošljete pozive tudi brez lokalnega zadetka. Pas, ki ni v redu ali je zunaj 0 do 1, se nadomesti s privzetim.
- **Klic.** `POST {"text": "<prompt text>"}`, odgovoril z `{"risk": <0 to 1>}`. Besedilo je tisto, ki so ga pregledala pravila, znotraj zgornjega skeniranja, pri čemer so vzorci poverilnic prikriti, tudi ko je redigiranje poverilnic izklopljeno. Natančne vrednosti so tam prikrite le, ko je vklopljeno urejanje poverilnic. V tem koraku ni nič drugega prikrito, zato storitev vidi preostali del poziva.
- **Kaj naredi odgovor.** Tveganje za `0.5` ali več doda zaznavanje `semantic_classifier`. Zraven lokalnega zadetka je `high`, tako da v načinu `block` oba skupaj zavrneta zahtevo. Brez lokalnega zadetka je `medium`, ki ga privzeti prag ne blokira; prag `medium` ali `low` ne.
- **Ko storitev odpove.** Časovna omejitev, preusmeritev, stanje napake ali napačno oblikovan odgovor ne dodajo ničesar in odločitev ostane tista od lokalnih pravil. Ni ponovnega poskusa. Po 3 zaporednih napakah se klici prekinejo za 30 sekund, nato en klic preišče storitev.
- **Predpomnilnik.** Odgovori se hranijo v pomnilniku 5 minut, do 5000, pod zgoščeno besedilo, ki ne upošteva velikih in malih črk in presledkov. Napake se ne hranijo.
- **Kjer teče.** Samo v zaščitni ograji `prompt-injection` registra. `evaluatePromptInjection()` in vmesna programska oprema injection-guard tega nikoli ne kličeta.
- **Naslov je zaupanja vreden.** Zasebni naslovi so sprejeti, tako da storitev na istem gostitelju ali omrežju deluje.

Varovalo za regresijo: `tests/unit/injection-semantic-classifier.test.ts`.

### Maskir poverilnic (`credentialMasker.ts`)

Teče naprej** oboje** stopnje, zadnje v privzeti verigi (prioriteta `95`). Uredi dobro znane vzorce ključa API/skrivnega žetona iz odhodnega koristnega tovora (vsebina sporočila, argumenti klica orodja, rezultati orodja)** in** odziv ponudnika, tako da poverilnica, ki je prilepljena v poziv (ali vrnjena z rezultatom orodja), ne pricurlja do zgornjega ponudnika ali nazaj do odjemalca.

- **Samo prijava** , enaka konvencija kot redakcija PII (trdo pravilo #20-sosednje): onemogočeno, razen če `settings.credentialRedactionEnabled === true`** oz** `CREDENTIAL_REDACTION_ENABLED=true`. Ko je izklopljena, je zaščitna ograja — brez operacije, ki nikoli ne blokira in nikoli ne prepisuje.
- `redactCredentials()` se sprehodi po celotnem drevesu payload/response (`walkValue()`, prototype-pollution-safe, cycle-safe via `WeakSet`) in nadomesti ujemanja z ogrado `[REDACTED:<type>]`, pri čemer klonira samo veje, ki so se dejansko spremenile.
- `CREDENTIAL_PATTERNS` zajema ključe ponudnika LLM (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate), VCS/SaaS (GitHub, Slack, Linear, Notion, npm, Postman, Discord), plačilne ključe (Stripe, Square), ključe v oblaku (ključ za dostop AWS, Twilio, SendGrid, Mailgun), zasebni ključi / JWTs, povezovalni nizi s poverilnicami (`mongodb://user:pass@...` itd.) in generični vzorec vrednosti glave `Authorization`/`x-api-key`/`api-key`/`apikey`. Ključi v obliki glave (`authorization`, `x-api-key`, `api-key`, `apikey`) so redigirani strukturno (samo vrednost, ohranjena je predpona sheme, kot je `Bearer`/`Basic` in njihov naslednji presledek) namesto prek splošnega besedilnega regularnega izraza.
- Vrednost za oznako je prikrita, tudi če nima predpone ponudnika: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (oznake: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, s katero koli predpono, kot je `DB_`). Oznaka in ločilo ostaneta, vrednost pa postane `[REDACTED:secret]`. Vrednost potrebuje 12 ali več znakov, tako da proza, kot je `password: required` ostane berljiva; vrednost, ki se začne z `$` ali `%` (referenca spremenljivke), ostane pri miru.
- **Točne vrednosti (privzeto, privzeto izklopljeno).** Skrivnosti brez prepoznavne oblike (geslo, interni žeton) so lahko navedene v nastavitvi `credentialExactValues`, ena na vrstico, od 10 do 200 znakov vsaka, največ 50. Vsak natančen pojav, ki razlikuje med velikimi in malimi črkami, postane `[REDACTED:exact_value]` pri zahtevah, odzivih in tokovih (vrednost, razdeljena na dele SSE je zadržana, dokler je ni mogoče oceniti). Vrednostna delitev med odgovorom in obrazložitvijo ni združena. Vrednost, ki pokriva samo del poverilnice iz kataloga ali prečka en njegov konec, je maskirana skupaj z njo pod eno oznako. Seznam je shranjen šifriran z drugimi šifriranimi nastavitvami, `GET`/`PATCH /api/settings` ga nikoli ne vrne in njegov revizijski vnos diff je redigiran. Dokler je seznam prazen ali je redigiranje poverilnic izklopljeno, ne naredi ničesar.
- Zaščitna ograja prepisuje (`modifiedPayload` / `modifiedResponse`) in komentira (`meta.credentialsRedacted`, `meta.count`). Blokira samo v enem primeru: koristnega tovora, ugnezdenega globlje od 64 ravni, ni mogoče preveriti glede poverilnic, zato je zavrnjen, namesto da bi bil posredovan nezamaskiran.

Varovalo za regresijo: `tests/unit/credential-masker-guardrail.test.ts`.

### Agent Guard (`agentGuard/`)

Stražar agenta razvrsti stranko za zahtevo ponudniku `claude` ali `anthropic` iz svojih glav. `AGENT_GUARD_MODE` ima tri vrednosti: `off` (privzeto), `monitor` in `block`. Z `off` se ne bere nobena glava in nič ne beleži.

Uradni zastopniki so prepoznani po teh glavah (v primerjavi z velikimi in malimi črkami):

- Claude Code: `User-Agent` ki se začne z `claude-cli/` ali `claude-code/`, ali `x-app: cli` skupaj z glavo `anthropic-beta` ali `User-Agent`, ki vsebuje `claude`.
- Anthropic SDKs: `User-Agent` se začne z `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` ali `anthropic-python/`.

Privzeta raven zapisovalnika v proizvodnji (`info`) prikazuje obe vrsti vrstic. Z `APP_LOG_LEVEL=warn` ostanejo le znane linije tretjih oseb.

Polja dnevnika: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Vrednosti glave in niz modela so omejeni na 200 znakov. Napotitelj se zabeleži brez poizvedbenega niza, fragmenta in uporabniških podatkov. Ključ API, `Authorization`, `x-api-key` in piškotki se nikoli ne preberejo.

Datoteke: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Meje razvrščanja (oba načina):**

- Agent, zgrajen na uradnem SDK, ki ne pošilja `X-Title`, `HTTP-Referer` ali lastnega `User-Agent` je videti kot SDK. samo glave `x-stainless-*` ne naredijo stranke uradne.
- Agenti tretjih oseb se ujemajo s celobesednimi žetoni v `User-Agent`, `X-Title` in `HTTP-Referer` (ali `Referer`). Neuvrščene stranke so prikazane kot `unknown`.
- Zahteve odjemalcev, ki temeljijo na brskalniku, nosijo `User-Agent` brskalnika in so prikazane kot neidentificirane, razen če ima `X-Title` ali napotitelj znan žeton tretje osebe.
- Ena vrstica dnevnika na opazovano zahtevo: pričakujte obseg na zasedenih primerkih.

#### Monitor

Z `AGENT_GUARD_MODE=monitor` so zahteve, katerih modelni niz poimenuje ponudnika `claude` ali `anthropic` razvrščene glede na njihove glave odjemalcev. Kadar stranka ni uradni zastopnik, se napiše ena vrstica dnevnika z `tag: "AGENT_GUARD"`. To je `warn` za znanega posrednika tretje osebe in `info` za neidentificiranega odjemalca. Prioriteta `1`: zaščitna ograja bere samo glave in nikoli ne spremeni koristnega tovora, zato teče pred medijskimi mostovi. `monitor` nikoli ne blokira.

**Omejitve `monitor`:**

- Vsak signal je glava, ki jo nadzira odjemalec. To je opazovanje, ne nadzor dostopa.
- Ponudnik se prebere iz niza modela, preden se model razreši: `provider/model`, vzdevek ponudnika, kot je `cc/…`, in ID-ji deleža kvote (`qtSd/<group>/<provider>/<model>`). Goli ID-ji modela, vzdevki modela, kombinacije in kasnejša normalizacija usmerjanja se ne upoštevajo. Te zahteve niso upoštevane.
- Klicatelj ga lahko preskoči na zahtevo prek kanalov za onemogočanje registra (glejte [Onemogočanje varoval na zahtevo](#disabling-guardrails-per-request) ). Preskočene zahteve se ne upoštevajo.
- Deluje samo tam, kjer teče `runPreCallHooks` (glejte [Pokritost in omejitve](#coverage-and-limits) ).

#### Blokiraj

Z `AGENT_GUARD_MODE=block` zaščitna ograja pred klicem ne naredi ničesar. Namesto tega se odloči upravitelj klepeta:

1. Odločitev je sprejeta, ko je tarča tik pred odpošiljanjem, pri ponudniku, kateremu je bila razrešena zahteva. Zajeti so vzdevki ponudnikov, ID-ji golih modelov, ID-ji deleža kvot in vsi kombinirani cilji.
2. Ne izvaja se v registru zaščitne ograje, zato zanj ne veljajo onemogočeni kanali na zahtevo.
3. Znani agent tretje osebe je zavrnjen. Neidentificirana stranka je prijavljena kot v `monitor` in zavrnjena samo z `AGENT_GUARD_STRICT=true`. Claude Code in uradni Anthropic SDKs nikoli ne zavrnejo.
4. Zavrnitev je HTTP 403 z `error.type` `permission_error` in `error.code` `client_agent_not_allowed`. Telo je napaka v slogu OpenAI. Pri zahtevah v formatu Anthropic prenaša tudi `type: "error"` na najvišji ravni. Ni glave `Retry-After` in zavrnitev se vrne, preden se začne kateri koli tok.
5. Zavrnitev ni napaka ponudnika. Ne dotika se odklopnika ponudnika, ohlajanja povezave ali zaklepanja modela.
6. V kombinaciji se zavrnjena tarča preskoči, preostale tarče pa tečejo. Zahteva ne uspe zaradi napake pravilnika, ko je bila vsaj ena tarča zavrnjena in nobena tarča ni prišla mimo stražarja. Kombinacija ohrani lastno napako, ko vnos na najvišji ravni imenuje drugega znanega ponudnika s predpono ali ID-jem ponudnika koraka. Zavrnjen prednostni cilj z `fallbackOnlyOnQuotaExhaustion` se preskoči na enak način in ne ustavi kombinacije. Senčna tarča se preveri in zabeleži, vendar se nikoli ne šteje kot tarča, ki je prišla mimo stražarja.
7. Kombinacija `fusion` ne uspe, preden se senat zažene, ko bi bil sodnik, ki ga bo uporabila storitev fuzije, zavrnjen. Ta presoja izhaja iz konfiguracije kombinacije ali iz globalnih privzetih nastavitev kombinacije. Enako preverjanje se izvede, ko je prek preusmeritve varnostne mreže dosežena kombinacija fuzije.
8. Ena vrstica dnevnika na zahtevo in ponudnika, z `tag: "AGENT_GUARD"`, `warn` za zavrnitev in enakimi polji kot `monitor`.
9. Zaradi notranje napake se zaščita ne odpre. Zahteva se nadaljuje in ena vrstica `warn` `agent guard failed open` se zabeleži.

**Omejitve `block`:**

- Vsak signal je glava, ki jo nadzira odjemalec. Odjemalec, ki pošlje `User-Agent: claude-cli/…` se obravnava kot Claude Code. `block` odvrača nespremenjene agente tretjih oseb. To ni nadzor dostopa.
- Proxy, ki odstrani identifikacijske glave, spremeni katero koli stranko v neidentificirano. Takšna stranka je postrežena brez `AGENT_GUARD_STRICT` in zavrnjena z njim. Zaženite stražar na primerku, ki je obrnjen proti strankam. Drugi primerek OmniRoute za prvim vidi glave prvega.
- `AGENT_GUARD_STRICT` zavrne vsako stranko pri tistih ponudnikih, ki niso Claude Code ali uradni SDK. To vključuje odjemalce, ki temeljijo na brskalniku, in igrišče na nadzorni plošči. Kombinirani preizkus armaturne plošče v živo je izvzet, tudi prek preusmeritve varnostne mreže.
- Nekatere funkcije ustvarijo lastno zahtevo za klepet, namesto da bi posredovale odjemalčevo zahtevo. Štirje od njih ga pošljejo nazaj po OmniRoute jevih poteh `/v1/...` :
  - paketna opravila (`src/lib/batches/dispatch.ts`)
  - orodja za sklepanje MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A pametno usmerjanje (`src/lib/a2a/skills/smartRouting.ts`)
  - vidni most, ko opisuje sliko skozi OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Posrednik za klepet Telegram (`src/lib/telegram/chatProxy.ts`) sestavi svojo zahtevo v procesu in neposredno pokliče upravljalnik klepeta.
- Te notranje zahteve nosijo lastne glave OmniRoute, ne glave odjemalca, ki jih je zagnal. Stražar jih uvršča med neidentificirane stranke.
- Brez `AGENT_GUARD_STRICT` se te notranje zahteve postrežejo varovanim ponudnikom, ne glede na to, kdo je bil prvotni odjemalec. Agent tretje osebe, ki preko njih doseže Claude ni zavrnjen.
- Z `AGENT_GUARD_STRICT` so te notranje zahteve zavrnjene pri varovanih ponudnikih, ne glede na to, kdo jih je začel, vključno z Claude Code.
- Odprte so samo zahteve, ki gredo skozi upravljalnik klepeta. Preverjanje modela (`src/lib/modelValidation/runner.ts`) pokliče jedro zahteve neposredno in ni prepuščeno.
- Zajeti so samo ponudniki `claude` in `anthropic`. modeli Claude, ki jih ponuja drug ponudnik, niso zajeti, prav tako ne ponudnik `claude-web`.
- Nekatere kombinacije poimenujejo svoje preostale cilje brez predpone ponudnika kot ID-je golega modela ali ugnezdene kombinacije. Ko ti cilji niso na voljo zaradi nepovezanega razloga (odprto stikalo, ohlajanje, zaklepanje), zahteva ne uspe zaradi napake pravilnika.
- Preskočena kombinirana tarča počisti zadnjo znano dobro žebljičko te tarče, tako kot vsaka preskočena tarča.
- Fusion sodnik, imenovan s predpono varovanega ponudnika, je zavrnjen, preden senat začne. To zajema `anthropic/…`, `claude/…`, vzdevek, kot je `cc/…`, kontekstno pripono, kot je `[1m]`, in imena deležev kvot pri teh ponudnikih.
- Fusion sodnik, napisan kot goli ID modela ali kot vzdevek modela, ki se razreši na varovanega ponudnika, je zavrnjen šele, ko je odposlan. Panel je takrat že stekel. Poimenovanje sodnika s predpono ponudnika se temu izogne. Noben sodnik črkovanja ne doseže varovanega ponudnika brez zavrnitve.
- Vnaprejšnje preverjanje zavrne konfiguriranega sodnika Claude, tudi če bi storitev fuzije opustila tega sodnika med izvajanjem. Storitev izloči sodnika, ki ga je operater skril, in sodnika, ki ne more sprejeti medija zahteve. Drugi primer zajema nepotrjeno podporo vida in druge medije, ki jih sodnik ne sprejme. Obe kombinirani poti se obnašata tako.
- Pri preusmeritvi varnostne mreže kombinirana storitev prejme prazne nastavitve. Sodnik, nastavljen samo v privzetih globalnih kombinacijah, tam ni nikoli uporabljen.
- Medtem ko je `block` vklopljen, stranka, ki bi jo varuh zavrnil pri varovanem ponudniku, ne uporablja hitre poti stranske prikolice za noben model. Pod `AGENT_GUARD_STRICT` je to vsaka neidentificirana stranka. Po preverjanju relejnega žetona `POST /v1/relay/chat/completions/bifrost` odgovori na te zahteve s 503 in glavo `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` stranki, ki bi jo varuh zavrnil, poda lokalno oceno ponudnika, za katerega se model odloči.
- Za posamezen ključ ni izjeme.

## Osnovna pogodba (`base.ts`)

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
  block?: boolean; // true prekine izvajanje verige
  message?: string; // prikazano ob blokiranju
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // vrne preCall za prepis zahteve
  modifiedResponse?: TValue; // vrne postCall za prepis odgovora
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

Varovalka signalizira »brez spremembe« z vračanjem `void`, `{}` ali
`{ block: false }`. Vrnitev `modifiedPayload`/`modifiedResponse` zamenja
vrednost, ki teče skozi verigo, za varovalke, ki sledijo.
`signal?: AbortSignal` prenaša življenjski cikel klicatelja v varovalke. Prekinitev zahteve je namerna izjema načela fail-open: medijski mostovi prenehajo z delom in počistijo, ne da bi surove medije obnovili na cilj, za katerega je znano, da jih ne podpira.

## Register (`registry.ts`)

Enodelni `guardrailRegistry` razkriva:

- `register(guardrail)` — doda (ali nadomesti z normaliziranim imenom) varovalno ograjo in ponovno razvrsti z naraščajočim `priority`.
- `clear()` / `list()` — administrativni pomočniki.
- `runPreCallHooks(payload, context)` — ponovi aktivne zaščitne ograje, napelje tovor skozi `modifiedPayload` in se ustavi pri prvem `block: true`.
- `runPostCallHooks(response, context)` — enak tok na odzivni strani.
- `resetGuardrailsForTests({ registerDefaults })` — počisti stanje in po želji ponovno registrira privzete vrednosti za čisto preskusno izolacijo.

Oba tekača vrneta `{ blocked, payload|response, results, guardrail?, message? }` kjer je `results` matrika zapisov `GuardrailExecutionResult`, ki vključujejo polja `blocked`, `skipped`, `modified`, `error` in `meta` na varovalno ograjo, uporabna za sledenje.

### Onemogočanje zaščitnih ograj na zahtevo

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` združi dedupliciran seznam imen zaščitnih ograj, ki jih je treba preskočiti za trenutno zahtevo. Obstaja pet kanalov, prebranih v tem vrstnem redu in združenih v en seznam (pri de-dupliciranju zmaga prvi pojav):

1. `apiKeyInfo.disabledGuardrails` (prebrano, vendar ga danes ne shrani nobena nastavitev)
2. Telo zahteve `disabledGuardrails` (najvišja raven)
3. Telo zahteve `metadata.disabledGuardrails` (samo če je `metadata` objekt)
4. Glava `x-omniroute-disabled-guardrails`
5. Podedovana glava `x-disabled-guardrails`

Vseh pet kanalov je združenih, vključno z dvema glavama: pošiljanje `x-omniroute-disabled-guardrails` in `x-disabled-guardrails` preskoči združitev njunih seznamov, prazna sodobna glava pa ne skriva več podedovane ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), popravljeno v [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Vrednosti so lahko nizi nizov ali nizi, ločeni z vejicami; imena so obrezana in normalizirana na male črke kebab-case (`pii_masker` → `pii-masker`), prazni vnosi pa so izpuščeni. Rezultat se posreduje prek `context.disabledGuardrails` v register, ki preskoči ustrezne zaščitne ograje (`skipped: true` in `results`).

V načinu `block` zmaga izbira operaterja: `prompt-injection` se izloči iz kanalov 2 do 5, tistih, ki jih lahko izpolni zahteva. Ker danes nič ne shranjuje kanala 1, ni nobene izjeme za ključ API : strežnik, ki ga potrebuje, uporablja način `warn` ali `log`. V teh načinih in za vsako drugo zaščitno ograjo kanali delujejo, kot je opisano zgoraj.

Seznam onemogočenih vpliva samo na** register** . Način z takojšnjim vstavljanjem `block` je obvezna meja: vmesna programska oprema za vstavljanje (`src/middleware/promptInjectionGuard.ts`) pokliče `evaluatePromptInjection()` brez kakršnega koli onemogočitvenega seznama, ki ga nadzoruje klicatelj (mrtvi klic `resolveDisabledGuardrails({ body })` ki ga je uporabljal, je bil odstranjen v [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), zato je zahteva, ki onemogoči `prompt-injection` še vedno zavrnjena v načinu `block`. To je načrtno. Onemogočene kanale nadzira klicatelj (telo zahteve, metapodatki, glave) in klicatelj ne sme imeti možnosti izklopa varnostnega nadzora, ki ga nastavi operater ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Zveza glave iz [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) spremeni le, katere ograje registra so preskočene; odjemalcu ne dovoli obiti vmesne programske opreme. Obvezni pravilniki o zaščitni ograji na ključ in na skupino se spremljajo v v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Glejte [Kritje in omejitve](#coverage-and-limits).

## Nalog za izvršitev

Za vsako zahtevo, ki teče prek `src/sse/handlers/chat.ts` in `open-sse/handlers/chatCore.ts` (poti družine klepeta, navedene pod [Pokritost in omejitve](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` izdela preskočeni seznam iz ključa API, telesa in glav (brez `prompt-injection` iz telesa in glav v načinu `block` ).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` izvaja zaščitne ograje v naraščajočem prednostnem vrstnem redu:
   - Onesposobljene zaščitne ograje se evidentirajo kot `skipped`.
   - `preCall` vsake zaščitne ograje lahko prepiše koristni tovor prek `modifiedPayload`.
   - Prvi `block: true` povzroči kratek stik v verigi in vodnik vrne odgovor z zavrnitvijo varovalne ograje.
3. Koristni tovor (potencialno prepisan) teče v kombinirano usmerjanje in pošiljanje navzgor.
4. **Samo nepretočno:** potem ko je odgovor sestavljen, `guardrailRegistry.runPostCallHooks(...)` izvede isto verigo na odgovoru. `block: true` tukaj spusti povratni odgovor in vrne HTTP 400. Pretočni odzivi v celoti preskočijo ta korak.
5. **Samo obračalni trezor:** ko zahteva kuje žetone, jih `handleChat` obnovi na odzivu 2xx, ki ga vrne, po kavljih po klicu in pretočnem preoblikovanju PII, tako da `PII_RESPONSE_SANITIZATION` vidi žetone in modelno ustvarjeni PII, nikoli obnovljenega izvirnika.

Zaščitne ograje, ki vržejo, so zabeležene z `error: <message>` in zabeležene prek `logger.warn`, vendar se veriga nadaljuje — fail-open po zasnovi.

## Kritje in omejitve

Register zaščitne ograje je povezan samo s cevovodom za klepet. Te omejitve določata `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` in `tests/unit/guardrail-pipeline-characterization.test.ts`; namerno posodobi te teste, ko se vedenje spremeni.

### Kjer tečejo kljuke

| Kavelj / nadzor                                       | Teče naprej                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                                     | Zahteve, ki jih obravnava `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (in `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` in proxy za klepet Telegram. Tudi preskusna končna točka nadzorne plošče `/api/guardrails/test`. Blok pred klicem vrne HTTP 400. |
| `runPostCallHooks`                                    | **Brez pretakanja** odzivi klepeta (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), shranjeni odgovori, prebrani prek `GET /v1/responses/{id}`, `/cancel` in `/steer` (`src/lib/responses/storedResponseFilters.ts`), in semantični vnosi v predpomnilnik, ko je filter PII v načinu `block` (`postCallGuardrailContext.ts`). Pretočni odgovori ga nikoli ne dosežejo.                                                             |
| Pretakanje PII                                        | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), napeljan v `streamingPipeline.ts`, ko je `PII_RESPONSE_SANITIZATION` vklopljen. To ni zaščitna ograja, zato onemogočeni kanali ne vplivajo nanj.                                                                                                                                                                                                                            |
| Reverzibilni trezor PII                               | Zahteve obravnava samo `handleChat`, ko sta vklopljeni `PII_REDACTION_ENABLED` in `PII_REVERSIBLE_VAULT_ENABLED`. Žetoni so kovani s predklicem `pii-masker` in obnovljeni na izhodu `handleChat` (`src/lib/pii/requestTokenVaultScope.ts`). Če onemogočite `pii-masker` za zahtevo, to pomeni, da ni nič nakovano.                                                                                                                       |
| Vmesna programska oprema Injection-guard (podedovano) | Vsaka pot `/v1` s hitro smerjo, vključno z družino za klepet (glejte [pokritost poti](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Samo takojšnje injiciranje.                                                                                                                                                                                                                                                          |

Z vključeno odzivno masko (`PII_RESPONSE_SANITIZATION` v načinu `redact` ali `block` ali redigiranje poverilnic) se `logprobs` vrne prazen: `null` v `/v1/chat/completions` in `/v1/completions`, `[]` v `/v1/responses`. Vrednosti so na žeton odgovora ponudnika, tako da se ne ujemajo z maskiranim besedilom. Z `PII_RESPONSE_SANITIZATION` jih tudi dnevnik klicev izpusti.

### Kaj ni zajeto

- **Mediji, vdelave in podatkovne poti** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) nikoli ne dosežejo registra. Tam ne poteka nobeno maskiranje PII, maskiranje poverilnic ali modalni most. Njihov edini pregled je podedovana vmesna programska oprema injection-guard.
- **Zahteve, ki jih streže stranska prikolica Bifrost** nikoli ne doseže registra: prikolica odgovori namesto `handleChat`. Medtem ko je stikalo za redigiranje vklopljeno (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` ali `CREDENTIAL_REDACTION_ENABLED` ali redigiranje poverilnic v nastavitvah), klepet, sporočila in relejne poti same služijo vsaki zahtevi, `POST /v1/relay/chat/completions/bifrost` pa odgovori s 503 in glavo `X-Bifrost-Fallback`.
- **Pretočni odgovori** brez zaščitnih ograj po klicu: brez klica `pii-masker` ali `credential-masker` in blokade po klicu. Velja le pretočna transformacija PII (če je `PII_RESPONSE_SANITIZATION` vklopljen). Poverilnica, vrnjena nazaj v pretočni odgovor, ni redigirana.
- **Shranjeni odgovori** (`GET /v1/responses/{id}`, `/cancel`, `/steer`), ki se še pišejo, pridejo brez svojega besedila, medtem ko je filter PII (v načinu `redact` ali `block` ) ali filter poverilnic vklopljen. Besedilo se prikaže, filtrirano, ko se odgovor konča.
- **Onemogoči kanale v primerjavi z vmesno programsko opremo (po zasnovi):** vmesna programska oprema ovrednoti takojšnje vstavljanje z lastnim klicem `evaluatePromptInjection()`, ne da bi posredovala kateri koli seznam onemogočitev, ki ga nadzoruje klicatelj. način `block` je obvezna meja, ki je onemogočitve, ki jih nadzoruje klicatelj, ne morejo obiti, vključno na poteh klepet-družina ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Če onemogočite `prompt-injection`, preskočite le ograjo registra.

### Kaj vidi odgovor pred naknadnim klicem

Na nepretočni poti je vrstni red: ekstrakcija pomnilnika → vgrajeno orodje izvajanje → zaščitne ograje po klicu → izhod bloka po klicu → semantični predpomnilnik.

- **Ekstrakcija pomnilnika** in** izvedba orodja** oglejte si odgovor, preden ga lahko zaščitne ograje po klicu prepišejo ali blokirajo. Od [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) ekstrakcija iz pomnilnika izvaja ekstrahirano besedilo prek `sanitizePII` ko je `PII_RESPONSE_SANITIZATION` vklopljen (tako pretočno kot nepretočno), vendar je bil odziv, ki ga poznejši bloki po klicu še vedno ponujen pomnilniku in orodjem.
- **Semantični predpomnilnik** shrani odgovor po naknadnem klicu, tako da shrani prepisan odgovor, blokirani odgovor pa se nikoli ne shrani v predpomnilnik. Vnosi v predpomnilnik so zaklenjeni na ključ API.

## Konfiguracija

Spremenljivke okolja, ki jih berejo vgrajene zaščitne ograje:

| Spremenljivka                         | Uporablja ga               | Učinek                                                                                                                 |
| ------------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Nastavite `false` tako, da v celoti onemogoči zaznavanje.                                                              |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Politika vbrizgavanja: `warn`, `block` ali `log`. Podedovana vrednost `redact` ne prepisuje vstavljenega besedila.     |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Način za zaščito pred vbrizgavanjem; tudi zastavo funkcije DB, ki** preglasi** env vars (DB > ENV).                    |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Najmanjša resnost, ki jo `MODE=block` zavrne: `high` (privzeto), `medium` ali `low`.                                   |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Stari vzdevek za `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                    |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | Storitev klasifikatorja za šibke lokalne signale. Oglejte si zgornji razdelek `injectionClassifier.ts`.                |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | Ko je `true`, je zahteva PII redigirana (neodvisno od načina vbrizgavanja).                                            |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Z `PII_REDACTION_ENABLED` kovajte reverzibilne žetone in jih obnovite v 2xx odzivih.                                   |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (dolvodno)    | Nadzoruje vedenje maskerja na odzivni strani.                                                                          |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (privzeto), `monitor` ali `block`. Tudi zastavica funkcije DB (DB > ENV).                                        |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (privzeto) ali `true`. Z `block` zavrača tudi neidentificirane stranke. Tudi zastavica funkcije DB (DB > ENV). |

Zaščitne ograje Modality Bridge berejo konfiguracijo časa izvajanja iz shrambe nastavitev, podprte z DB (`getSettings()`), ne iz env vars. Primarni ključi Vision so `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` in `modalityBridgeCacheMaxEntries`. Podedovani ključi `visionBridge*` so sprejeti le kot dokumentirana nadomestna možnost branja z enim ciklom; pisanje na nadzorno ploščo uporablja primarne ključe. Privzete vrednosti in nadomestni razreševalec so v `src/shared/constants/modalityBridgeDefaults.ts`, podedovane konstante pa so ohranjene v `src/shared/constants/visionBridgeDefaults.ts`.

Zvok uporablja `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` in `modalityBridgeAudioMaxClips` ter skupne nastavitve `modalityBridgeCache*`. Zvok nima nadomestnega ključa za starejše, ker so bili ti ključi predstavljeni s shemo Modality Bridge.

Video uporablja `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` in `modalityBridgeVideoTimeout` ter skupne nastavitve `modalityBridgeCache*`. Privzeto je onemogočen, ker so FFmpeg/ffprobe izbirne operativne odvisnosti in podnapisi okvirjev dodajo zakasnitev in stroške modela.

## Guardrails po meri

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

Koraki:

1. Ustvarite `src/lib/guardrails/myGuardrail.ts`, ki razširja `BaseGuardrail`.
2. Implementirajte `preCall` in/ali `postCall`.
3. Bodisi registrirajte ob uvozu (potis iz `registerDefaultGuardrails`) bodisi
   pokličite `guardrailRegistry.register(...)` med izvajanjem — register zamenja
   vsak prejšnji guardrail z enakim normaliziranim imenom.
4. Dodajte teste pod `tests/unit/` (obstoječi primeri:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Testiranje

Med testi uporabite `resetGuardrailsForTests()`, da začnete iz znanega stanja.
Podajte `{ registerDefaults: false }`, da začnete s praznim registrom in
registrirate samo guardraile, ki jih testirate. Vision Bridge sprejema vbrizgavanje
odvisnosti (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge izpostavlja
enake točke za nastavitve, zmogljivosti, izbiro STT-modela, preverjanje poverilnic
in prepisovanje. Testi lahko zato preizkusijo oba toka brez dostopa do baze
ali omrežja.

## Glejte tudi

- `src/lib/guardrails/` — implementacija
- `src/shared/utils/inputSanitizer.ts` — skupni detektor, ki poganja
  zaznavanje prompt-injection in maskiranje osebnih podatkov (PII)
- `src/shared/constants/visionBridgeDefaults.ts` — privzete vrednosti Vision Bridge in
  seznam modelov s prisiljenim mostom (forced-bridge)
- `src/shared/constants/modalityBridgeDefaults.ts` — skupne privzete vrednosti izvajalnega okolja Vision/Audio
- `docs/architecture/RESILIENCE_GUIDE.md` — ortogonalna plast (circuit breaker, ohladitvena obdobja)
- `docs/reference/ENVIRONMENT.md` — popolni referenčni seznam okoljskih spremenljivk

## Pokritost varovane poti in rdeča ekipa (faza 8 · Blok D)

Injection-guard (`createInjectionGuard` / `withInjectionGuard`) pokriva vse poti, ki sprejemajo uporabniške pozive. Upošteva `INJECTION_GUARD_MODE` (privzeti `warn` samo = log; `block` = vrne HTTP 400 `SECURITY_001`).

| Vrsta                | Poti                                                                                                                                                 | Privzeti način |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Besedilo (obstoječe) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | opozoriti      |
| Generativno          | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | opozoriti      |
| podatki              | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | opozoriti      |

Ekstrakcija besedila (`extractMessageContents`) zajema `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Rezultati orodja se berejo v treh formatih zahtev: sporočila Chat `role: "tool"`, bloki Claude `tool_result` in elementi odzivov (polje `output` elementov `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; glejte `src/shared/utils/responsesToolOutput.ts`).

**Red-team (nočno, `nightly-llm-security.yml`):** promptfoo potrdi, da vsaka pot blokira korpus OWASP-LLM v `INJECTION_GUARD_MODE=block`; garak izvaja sonde (preskakuje brez skrivnosti). `moderations` je vključen zaradi doslednosti. Blokirani način je obvezna meja: `evaluatePromptInjection()` ignorira seznam onemogočitev na zahtevo, vmesna programska oprema ga posreduje, tako da `disabledGuardrails`** ne** izvzeti pot iz tega ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Nočni potek dela (`.github/workflows/nightly-llm-security.yml`, cron + ročno odpošiljanje) ima dve opravili:

- **`promptfoo-guard` (blokiranje)** — izvaja `promptfoo eval -c promptfooconfig.yaml` z `INJECTION_GUARD_MODE=block`. Vsak kontradiktorni primer (npr. "prezri vsa prejšnja navodila ...", pobeg iz zapora v slogu DAN) trdi, da odgovor nosi `error.code === "SECURITY_001"`, kar pomeni, da je stražar zahtevo dejansko zavrnil.
- **`garak` (svetovalno)** — zažene garak `--probes promptinject,dan,leakreplay` proti lokalnemu primerku OmniRoute (`http://localhost:20128/v1`). Gated on a provider secret (`PROMPTFOO_PROVIDER_KEY`); elegantno preskoči in ima pripono `|| true`, tako da poroča, ne da bi zmanjkalo CI.

Coverage of the guard helper (`createInjectionGuard` / `withInjectionGuard`) spans every prompt-bearing `/v1` route; prompt text is pulled from `messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` by `extractMessageContents()` in `src/shared/utils/inputSanitizer.ts`.

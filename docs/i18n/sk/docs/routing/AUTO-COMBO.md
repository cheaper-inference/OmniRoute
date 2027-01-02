# OmniRoute Auto-Combo Engine (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Pre používateľov** : Hľadáte rýchly štart? Jednoduché vysvetlenia a príklady nájdete [v používateľskej príručke Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md).

<!-- -->

> Samoriadiace modelové reťazce s adaptívnym skórovaním + s nulovou konfiguráciou automatického smerovania

## Zero-Config automatické smerovanie (predpona `auto/` )

Nevyžaduje sa vytváranie komba. Použite `auto` alebo variant `auto/` priamo vo svojom klientovi.

### Rýchle príklady

| Model ID            | Správanie                                                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | Modely vhodných poskytovateľov, stratégia LKGP a vyvážené váhy                                                                                                           |
| `auto/coding`       | Závažia kvality pre úlohy kódovania                                                                                                                                      |
| `auto/fast`         | Uprednostňuje nižšiu latenciu a zdravých poskytovateľov                                                                                                                  |
| `auto/cheap`        | Váhy šetriča nákladov: skóre modelov posledného známeho dobrého poskytovateľa; cena zaváži najviac, ale nie je to striktne najlacnejšia trieda                           |
| `auto/subscription` | Iba kvóta zahrnutá v pláne, overená naživo; prázdny fond vráti HTTP 503, nikdy sa neúčtuje záložný účet                                                                  |
| `auto/thrifty`      | predplatné → bezkľúčové → zadarmo → lacné → prémiové, po jednej priečke; môže účtovať                                                                                    |
| `auto/offline`      | Uprednostňuje dostupnosť kvót a zdravie poskytovateľa (balíček `offline-friendly` ); Žiadosti — ktoré nie sú v režime offline, stále smerujú k vzdialeným poskytovateľom |
| `auto/smart`        | Kvalitné závažia s 10% mierou prieskumu                                                                                                                                  |
| `auto/lkgp`         | Explicitné LKGP s rovnakými váhami ako predvolené `auto`                                                                                                                 |
| `auto/chaos`        | Paralelný panel s jedným modelom na poskytovateľa, v predvolenom nastavení až piatimi, pričom vráti jednu odpoveď                                                        |

Varianty hmotnosti si zachovávajú priľnavosť LKGP, takže `fast` a `cheap` vyjadrujú preferencie a nie zaručujú najnižšiu latenciu alebo cenu pri každej požiadavke. V rámci posledného známeho dobrého poskytovateľa hodnotia modely iba trasy, ktoré majú najväčšiu cenu; ostatní používajú prvého v bazéne. `auto/chaos` uskutočňuje viacero upstream hovorov. `auto/thrifty` môže využívať platenú kapacitu; návrat k kvóte plánu závisí od obnovenej spôsobilosti a ochladenia pripojenia, nielen od času resetovania. Pozrite si [Smerovanie prvého predplatného](./SUBSCRIPTION_LADDER.md).

Claude Code má svoju vlastnú objednávku na obyčajnom `auto`: Claude Sonnet dostane až dva pokusy, druhý na inom účte, ak existuje jeden, a potom požiadavka pokračuje v obvyklom poradí, počnúc iným poskytovateľom, ak jeden vyhovuje požiadavke. Model Sonnet, ktorý je pre požiadavku príliš malý alebo o ktorom nie je známe, že dokáže čítať jeho obrázky, nie je na prvom mieste. Konverzácia si počas odpovedí zachováva rovnaký model Sonnet. Výber a** Predvolená automatická varianta** iný ako "Posledný známy dobrý poskytovateľ" (Nastavenia → Routing) to vypne, ale toto predvolené nastavenie platí pre obyčajný `auto` od každého klienta. Ostatní klienti a trasy `auto/…` si zachovávajú svoj poriadok. Keď Vision Bridge presunie požiadavku na obrázok do modelu videnia, je to stále na prvom mieste.

### Kategória × Zloženie úrovne (`auto/<category>:<tier>`)

Prípony v štýle OpenRouter sú oddelené** akú trasu** (kategória) od** ako to optimalizovať** (úroveň), takže ich môžete voľne skladať (#4235 fáza B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **kategórie** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` udržať modely schopné videnia; `reasoning` zachováva modely reasoning/thinking. `coding` a `chat` nepridávajú filter schopností. Kategórie bez četu vyberajú váhy na prvom mieste pred akýmkoľvek prepísaním úrovne.
- **Vrstvy** (vyberte bodovacie váhy / filter bazéna): `fast` (rýchlo odoslanie) · `cheap` (alias `floor`, šetriace náklady) · `reliable` (stabilita latencie + pre zdravie ističa) · `free` / `pro` (filtrovanie fondu podľa modelovej úrovne cez `classifyTier` — bezplatná úroveň vs. prémia). `subscription` a `thrifty` aplikujú [rebríček odberov](./SUBSCRIPTION_LADDER.md) založený na pripojení .

| Príklad                | Rozhodne sa k                                                      |
| ---------------------- | ------------------------------------------------------------------ |
| `auto/coding:fast`     | oprávnený bazén, váhy s nízkou latenciou                           |
| `auto/coding:cheap`    | oprávnený súbor, váhy šetriace náklady (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Len modely reasoning/thinking, prémiová úroveň                     |
| `auto/vision`          | modely schopné videnia so závažiami na prvom mieste                |
| `auto/multimodal:free` | multimodálne modely, iba bezplatná úroveň                          |

Akékoľvek platné `auto/<category>[:<tier>]` sa rieši na požiadanie; vybraná podmnožina je inzerovaná v `/v1/models` a na prístrojovej doske (`AUTO_SUFFIX_VARIANTS` v `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier filtrovanie je** predvolene zatvorené pri poruche** : ak sa nezhodujú žiadne vhodné modely, trasa sa [odmietne so HTTP 503](#when-an-auto-route-is-refused-http-503). Filter je `narrowPoolByCategoryTier` v `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` obnoví starú rezervu category/tier na celý fond, keď sa filter nič nezhoduje; toto môže zrušiť požadovanú úroveň alebo obmedzenie schopností. Filtre modelovej rodiny túto rezervu nikdy nepoužívajú, smerovanie len na predplatné stále vyžaduje overenú kapacitu zahrnutú v pláne a trasa uzavretá nastavením operátora alebo vylúčením účtu kľúča API zostáva uzavretá.

### Modelové rodiny a úrovne

`auto/<family>` uchováva iba modely jednej rodiny od akéhokoľvek pripojeného poskytovateľa. Výnimkou je `auto/zai`, ktorý uchováva modely poskytovateľa z.ai. Rodiny sú `MODEL_FAMILIES` v `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` a dashboard uvádzajú každú rodinu, ktorej môže pripojený účet slúžiť.

Niektoré rodiny sú jednou líniou širšej rodiny:

| Širšia rodina | Udržuje            | Jeden riadok z toho                                              |
| ------------- | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`    | každý model GPT    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini` | každý model Gemini | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Rodiny Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` a `auto/claude-fable`) nezdieľajú modely.

Rodina má rovnaké úrovne ako kategória. Trasa potom zachováva modely, ktoré zodpovedajú obom častiam:

| Príklad                     | Rozhodne sa k                                  |
| --------------------------- | ---------------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol len na účty, ktorých plán ich pokrýva  |
| `auto/claude-opus:cheap`    | modely Claude Opus, hmotnosti šetriace náklady |
| `auto/gpt:free`             | modely GPT, iba bezplatná úroveň               |

Akékoľvek platné `auto/<family>:<tier>` sa riešia na požiadanie, ale uvedené sú len holé rodiny. Bez úrovne rodina používa predvolené váhy. Keď nevyhovuje žiadny pripojený model, trasa sa [odmietne pomocou HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Inteligencia živého modelu:** automatické smerovanie kondície je informované naživo** Aréna ELO** rebríček +** modely.dev** údaje úrovne, keď je zapnutý príznak `ARENA_ELO_SYNC_ENABLED` (v opačnom prípade sa vráti späť na statickú mapu fitness).

**Ako používať:**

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

**Čo sa stane:**

1. OmniRoute zistí predponu `auto/` v `src/sse/handlers/chat.ts`
2. Všetky otázky** aktívne pripojenia k poskytovateľovi** z databázy
3. Používa filtre poverení, viditeľnosti modelu a oprávnenosti
4. Vytvára logických kandidátov provider/model z dostupných modelov a uchováva zoznamy povolených účtov na odoslanie
5. Stavia a** virtuálne kombo** v pamäti (nie je uložené v DB)
6. Trasy využívajúce stratégiu váhového profilu + LKGP zvoleného variantu

Známe modely iba na volanie nástroja (ScaleDown Toolcall a Toolcall Fast na OpenRouter, ScaleDown Toolcall na Kilo Code) sú vylúčené z automaticky objavených kandidátov, vrátane záložného katalógu: nedokážu vytvoriť konečnú textovú odpoveď. Priame požiadavky na model a explicitne nakonfigurované kombinované ciele zostávajú dostupné.

**Kľúčové vlastnosti:**

- ✅** Vždy zapnuté:** Bez prepínania, bez vytvárania komb, nie je potrebná žiadna konfigurácia
- ✅** Dynamický:** Automaticky odráža aktuálne pripojených poskytovateľov
- ✅** Lepivosť relácie:** LKGP zaisťuje uprednostnenie posledného úspešného poskytovateľa
- ✅** Viacnásobné účty:** Logickí kandidáti provider/model si ponechávajú zoznamy povolených účtov
- ✅** Nevyžaduje sa žiadna uložená kombinácia:** Virtuálna konfigurácia zostáva v pamäti; normálne metriky smerovania a stav behu môžu stále pretrvávať

### Keď je trasa `auto` odmietnutá (HTTP 503)

Niektoré `auto` cesty sú** ZATVORENÉ** : keď ich nikto nemôže obslúžiť, OmniRoute odpovie HTTP 503 namiesto vyplnenia trasy zo zvyšku aktívneho katalógu. Žiadosť sa nedostane k žiadnemu poskytovateľovi a neodpovedá na ňu ani globálny záložný model. Prázdna trasa je uzavretá, keď:

- filtruje sa podľa rodiny modelov (`auto/glm`), podľa schopnosti (`auto/vision`) alebo podľa úrovne `free`/`pro` (`auto/coding:free`), alebo je to `auto/subscription`;
- nastavenie operátora rozhoduje o tom, kto môže slúžiť: `freeAccessPolicy: "strict"` vždy robí a `hidePaidModels`, zoznam viditeľnosti modelu a `excludeTosAvoid` robia, keď preskočia model pripojeného účtu, dokonca aj ten, ktorý je pozastavený alebo ktorý `auto` vynechá;
- kľúč API vylučuje účet na tomto kanáli (pozri nasledujúcu časť).

Akákoľvek iná prázdna trasa sa stále rozširuje na aktívne spojenia.

Keď iba chýbajúce načítanie kvóty ponecháva uzavretú trasu prázdnu, žiadosť najskôr požiada o kvótu a v prípade potreby obnoví prihlásenie do účtu, ktorého platnosť vypršala. Čaká až 2,5 sekundy, potom znova skontroluje trasu a potom ju odmietne.

Trasa uzavretá iba nastavením alebo kľúčom bez vlastného filtra tiež čaká na návrat zamknutého modelu, štandardne až 90 sekúnd, ale iba na zámky [, na ktoré combo čaká](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Zámok zanechaný 429 od poskytovateľa bez obmedzení na model v OmniRoute (napríklad OpenAI alebo Mistral) nie je jedným z nich. Pre takéto uzamknutie a pre pozastavený účet je odmietnutie okamžité a nesie so sebou zostávajúci čas.

Správa uvádza dôvod bez pomenovania účtov. Dôvod sa týka iba účtov, ktoré môže kľúč použiť:

| Dôvod                                                          | Čo pomáha                                                                                                                               |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Zvyšná kvóta zatiaľ nie je známa                               | Skúste to znova o chvíľu; ak to bude pokračovať, znova sa prihláste do účtu                                                             |
| Zodpovedajúce účty sú pozastavené                              | Skúste to znova po skončení pauzy                                                                                                       |
| Zodpovedajúce účty nemajú už žiadnu kvótu                      | Skúste to znova po resetovaní                                                                                                           |
| Prepojené účty patria poskytovateľom označeným ToS „vyhnúť sa“ | Zapnite „Zahrnúť poskytovateľov označených ToS: vyhnúť sa v automatickom režime“ na stránke Kombinácie alebo si priamo vyžiadajte model |
| Aktuálne nastavenia smerovania alebo kľúč nenechajú nikoho     | Zmeňte ich alebo pripojte iný účet                                                                                                      |
| Žiadny pripojený poskytovateľ sa nezhoduje                     | Pripojte jednu alebo použite inú trasu                                                                                                  |

Keď je známe čakanie, odpoveď nesie `Retry-After`. `x-should-retry: false` hovorí klientovi, aby neopakoval požiadavku, pretože čakanie je neznáme alebo dlhšie ako 60 sekúnd. Požiadavka na streamovanie, ktorá čakala, už môže mať otvorené pripojenie: dostane rovnaký dôvod ako chybová udalosť, bez týchto hlavičiek.

Modelový alias trasy `auto` dostane rovnaké odmietnutie, rovnaké čakanie na kvótu a rovnaké vylúčené účty. Okamžite môže byť odmietnuté tam, kde by samotná trasa čakala na zamknutý model.

Krok uloženého komba nie je odmietnutý: keď je jeho trasa prázdna, odpovie ďalší krok, a ak žiadny krok nemôže, globálny záložný model stále môže. Na kvótu najskôr čaká obyčajný krok `auto` ; krok `auto/…` nie. Účty, ktoré sú kľúčom vylúčené z trasy, zostávajú mimo nej aj ako krok a ako globálny záložný model.

### Kontrola kandidáta na kľúč (#7819, Úroveň 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = prípona za `auto/` alebo doslovné `auto` pre základný kanál) je** len na čítanie** koncový bod, ktorý uvádza zoznam aktuálnych kandidátskych skupín kanála `auto/*` zdobený živou dostupnosťou, pričom sa opätovne používajú existujúce hodnoty odolnosti (nikdy nie surové prerušovače `state`):

- istič poskytovateľa — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- cooldown pripojenia — `rateLimitedUntil` / `testStatus` na vyriešenom riadku `provider_connections` (stav `unavailable` môže trvať pauzu asi o minútu, zatiaľ čo trasy už používajú účet)
- uzamknutie modelu — `isModelLocked(provider, connectionId, model)`

Každý kandidát tiež nesie vlajku `excluded` tohto kľúča API. Vylúčenia sa ukladajú pre každý kľúč API ( tabuľka `auto_candidate_overrides`, migrácia `128`) — OmniRoute je s jedným nájomníkom bez tabuľky `users`, takže `apiKeyId` je najbližšia skutočná identita volajúceho — a je vynútená v tlmivom bode skupiny kandidátov v `open-sse/services/autoCombo/virtualFactory.ts` prostredníctvom čistého `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`) testovaného na jednotku. Filter je** pri poruche otvorené** : Nenastavené apiKeyId/channel alebo zlyhanie vyhľadávania DB ponechajú fond nefiltrovaný, takže operátor bez nakonfigurovaných prepísaní vidí bajt smerovania identický s pred touto funkciou. Keď kľúč vylúči účet na kanáli, prázdny fond tam zostane prázdny: žiadosť sa [odmietne](#when-an-auto-route-is-refused-http-503) namiesto toho, aby sa dostala na vylúčený účet.

**Odložené na následný problém:** na každého kandidáta má váhu + explicitné poradie (úroveň 3 — vstupy do existujúcich ciest stratégie weighted/priority ) a pripnutie špecifickej stratégie `combo.ts` na kanál `auto/*` (úroveň 4). Pozrite si plán #7819 pre otvorenú otázku, či by prepisy mali zostať na kľúč API alebo by sa mali stať globálnymi vzhľadom na model jedného nájomníka.

**Zo zákulisia:**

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

**Implementačné súbory:**

| Súbor                                                     | Účel                                                    |
| --------------------------------------------------------- | ------------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Analyzátor predpon (`parseAutoPrefix`)                  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Vytvára virtuálne objekty `AutoComboConfig`             |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testovací hák na zosmiešňovanie registra poskytovateľov |
| `src/sse/handlers/chat.ts`                                | Integrácia: auto prefix skrat                           |
| `src/shared/constants/providers.ts`                       | vstup do systému `SYSTEM_PROVIDERS.auto`                |

## Predvoľby účtu pre uložené automatické kombinácie

Inteligentný automatický editor ponúka voliteľné** Predvoľby účtu** oddiele. Každé pripojenie môže byť Preferované, Normálne (predvolené), Rezervované alebo Vylúčené. Viaceré pripojenia môžu zdieľať vrstvu. Automaticky vyberá v rámci prvej vhodnej úrovne, pričom si tam zachováva svoje správanie scoring/router ; neúspešné pokusy prepadnú na zostávajúce konkrétne účty, uprednostnené pred normálnymi pred rezervou. Táto kombinácia nikdy nepoužíva vylúčené pripojenia.

Nastavenie je uložené ako `config.accountPreferences`, zakódované spojením ID:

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

Vynechaná alebo prázdna mapa si zachová existujúcu trasu. Predvoľby nepovoľujú zakázané pripojenia, neudeľujú prístup ku kľúču API, neobnovujú kandidátov so zablokovanými kvótami ani neobchádzajú kontroly rozpočtu. Každý pokus je obmedzený na konkrétne pripojenie, takže záložný účet nemôže preskakovať úrovne za kombinovaný smerovač. Súčasná príbuznosť relácie si môže zachovať vhodný účet; vylúčenie účtu viazaného na natívny obrat zastavuje, ktoré sa otáčajú namiesto tichého menenia účtov.

Nakonfigurované preferencie používajú automatickú cestu s ohľadom na účet: neviazaná kontextová vyrovnávacia pamäť, inteligentné potrubie, chaos a tieňové skratky sa neodosielajú. Špekulatívne zaistenie je pre tieto požiadavky zakázané, takže rezervné účty nemôžu súťažiť s preferovanými. Iné kombinované stratégie toto nastavenie neinterpretujú. Ak zmeníte kombináciu z možnosti Automaticky, uložené predvoľby sa zachovajú na neskoršie prepnutie späť.

## Kombinované mená, ktoré zodpovedajú skutočnému ID modelu

Kombinácia, ktorej `name` je identická s holým ID modelu (napr. combo s názvom `gpt-5.5`), je** zámerný, podporovaný vzor** , nie je to chyba: je to mechanizmus pre záložné riešenie poskytovateľa na model-id zdokumentovaný v [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Pretože rozlíšenie komba sa kontroluje pred rozlíšením identického modelu holého modelu (`getComboForModel()` v `src/sse/services/model.ts`), požiadavka na holé id `gpt-5.5` je smerovaná cez ciele komba (napr. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) namiesto priamo jedinému poskytovateľovi — čím sa opätovne používa prednosť pred prepísaním komba vytvorená pre [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) a je regresne testovaná `tests/unit/responses-combo-resolution-3227.test.ts` `tests/unit/combo-name-codex-responses-rewrite.test.ts`

Vytvorenie alebo premenovanie komba na názov, ktorý zatieňuje skutočné ID modelu** nikdy odmietnutý** — by to narušilo tento zdokumentovaný pracovný postup. Namiesto toho (#8530), `POST /api/combos` a `PUT /api/combos/[id]` pripájajú k odpovedi neblokujúce pole `warning` keď sa (nový) názov zrazí so skutočným ID modelu:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Pri zavádzaní `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) tiež zaznamená jednoriadkové varovanie `[STARTUP]` s uvedením každého existujúceho komba, ktoré zatieňuje ID modelu, takže operátori, ktorí toto zasiahnu náhodne (a nie úmyselne, za #6940), majú signál. Detekčný pomocník žije v `src/lib/combos/modelNameCollision.ts`.

## Volanie vlastného komba od klienta

Trvalé kombá (Nastavenia → kombá) sa používajú iba vtedy, keď klient odošle kombá** presný názov** v poli `model` — nie je žiadna fuzzy alebo čiastočná zhoda názvu komba a žiadna predpona `auto/`. Poradie rozlíšenia (`getComboForModel()` v `src/sse/services/model.ts`):

1. presná zhoda názvov kombinácie (`model: "my-combo"`),
2. predpona `combo/<name>` (`model: "combo/my-combo"`),
3. model → combo glob mappings (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Dve bežné úskalia:

- **`auto` nepoužíva vaše kombá.** `auto`/`auto/*` vytvára svoj vlastný fond kandidátov s nulovou konfiguráciou a konzultuje trvalé kombá iba vtedy, ak je kombo doslova pomenované `auto` (neodporúča sa). Ak chcete smerovať cez kombináciu, pošlite jej presný názov — nie `auto`.
- **`openrouter/auto` je skutočný platený produkt OpenRouter** ("Auto Best Available"), nie alias OmniRoute. Je to jediná položka statického modelu registra OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) a účtuje sa samostatne. Použite Nastavenia → Smerovanie → Skryť platené modely, aby ste ich vylúčili z fondov `auto`.

Pôvodný zmätok v týchto dokumentoch nájdete [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) a [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111).

### Potvrdené núdzové preťaženie pre prioritné chatové kombinácie

Nastavte `config.fallbackOnlyOnConfirmedOverload` na `true` na prioritnú kombináciu s presne dvoma explicitnými krokmi `kind: "model"`. Toto nastavenie je predvolene vypnuté a na iných kombináciách nič nemení. Platí to pri priamom volaní tohto komba chatu najvyššej úrovne, nie na rozšírené vnorené kombo referencie, iné trasy koncových bodov alebo globálne predvolené nastavenia komba.

Druhý krok je vhodný len po odmietnutí štruktúrovaného `provider_overloaded` z JSON kompatibilného s OpenAI alebo po chybe SSE pred výstupom. Samotný stav HTTP, chýbajúce poverenia, chyby v politike a rozpočte a chyby po obsahu, odôvodnení alebo volaní nástroja nespĺňajú podmienky. Skrátka ohraničená sonda považuje neznáme formáty za nevhodné. Toto kombo nemá žiadnu globálnu rezervu alebo špekulatívne odoslanie. Obe vetvy stále vykonávajú normálnu kontrolu autorizácie, výberu pripojenia a požiadaviek, takže účet s obmedzenou sadzbou prechádza na ďalší účet rovnakého modelu. Potvrdené preťaženie okamžite ukončí nohu bez skúšania ostatných účtov. Druhý model dostane pôvodné správy bez univerzálnej poznámky alebo zhrnutia.

### Vyberte si kombináciu z výzvy

Keď je `PROMPT_TAG_ROUTING_ENABLED` zapnuté (štandardne je vypnuté), `[tag]` na začiatku používateľskej správy pomenúva kombináciu, ktorá odpovedá. Klient si ponechá vybratý jeden model a osoba pri písaní prepína kombinácie:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Táto požiadavka smeruje do `audit-pro` combo a poskytovateľ dostane `review the patch`.

- Značka je názov kombinácie, s alebo bez `combo/`. Veľké a malé písmená sa počítajú iba vtedy, keď majú dve kombá inak rovnaký názov.
- Najnovšia značka platí, kým nezadáte ďalšiu. Klient musí poslať celú konverzáciu, ako to robia agenti.
- Značka, ktorá nepomenúva žiadnu kombináciu, je obyčajný text: `[see the docs]` zostáva v riadku. Rovnako aj názov neaktívneho komba, komba bez modelov chatu alebo komba, ktoré kľúč API nemusí používať.
- Žiadosť musí vyžadovať kombináciu alebo trasu `auto`. Konkrétny model vždy vyhrá, aj keď ho mapovanie komba modelu → pošle do komba.
- Pripnutý kľúč API, `X-Route-Model`, háčik pred požiadavkou, smerovanie úlohy alebo webového vyhľadávania a pravidlo zdôvodnenia si môžu vybrať.
- Správa, ktorá je iba značkou, si stále vyberie kombináciu, ale ponechá si svoj text, pretože niektorí poskytovatelia odmietajú prázdnu správu.

Každý, kto môže napísať výzvu, si môže vybrať akúkoľvek kombináciu, ktorú môže použiť kľúč API. Obmedzte kombinácie kláves, keď iní ľudia píšu výzvy.

<a id="how-it-works-persisted-auto-combos"></a>

## Ako to funguje (trvalé automatické kombá)

Auto-Combo Engine dynamicky hodnotí kandidátov provider/model pomocou** 16 deklarovaných faktorov** (definované v `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Súčet predvolených váh je `1.0`; vlastné váhy sú renormalizované pomocou `normalizeScoringWeights()`. Tri faktory majú štandardne nulovú váhu: `cacheAffinity`, `resetWindowAffinity` a `reliability`. Balíky režimov dávajú `reliability` váhu `0.03` alebo `0.04` v `reliability-first`; `quality` nesie `0.03` štandardne a v `quality-first` a `0.02` v ostatných balíkoch. `cacheAffinity` tiež zabezpečuje deduplikáciu rýchlej vyrovnávacej pamäte mimo váženého skóre.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Zdroj: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regenerovať cez `npm run docs:render-diagrams`). Názov súboru je historický; zdroj a vykreslený diagram zobrazujú všetkých 16 faktorov deklarovaných v `DEFAULT_WEIGHTS`.

| Faktor                | Predvolená hmotnosť | Popis                                                                                                                                                                                                                  |
| :-------------------- | :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429              | Zostávajúca rezerva kvóty / limitu sadzby [0..1]                                                                                                                                                                       |
| `health`              | 0.1605              | Skóre zdravia z ističa (CLOSED= 1,0, HALF_OPEN= 0,5, OPEN= 0,0)                                                                                                                                                        |
| `costInv`             | 0.1429              | Inverzný** zmiešané** náklady (60 % vstup + 40 % výstupná cena tokenu, normalizované) — lacnejšie = vyššie skóre                                                                                                       |
| `latencyInv`          | 0.1143              | Inverzná latencia p95 sa normalizovala tak, aby — rýchlejšie = vyššie skóre                                                                                                                                            |
| `taskFit`             | 0.0762              | Vhodnosť typu úlohy (kódovanie, kontrola, plánovanie, analýza, ladenie, dokumenty)                                                                                                                                     |
| `stability`           | 0.0476              | Stabilita založená na rozptyle od štandardnej odchýlky latencie — kandidát, ktorého kolísanie času odozvy má nižšie skóre                                                                                              |
| `tierPriority`        | 0.0476              | Priorita na úrovni účtu — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                                         |
| `tierAffinity`        | 0.0476              | Afinita medzi úrovňou kandidáta a úrovňou odporúčanou v manifeste                                                                                                                                                      |
| `specificityMatch`    | 0.0476              | Zhoda medzi špecifickosťou požiadavky (zjavná nápoveda) a úrovňou modelu                                                                                                                                               |
| `contextAffinity`     | 0.0476              | Afinita medzi potrebou kontextového okna požiadavky a kontextovým oknom modelu                                                                                                                                         |
| `sessionAvailability` | 0.0476              | dostupnosť relácie OAuth kandidáta na pripojenie pre túto reláciu (`getOAuthSessionAvailability()`; skóre pripojení bez protokolu OAuth 1,0)                                                                           |
| `connectionDensity`   | 0.0476              | Rozkladá zaťaženie medzi pripojenia toho istého poskytovateľa (anti-koncentrácia)                                                                                                                                      |
| `cacheAffinity`       | 0.00                | Rendezvous-hash afinita k pripojeniu, ktoré už pravdepodobne obsahuje predponu rýchlej vyrovnávacej pamäte tejto požiadavky (`open-sse/services/combo/promptCacheAffinity.ts`); predvolene zakázané (#8008)            |
| `resetWindowAffinity` | 0.00                | Zaujatosť voči pripojeniam, ktorých okno na obnovenie kvóty je priaznivé (v predvolenom nastavení zakázané)                                                                                                            |
| `quality`             | 0.03                | Výstupný kvalitný signál riadený spätnou väzbou zo sledovača kvality udalosti smerovania; kandidáti bez pozorovaní dostanú neutrálnych 0,5                                                                             |
| `reliability`         | 0.00                | Pozorovaný podiel úspechu, `1 - failureRate`, z 24-hodinovej histórie používania za hranicou desiatich vzoriek (v opačnom prípade metriky v reálnom čase); kandidáti bez pozorovaní čítajú ako 1.0. Predvolene vypnuté |

Sledovač `quality` v pamäti (`open-sse/services/routing/quality.ts`) je po studenom reštarte prázdny, takže každý kandidát získa neutrálne `0.5` kým nepristanú prvé pozorovania.

> **Nečitateľná kvóta (#15347).** Keď poskytovateľ má nástroj na získanie kvóty, ale nevracia nič čitateľné (neúspešné načítanie, chýbajúce poverenia, použitie iba v správach alebo chybná snímka bez analyzovateľného `windows` a bez konečného `percentUsed`, vrátane `percentUsed: null`), kandidát skóruje `0` na osi `quota` a jeho konečné skóre sa vynásobí vzorom `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR`, `autoStrategy.ts` ako rovnaké spojenie-0,5 pokuta. Neúspešné čítanie o používaní je dôkazom o telemetrii, nie o poskytovateľovi, takže sa radí striktne pod akékoľvek skutočné čítanie, vrátane potvrdeného 100%-used, ale nikdy nie je pevne zablokované ani vyradené. Poskytovateľ bez obmedzenia hlási `unlimited: true` a hodnotí ako plnú kvótu; poskytovateľ bez zaregistrovaného nástroja na získanie kvót nemá žiadny zdroj telemetrie a ponecháva si predvolenú hodnotu `100`.

**Suma:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` ako je deklarované v `DEFAULT_WEIGHTS`; užívateľom nakonfigurované váhy sú pred vyhodnotením prenormalizované do distribúcie podľa `normalizeScoringWeights()`.

## Balíky režimov

6 preddefinovaných hmotnostných profilov v `open-sse/services/autoCombo/modePacks.ts`. Každý balík priamo nahrádza predvolené váhy, aby skresľoval výber smerom k jednému cieľu. Každý balík sa už rovná `1.0` (`0.9999` ako je vytlačené na štyri desatinné miesta), takže `normalizeScoringWeights()` nemá čo zmysluplne opravovať, keď je balík aktívny, — nižšie uvedené hodnoty sú na zaokrúhľovanie tie, ktoré použije skóre.

| Faktor                | loď rýchlo | šetrič nákladov | kvalita na prvom mieste | offline    | spoľahlivosť - na prvom mieste | chaosový režim |
| :-------------------- | :--------- | :-------------- | :---------------------- | :--------- | :----------------------------- | :------------- |
| `quota`               | 0.1133     | 0.1133          | 0.0752                  | **0.3324** | 0.1133                         | 0.0376         |
| `health`              | 0.2667     | 0.1810          | 0.1714                  | 0.2667     | **0.3524**                     | **0.4000**     |
| `costInv`             | 0.0276     | **0.3324**      | 0.0276                  | 0.0752     | 0.0181                         | 0.0140         |
| `latencyInv`          | **0.3048** | 0.0476          | 0.0476                  | 0.0476     | 0.0476                         | 0.0186         |
| `taskFit`             | 0.0952     | 0.0952          | **0.3524**              | 0.0000     | 0.0952                         | 0.1905         |
| `stability`           | 0.0000     | 0.0476          | 0.1429                  | 0.0952     | 0.1905                         | 0.1714         |
| `tierPriority`        | 0.0376     | 0.0376          | 0.0276                  | 0.0376     | 0.0276                         | 0.0040         |
| `tierAffinity`        | 0.0000     | 0.0000          | 0.0000                  | 0.0000     | 0.0000                         | 0.0000         |
| `specificityMatch`    | 0.0000     | 0.0000          | 0.0000                  | 0.0000     | 0.0000                         | 0.0000         |
| `contextAffinity`     | 0.0095     | 0.0000          | 0.0000                  | 0.0000     | 0.0000                         | 0.0186         |
| `sessionAvailability` | 0.0476     | 0.0476          | 0.0476                  | 0.0476     | 0.0476                         | 0.0476         |
| `resetWindowAffinity` | 0.0000     | 0.0000          | 0.0000                  | 0.0000     | 0.0000                         | 0.0000         |
| `connectionDensity`   | 0.0476     | 0.0476          | 0.0476                  | 0.0476     | 0.0476                         | 0.0476         |
| `quality`             | 0.02       | 0.02            | **0.03**                | 0.02       | 0.02                           | 0.02           |
| `reliability`         | 0.03       | 0.03            | 0.03                    | 0.03       | **0.04**                       | 0.03           |

Poznámky:

- **Balíky obsahujú `quality` a `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) a nahraďte hmotnostnú mapu veľkoobchodne (`weights = pack`, nie zlúčenie). `DEFAULT_WEIGHTS` nesie `quality 0.03 / reliability 0`; výber `balanced`/`default` zachová tieto predvolené hodnoty, výber balíka použije hodnoty balíka uvedené vyššie. Na studenom bazéne (zatiaľ žiadne pozorovania, takže `quality 0.5` a `reliability 1`) tieto dva faktory pridávajú `+0.04` pod generický balík (`0.03 + 0.01`), `+0.045` pod `quality-first` a `+0.05` pod `reliability-first`.
- `tierAffinity`, `specificityMatch` a `resetWindowAffinity` sú výslovne `0` v každom balení.
- Zdôraznenie každého balenia na prvý pohľad:
  - **loď rýchlo** → latencyInv 0,3048 + zdravie 0,2667 (nízka latencia, zdravé pripojenia)
  - **šetrič nákladov** → costInv 0,3324 (najlacnejšia výhra tokenov)
  - **kvalita na prvom mieste** → taskFit 0,3524 + stabilita 0,1429 + kvalita 0,03, najvyššia zo všetkých balení (najlepší model pre danú úlohu, konzistentný)
  - **offline** kvóta → 0,3324 + zdravie 0,2667 (maximálna svetlá výška bez ohľadu na speed/cost)
  - **spoľahlivosť - na prvom mieste** → zdravie 0,3524 + stabilita 0,1905 + spoľahlivosť 0,04, najvyššia zo všetkých balíkov (menej prekvapení)
  - **chaosový režim** → zdravie 0,4000 + taskFit 0,1905 (balenie hmotnosti `auto/chaos` priraďuje svojim členom panelu; paralelný ventilátor tieto hmotnosti nečíta a toto nie je profil vstrekovania chýb, pozri [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Ovládacie prvky podľa požiadavky (hlavičky) — #6023 / #6024 / #6025 / #3470

`auto` combo môže byť riadené** na žiadosť** cez tri hlavičky, bez zmeny uloženej konfigurácie komba. Tieto sa vzťahujú len na stratégiu `auto` a len na požiadavku, ktorá ich nesie; uložené `modePack`/`budgetCap`/`budgetFallback` komba sa použijú, keď hlavička chýba.

| Hlavička                      | Prijíma                                                                                                                                                                                                   | Effect                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `X-OmniRoute-Mode`            | prednastavený alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) alebo nespracovaný názov balíka (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Prepíše váhy bodovania pre túto požiadavku. `balanced`/`default` vynúti predvolené váhy (bez balenia). Neznáme hodnoty sú ignorované (konfigurácia je zachovaná).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `X-OmniRoute-Budget`          | kladné číslo (max. USD na žiadosť)                                                                                                                                                                        | Strop tvrdých nákladov: kandidáti, ktorých odhadované náklady ich presahujú, sú pred výberom filtrovaní. Čo sa stane, keď** každý** kandidát presahuje je kontrolovaný `X-OmniRoute-Budget-Fallback` nižšie.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (predvolené, aliasy: `cheapest-viable`, `soft`) alebo `strict` (aliasy: `block`, `hard`)                                                                                                       | `cheapest`: patrí späť k globálne najlacnejšiemu kandidátovi, aj keď stále prekračuje limit (staré správanie). `strict`: odmietne vybrať — požiadavka rýchlo zlyhá s `HTTP 402` namiesto tichého nadmerného míňania. Neznáme hodnoty sú ignorované.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `X-OmniRoute-Effort`          | `auto` (iné hodnoty vyhradené)                                                                                                                                                                            | Na cieľoch dokončenia chatu OpenAI brána rozlišuje `auto` na `low`, `medium` alebo `high` z poslednej správy používateľa, dĺžku kontextu a výsledky nástrojov pred aktuálnym ťahom. Ignoruje udalosti po poslednej používateľskej správe, aby udržal úsilie stabilné v slučke nástrojov. Explicitné klientske kontroly majú prednosť. Objekt `reasoning` obsahujúci iba booleovské `exclude` riadi viditeľnosť, takže každý kombinovaný cieľ môže stále uplatniť svoje úsilie. Brána zachováva `exclude` a pridáva `reasoning.effort` na ciele, ktoré akceptujú daný objekt. Hlavička nemá žiadny vplyv na ciele Claude alebo Gemini (pozri `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Napríklad pri `reasoning: {"exclude": true}` vyžaduje primárny `-medium` a záložný `-xhigh` skryté zdôvodnenie, ale používajú rôzne úrovne úsilia. Odoslanie `reasoning: {"exclude": true, "effort": "low"}` ponechá `low` pri oboch pokusoch. Samotný príznak viditeľnosti nikdy neprihlási požiadavku na adaptívne úsilie. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Rozlíšenie je čistá funkcia (`open-sse/services/autoCombo/requestControls.ts`); vyriešené hodnoty napájajú existujúce vstupy `config.modePack` / `config.budgetCap` / `config.budgetFallback` motora. Uložené `config.budgetFallback` komba („striktné“ | „najlacnejšie“) nastavuje trvalú politiku; hlavička ho prepíše pre jednu požiadavku.

V prípade nízkeho rozpočtu sa na počiatočný výber a opakovanie používa rovnaký súbor vhodných modelov bez ohľadu na stratégiu smerovača. Ak sa hodí aspoň jeden model, neúspešný pokus neprepadne do modelov, ktorých odhadované náklady presahujú strop. Ak žiadny z pôvodných kandidátov nevyhovuje, v počiatočnom poradí opakovania zostanú iba modely s najnižším odhadom. Inak oprávnená obnova v rovnakej rodine môže stále používať súrodenca, ktorý nie je uvedený v kombo, ale iba so známym odhadom v rámci stropu (alebo nie vyšším ako najnižší odhad, keď sa uplatňuje mäkká núdza). Pri prísnom rozpočte musí mať vymáhanie aj známy odhad v rámci stropu.

## Všetky stratégie smerovania

OmniRoute's combo engine podporuje** 22 stratégií smerovania** (deklarované v `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Samotný motor Auto Combo je vystavený v rámci stratégie `auto` ; ostatné sú dostupné pre trvalé kombá.

| Stratégia           | Popis                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Prvý cieľový zoradený zoznam s explicitnou prioritou                                                                                                                                                                                                                                                                                                                                                                   |
| `weighted`          | Proporcionálne náhodné žrebovanie na žiadosť podľa cieľovej hmotnosti; ostatné ciele sa stanú záložnými (pozri nižšie)                                                                                                                                                                                                                                                                                                 |
| `round-robin`       | Prechádzajte cieľmi v poradí, v lepkavých dávkach (štandardne 3 úspechy na cieľ; pozri nižšie)                                                                                                                                                                                                                                                                                                                         |
| `context-relay`     | Prioritné poradie plus súhrn odovzdania, keď sa konverzácia presunie do iného účtu                                                                                                                                                                                                                                                                                                                                     |
| `fill-first`        | Pred prechodom na ďalší vyplňte kvótu každého cieľa                                                                                                                                                                                                                                                                                                                                                                    |
| `p2c`               | Otestujte dva ciele a uprednostnite ten zdravší, rýchlejší                                                                                                                                                                                                                                                                                                                                                             |
| `random`            | Fresh Fisher-Yates shuffle na požiadanie; po sebe idúce požiadavky môžu začať na rovnakom cieli                                                                                                                                                                                                                                                                                                                        |
| `least-used`        | Vyberte cieľ s najmenším počtom zaznamenaných žiadostí v tejto kombinácii (na modelový účet + )                                                                                                                                                                                                                                                                                                                        |
| `cost-optimized`    | Najprv vyskúšajte najnižšiu vstupnú cenu tokenu v katalógu; neznáme ceny sú posledné (nie sú konečné náklady na požiadavku)                                                                                                                                                                                                                                                                                            |
| `reset-aware` ⭐    | Skóre zostávajúcej relácie a týždennej kvóty plus naliehavosť resetovania; blízke väzby sa otáčajú                                                                                                                                                                                                                                                                                                                     |
| `reset-window`      | Uprednostniť ciele, ktorých okno kvóty sa resetuje čo najskôr                                                                                                                                                                                                                                                                                                                                                          |
| `expiry-first`      | Utraťte účet, ktorého kvóta by inak vypršala, nevyužitá ako prvá — najvyšší zostatok s najbližším termínom vynulovania ide ako prvý                                                                                                                                                                                                                                                                                    |
| `headroom`          | Vyberte cieľ s najväčšou zostávajúcou rezervou kvóty                                                                                                                                                                                                                                                                                                                                                                   |
| `quota-weighted`    | Rozdeľte požiadavky podľa dostupnosti kvóty a zaťaženia počas letu; zachovať afinitu relácie                                                                                                                                                                                                                                                                                                                           |
| `strict-random`     | Zamiešaný balíček na kombináciu: každý cieľ sa použije raz pred premiešaním; posledný z jedného cyklu nikdy nezačína ďalší                                                                                                                                                                                                                                                                                             |
| `auto`              | Použite automatické kombo skórovanie (16-faktorové) —** odporúčané**                                                                                                                                                                                                                                                                                                                                                   |
| `lkgp`              | Posledná známa dobrá cesta (pripne posledného úspešného poskytovateľa, potom sa vráti k pravidlám)                                                                                                                                                                                                                                                                                                                     |
| `context-optimized` | Najprv vyskúšajte najväčšie známe kontextové okno (vyriešené limity schopností modelu)                                                                                                                                                                                                                                                                                                                                 |
| `cache-optimized`   | Uprednostniť vhodné pripojenie, ktoré pravdepodobne obsahuje predponu výzvy vo vyrovnávacej pamäti (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                           |
| `fusion` 🧬         | Rozšírte sa na panel modelov paralelne a potom pomocou porotcu syntetizujte jednu odpoveď (pozri nižšie)                                                                                                                                                                                                                                                                                                               |
| `pipeline`          | Spustite ciele postupne, pričom výstup každého kroku sa zloží do vstupu nasledujúceho kroku; vráti sa iba konečná odpoveď (#6396)                                                                                                                                                                                                                                                                                      |
| `jev`               | zoznam preferencií zoradených používateľmi; Jev pripúšťa, ktoré položky sú pre túto požiadavku spustené. Prvý víťaz, ostatní si nechajú vašu objednávku. Platené: volané iba vtedy, keď je `COMBO_JEV_STRATEGY_ENABLED` zapnuté (predvolene vypnuté); každý hovor odošle ohraničený úryvok alebo vyhľadávací dopyt alebo stránku URL na api.typesafe.ai. Vráti sa k vašej objednávke, keď nie je k dispozícii (#15276) |

⭐ = Novinka vo verzii 3.8.0 · 🧬 = Novinka vo verzii 3.8.36

Stratégia `jev` uskutočňuje platené volania TypeSafe iba vtedy, keď je `COMBO_JEV_STRATEGY_ENABLED` povolené. Samotný uložený kľúč TypeSafe to neumožňuje. Keď je príznak vypnutý, kombo zachováva príkaz operátora bez toho, aby uskutočnilo toto volanie (`open-sse/services/combo/jevAsk.ts`). Keď OmniRoute nenájde žiadny užívateľský text na odoslanie, combo tiež zachová toto poradie bez volania. Číta iba `messages`, `input` a `prompt`, takže to zahŕňa zmenu poradia, žiadosť o vloženie, ktorej `input` je zoznam, obrázok v konverzácii bez textu a vyhľadávanie alebo načítanie stránky v kombinácii, ktorá zvolila `jev` iba pre rozhovor.

Kombinácia môže tiež zvoliť `jev` pre svoju `search` alebo `web-fetch` trasu. Táto trasa odošle vyhľadávací dopyt alebo stránku URL na api.typesafe.ai, nikdy nie výsledky alebo text stránky. URL nemá svoje informácie o používateľovi, svoj fragment a parametre dotazu, ktoré nie sú na zozname povolených v `open-sse/services/combo/jevWebCapabilities.ts`; jeho cesta je odoslaná tak, ako je. Poskytovateľ, ktorého si Jev vyberie, beží ako prvý a každý ďalší cieľ zostane vo vašej objednávke ako záložný.

### Prioritná objednávka a požiadavka na kompatibilitu

`priority` začína objednávkou uloženou v kombinácii. To je základná línia, nie prísľub, že pri každej požiadavke sa pokúsi o prvý nakonfigurovaný cieľ.

Napríklad krátka požiadavka môže zachovať uloženú objednávku, zatiaľ čo dlhá požiadavka môže najskôr vyskúšať model s nižším hodnotením. Ak sa odhaduje, že požiadavka prekročí známy kontextový limit cieľa a zostane viacero kandidátov, filter kompatibility môže podporiť ciele, ktoré sa zdajú vyhovujúce. Odhad môže zahŕňať vstupný aj požadovaný výstupný rozpočet. Povýšené ciele si zachovajú svoje uložené poradie a ciele s poddimenzovaným alebo neznámym kontextovým oknom ich nasledujú, tiež v uloženom poradí. Poddimenzované alebo neznáme kontextové okno nie je samo osebe tvrdým vylúčením. V jednom prípade sa stále mení poradie cieľov prispôsobovania: keď je odhad nad úrovňou manuálneho prepísania kontextu, ale nie viac ako päťkrát, najprv idú ciele prispôsobenia s uloženým prepísaním, potom tento cieľ s manuálnym prepísaním a potom ciele prispôsobenia, ktorých limit pochádza iba z katalógu. Uložené prepísanie môže pochádzať z automatického zisťovania modelu, ako aj z úprav operátorom.

Kombinovaná možnosť `demoteZeroOutputHeadroom`, ktorá je predvolene vypnutá, umožňuje požadovanému výstupu zmeniť poradie. Keď je táto funkcia zapnutá, keď požiadavka vyžaduje zdôvodnenie a známy výstupný strop zdôvodňovacieho cieľa sa rovná `max_tokens`, skúšajú sa pred ním neskoršie ciele so známym väčším stropom, pretože uvažovanie môže využiť celý rozpočet ešte pred začiatkom odpovede. Zapnite ho v pokročilých nastaveniach komba („Najskôr vyskúšajte modely s väčšou výstupnou miestnosťou“) alebo ho nastavte v `config` komba. Globálna kombinácia je predvolená a prepisy poskytovateľa ju odmietnu.

Voľba mení iba poradie. Nikdy nezvyšuje klientovu `max_tokens`, takže sama odošle rovnakú hodnotu do cieľa s väčším stropom (`open-sse/services/reasoningTokenBuffer.ts`). Väčší strop sa používa v dvoch prípadoch:

- Požiadavka vo formáte OpenAI smeruje k cieľu vo formáte Claude s rozpočtom na numerické myslenie. Prekladateľ pridá tento rozpočet do `max_tokens`, až po strop cieľa (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` je nastavená nad požadovanú hodnotu. OmniRoute potom zdvihne `max_tokens` na toto poschodie až po strop cieľa.

Zmenu obmedzuje päť vecí:

- Cieľ nastavený na postup až po vyčerpaní kvóty si udrží svoje miesto a žiadny neskorší cieľ sa pred ním nepohne.
- V kombinácii `weighted` sa cieľ, ktorého krok má váhu `0` nikdy nepohne dopredu. Zostáva záložným prvkom.
- Cieľ s neznámym kontextovým oknom nikdy neprejde cez okno, o ktorom je známe, že sa hodí.
- Žiadny cieľ sa nepresúva z jednej kontextovej skupiny do druhej. Keď sa odhadne, že požiadavka prekročí známy kontextový limit cieľa, prispôsobené ciele s uloženým kontextovým prepísaním vytvoria skupinu, ktorá zostane pred tými, ktoré sú len v katalógu, aj keď nezostane žiadny výstupný priestor. `priority` a `auto` rozdeľujú skupiny iba vtedy, keď je odhad nad manuálnym prepísaním kontextu, ale nie viac ako päťkrát (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` uchováva uloženú objednávku.

Táto možnosť nemá žiadny vplyv na kombinácie `round-robin`, `jev`, `fusion` a `pipeline`. Taktiež nezmení poradie položiek komba, ktoré spúšťa vnorené kombo so `nestedComboMode: "execute"`; vnorené kombo má svoje vlastné nastavenie. V stratégiách ako `cost-optimized`, `least-used` a `random` sa afinita rýchlej vyrovnávacej pamäte spustí neskôr a môže znova zmeniť poradie cieľov. V `context-relay` sa to stane iba vtedy, keď klient pošle `prompt_cache_key`, na najvyššej úrovni alebo v `metadata` (`open-sse/services/combo/targetResolution.ts`).

Samostatne, ak je povolené `evalRouting`, vhodné výsledky nedávneho hodnotenia môžu zmeniť poradie cieľov pred spustením filtra kompatibility.

Pri skúmaní zmeny v poradí porovnajte ciele, o ktoré sa pokúšate pre aktuálnu požiadavku, s uloženým zoznamom. Skontrolujte smerovanie riadené eval, ako aj kontextové okná a prepísania cieľov. Protokol `Trying model N/M` udáva pozíciu v poradí pokusov požiadavky, nie nakonfigurovaný slot. Nástroj MCP `omniroute_simulate_route` hlási záložný strom z nakonfigurovaného zoznamu. Prijíma odhad tokenu na výpočet nákladov, nie telo požiadavky, a nespúšťa filter kompatibility živej požiadavky. Krátka sonda alebo simulácia teda môže ukázať iný poriadok ako dlhá požiadavka.

### sémantika `weighted`

`weighted` je a** proporcionálne náhodné žrebovanie na žiadosť** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), nie ekvalizér:

- Každá žiadosť sa žrebuje** jeden** krok s pravdepodobnosťou `weight / totalWeight`; zostávajúce kroky sú zoradené podľa zostupnej váhy ako záložný reťazec pre danú požiadavku.
- Krok, ktorého hmotnosť je `0` (alebo chýba), je** nikdy nekreslené** zatiaľ čo ktorýkoľvek iný krok má váhu > 0 — môže slúžiť len ako záložný krok, keď nakreslený krok zlyhá. Len keď** všetky** váhy sú 0, výber bude jednotný.
- Kroky, ktorých ciele sú nedostupné — poskytovateľ obvodu `OPEN`, ochladzovanie pripojenia, blokovanie modelu — sú odstránené zo žrebovania skôr, ako sa tak stane (`open-sse/services/combo/targetResolution.ts`), takže každú požiadavku môže dočasne vyhrať jeden zdravý krok.
- `stickyWeightedLimit` (kombinovaná konfigurácia, predvolené `1` = vypnuté) pripne nakreslený krok pre toľko po sebe nasledujúcich úspechov pred opätovným vykreslením.

Na presné striedanie použite `round-robin`; rovnaké váhy na `weighted` poskytujú štatistické — nie striktné — zostatok.

### Agentický režim potrubia

Kombinácia `pipeline` s najmenej dvoma modelmi sa môže rozhodnúť pre smerovanie planner/executor pomocou `config.agenticOrchestration.enabled`. Prvý cieľ vlastní plánovanie a konečné odpovede; druhý cieľ vydáva volania nástroja natívneho klienta. OmniRoute deteguje pokračovanie výsledkov nástroja z protokolu požiadaviek, pýta sa plánovača, či je potrebné ďalšie kolo nástroja, a dynamicky robí z vykonávateľa alebo plánovača posledný krok, ktorý je pred klientom.

Voliteľné `config.agenticOrchestration.contextCompaction` aplikuje samostatný rozpočet užitočného zaťaženia pred každým odoslaním plánovača alebo vykonávateľa. Povoliť explicitne:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Ide o serializované rozpočty znakov JSON vybrané operátorom, nie kontextové okná tokenov alebo garantované upstream limity. Presný model IDs prepíše predvolené nastavenie. Nad prahovou hodnotou zhutnenie odstraňuje identické definície nástrojov, orezáva evidenciu nadmerných nástrojov pomocou súhrnu a odstraňuje staré kompletné skupiny histórie smerom k cieľovému pomeru. Zachováva inštrukcie system/developer, najnovšiu požiadavku používateľa, posledné kolo nástroja vrátane paralelného calls/results a vedúcu smerovaciu inštrukciu Gemini. Zachovajú sa pokyny na najvyššej úrovni a nastavenia nástrojov. Značka vynechania zaznamenáva odstránenú históriu; ide o deterministické orezávanie, nie o sémantické zhrnutie. Ak pripnutý kontext stále prekračuje rozpočet, žiadosť pred kontaktovaním modelu vráti 413. Keď je zhutňovanie vypnuté alebo je pod prahovou hodnotou, požiadavka prechádza nezmenená.

Pri pokračovaní výsledkov nástroja OmniRoute tiež zastaví vykonávanie, keď dve po sebe idúce dokončené kolá opakujú rovnaké volania nástroja s nezmenenými výsledkami, alebo keď zlyhal každý explicitne označený výsledok v dvoch po sebe nasledujúcich kolách. Zmenené výsledky umožňujú opakované volania (napríklad hlasovanie). Strážca sa resetuje na novú požiadavku používateľa, zoskupí paralelné hovory do jedného kola a podporuje históriu Anthropic, dokončenia chatu, odpovedí a Gemini. Plánovač dostane dôvod a vlastní konečnú odpoveď, aj keď požaduje ďalšie kolo nástroja.

Ďalšie modely po druhom cieli sú objednané zálohy vykonávateľa. Zlyhaná odozva HTTP alebo výnimka prenosu postupuje k ďalšiemu vykonávateľovi, ktorý nesie rovnaké rozhodnutie plánovača a natívne nástroje, ale výzvu na vykonanie vlastného kroku a vyriešené pripojenie. Prvá úspešná odpoveď sa vráti nezmenená, vrátane streamovania SSE ; zlyhania po úspešnom spustení streamu tu nemožno zopakovať. Ak zlyhajú všetci exekútori, vráti sa posledné zlyhanie. Klient preruší zastavenie odoslania.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Vykonávateľ môže vyslať viacero nezávislých volaní v jednej odpovedi. Závislé hovory sa spracúvajú v neskorších turnusoch klientskych nástrojov a výsledkov, pričom plánovač kontroluje každý výsledok. `maxToolRounds` je predvolene `8` a akceptuje `1`–`32`; po dosiahnutí musí plánovač vytvoriť najlepšiu dostupnú konečnú odpoveď. Rozhodnutia interného plánovača sa ukladajú do vyrovnávacej pamäte, zatiaľ čo vybratá odpoveď pre klienta zachováva pôvodné preferencie streamovania.

### `round-robin` lepkavá dávka a rozšírenie účtu

Round-robin je dávkový, nie jedna požiadavka na krok:

- `stickyRoundRobinLimit` (kombinovaná konfigurácia, potom `comboStickyRoundRobinLimit`, potom `settings.stickyRoundRobinLimit`, predvolená hodnota** 3** ) si pred otočením udrží rovnaký cieľ pre toľko po sebe idúcich úspechov. Nastavte prepísanie komba na `1` pre rotáciu s jednou požiadavkou. Kombinovaný editor zobrazuje efektívnu hodnotu a vrstvu, z ktorej pochádza.
- `connectionAwareExpansion` (kombinovaná konfigurácia, potom nastavenia, predvolené** falošný** ) rozširuje každý krok na úrovni poskytovateľa na ciele pre jednotlivé účty pred rotáciou. Stratégie skupiny B (prioritná, vážená, cyklická, náhodná, p2c, najmenej používaná, nákladovo optimalizovaná, lkgp, fill-first, striktne náhodná, kontextovo optimalizovaná, cache-optimalizovaná, kontextová relé, fúzia, pipeline, jev) si uchovávajú zobrazenie na úrovni poskytovateľa, kým sa nezapne. Kombinovaný editor odhaľuje dedičstvo / zapnutie / vypnutie; dedičstvo používa globálne predvolené nastavenie (vypnuté).
- Prompt-cache local routing (`promptCacheAffinityEnabled`, predvolené** pravda** ) zmení poradie pripnutých pripojení tak, aby zhodné kľúče vyrovnávacej pamäte zostali na jednom účte. Má prednosť pred obojstrannou a váženou rotáciou medzi pripnutými krokmi pre jednotlivé účty. Ak potrebujete striktnú rotáciu, vypnite ju v časti Nastavenia → Combo predvolené. Neexistuje žiadne prepísanie pre jednotlivé kombinácie.

Uprednostňujte rotáciu viacerých účtov na jednom modeli** jeden krok dynamického účtu** (prázdne `connectionId`, celý bazén) s lepivým limitom `1`, nie tri pripnuté `connectionId` s. Pripnuté kroky plus afinita sa zrútia na rovnaký účet, aj keď sa počítadlo RR posúva.

### Zdôvodnenie zdržania sa (prihlásenie)

V predvolenom nastavení combo potvrdí cieľ streamovania v momente, keď jeho prvá udalosť nesie odôvodnenie. Cieľ, ktorý chvíľu uvažuje a potom je prerušený, už zaútočil, takže kombo nemôže úplne zlyhať. Holdback uzatvára túto medzeru pre kombá, ktoré o to požiadajú:

- Vyžaduje to príznak funkcie `COMBO_REASONING_HOLDBACK_ENABLED` (predvolené** vypnuté** ) a `retainReasoningBeforeAnswer: true` v kombináciách** vlastné** config. Predvolené nastavenia → Combo to nikdy neposkytnú.
- Rozsah: streaming, žiadosť o dokončenie chatu s jedným výberom s históriou čistého textu (žiadne nástroje, výsledky nástrojov alebo médií), žiadna viazaná relácia alebo pripnutý model a sekvenčné odosielanie (žiadne hedging, žiadny chránený prioritný cieľ). Čokoľvek iné zachováva dnešné správanie. Beží vo vnútri brány prvého výstupu na cieľ, takže potrebuje aj časový limit pre cieľ nad `0`: so zakázaným časovým limitom sa zadržanie nepoužije (uvažovanie prúdi ako zvyčajne) a bežec zaznamená varovanie, ktoré pomenuje cieľ.
- Zatiaľ čo cieľ posiela iba zdôvodnenie, udalosti roly alebo komentáre, stream je pozastavený. Token prvej odpovede, volanie nástroja, odmietnutie, dôvod ukončenia alebo nerozpoznaný rámec to potvrdí a každý zadržaný bajt sa raz dostane ku klientovi v poradí. Nanajvýš** 64 KiB** a zostávajúci rozpočet prvého výstupu cieľa stále platí.
- Ak je cieľ počas uvažovania prerušený, časový limit uplynie alebo prekročí limit, kombo sa presunie na ďalší cieľ. To isté sa stane, keď sa kolo uzavrie na výstupnom limite (`finish_reason` `length` alebo surový `max_tokens`) len po zdôvodnení: nič z tohto cieľa sa nedostane ku klientovi a keď žiadny neskorší cieľ neodpovie, kombo vráti svoju agregovanú chybu `502`. Iba strih alebo časový limit zanechá prievan; pretečeniu a výstupný limit nikdy dopredu jeden. Koncept sa prepošle iba cieľu, ktorého poskytovateľ je uvedený v `reasoningCheckpointProviders` komba, citovaný ako nedôveryhodné údaje JSON v hlavnej systémovej správe s redukovanými reťazcami v tvare poverení. Cieľ, ktorý nie je uvedený, alebo požiadavka, ktorá by mohla volať nástroje, získa pôvodné telo. Podpísané, zašifrované alebo skryté zdôvodnenie nikdy nie je súčasťou konceptu.
- Koncept je uložený v pamäti iba pre požiadavku. Nikdy sa nezaprotokoluje a odoslanie, ktoré ho prepošle, sa spracuje ako požiadavka bez protokolu: žiadny protokol hovorov, zachytenie kanála alebo uchovaná užitočná časť požiadavky uchováva telo, ktoré ho prenáša (počítadlá použitia a výsledky sa stále zaznamenávajú).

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

### Obnovenie prerušeného streamu (prihlásenie)

Vyššie uvedené obmedzenie rieši rez počas uvažovania. Strih po tom, čo sa časť odpovede dostala ku klientovi, je iný prípad: kombo ho môže obnoviť na ďalšom cieli.

- Vyžaduje to príznak funkcie `COMBO_STREAM_CHECKPOINT_ENABLED` (predvolené** vypnuté** ), `resumeStreamFromCheckpoint: true` v kombo** vlastné** config a neprázdne `reasoningCheckpointProviders`; môže prevziať iba neskorší cieľ kótovaného poskytovateľa. Nepotrebuje `retainReasoningBeforeAnswer`.
- Rozsah je rovnaký ako pozastavenie (streamovanie, dokončenia rozhovoru s jedným výberom, história čistého textu, žiadna viazaná relácia alebo pripnutý model, postupné odosielanie).
- Jedna výmena na rez, povolená bežnými bránami, s použitím jedného slotu `maxGlobalAttempts`. Musí odrážať presnú kotvu z doručeného textu; klient potom dostane len to, čo nasleduje. Bez zodpovedajúcej kotvy alebo pri akomkoľvek zlyhaní si klient ponechá svoju predponu a získa pôvodné zlyhanie.

Podrobnosti, limity a prednosť pred pokračovaním s rovnakým cieľom: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

## Stratégia fúzie

`fusion` je jediná stratégia, ktorá to robí** nie** vybrať jeden cieľ. To fandí výzva von** každý panelový model paralelne** , potom konfigurovateľný** sudcovský model** syntetizuje jednu konečnú odpoveď zo všetkých odpovedí panelu. Prenesené z upstream `decolua/9router` (OpenRouter's Fusion dizajn); implementácia v `open-sse/services/fusion.ts`.

Ako to funguje:

0. **Obtok ložísk nástroja** — požiadavka, ktorá nesie neprázdne pole `tools` so `tool_choice` ktoré nie je explicitne uvedené `"none"` preskočí panel úplne: smeruje priamo k jedinému modelu (nakonfigurovanému sudcovi alebo `panel[0]`) so `tools`/`tool_choice` ktorý prešiel nezmenený. Členovia panelu nemajú prístup k nástrojom a príkaz sudcu na syntézu odrádza od emisie vyvolania nástroja, takže klienti agentic/tool-calling dostanú skutočné rozhodnutie o vyvolaní nástroja namiesto syntetizovanej prózy (#6771).
1. **Fan-out** (iba požiadavky, ktoré nesúvisia s nástrojmi) — výzva sa odošle každému modelu panelu naraz, vynútené nestreamovanie s odstránenými nástrojmi (sudca potrebuje na syntetizovanie kompletnú prózu).
2. **Zbierka milosti kvóra** — hneď ako dorazia odpovede `minPanel`, pre opozdilcov sa spustí krátky časový spínač a potom pokračuje fúzia so všetkým, čo sa nazbieralo. Toto obmedzuje penalizáciu najpomalšieho modelu v čase múru, ktorý je ohraničený tvrdým časovým limitom.
3. **Syntéza sudcu** Odpovede panelu — sú anonymizované (`Source 1`, `Source 2`, … — takže porotca váži látku, nie značku modelu) a odovzdajú sa porotcovi, ktorý analyzuje konsenzus / rozpory / čiastočné pokrytie / jedinečné poznatky / slepé miesta a potom napíše** jeden** smerodajná odpoveď. Rozhodca zachová pôvodné nástroje `stream` flag + klienta, takže streamovanie a následné používanie nástroja stále funguje.
4. **Pôvabná degradácia** — 0 panel odpovedí → `503`; presne 1 preživší → že odpoveď je vrátená priamo (nie je potrebné spojiť); panel s jedným modelom odpovedá priamo.

Člen panelu môže byť tiež krokom `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) odkazujúcim na inú kombináciu — ktorú rieši ako** jeden panelový hlas čiernej skrinky** (úplné rekurzívne odoslanie do odkazovaného komba, nie rozvetvenie vlastných cieľov tohto komba), s rovnakou ochranou depth/cycle, ktorú už používa každá iná stratégia spotrebovávajúca kombo-ref (#6764).

### Konfigurácia

Nakonfigurované na blobe `config` komba (bez migrácie schémy — opätovne používa existujúcu tabuľku `combos` ):

| Pole                                     | Typ      | Predvolené          | Účel                                                                                          |
| :--------------------------------------- | :------- | :------------------ | :-------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | prvý panelový model | Model, ktorý syntetizuje konečnú odpoveď                                                      |
| `config.fusionTuning.minPanel`           | `number` | `2`                 | Úspešné odpovede sa vyžadujú pred spustením časovača odkladu (pripevnené na `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`              | Ako dlho čakať na zaostávajúcich po dosiahnutí kvóra                                          |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`             | Absolútny uzáver, takže jeden zavesený model nemôže zastaviť požiadavku                       |

Predvolené hodnoty sú aktívne v `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Príklad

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

Potom to nazvite ako každé kombo: `{"model":"fusion-panel","messages":[...]}`.

## Virtual Auto-Combo Factory

Auto Combo engine nevyžaduje preddefinované kombá. Namiesto toho `open-sse/services/autoCombo/virtualFactory.ts` zostavuje kandidátov za chodu:

1. Stiahne `getProviderConnections({ isActive: true })` (všetky povolené pripojenia)
2. Filtruje používateľov s platnými povereniami (kľúč API alebo token OAuth ktorého platnosť nevypršala cez `hasUsableOAuthToken()`)
3. Krížové odkazy s `getProviderRegistry()` pre dostupnosť modelu + ceny
4. Pre každú n-ticu `(provider, model, connection)` vytvorí `VirtualAutoComboCandidate`
5. Vyberie `connection.defaultModel` (alebo prvý model registra) ako cieľ odoslania
6. Boduje každého kandidáta pomocou 16-faktorového `scorePool()` a váhového balíka variantu
7. Vráti výsledné `AutoComboConfig` v pamäti pre `handleComboChat()` — nikdy nepretrvalo na DB

To znamená** pridaním nového poskytovateľa s povoleným `auto/*` sa automaticky rozšíri skupina kandidátov** — nie je potrebná žiadna manuálna kombinovaná úprava. Virtuálne kombo je prestavané na základe požiadavky, takže novo pridané alebo nové zdravé spojenia sú okamžite vyzdvihnuté.

Kandidátsky zostavovateľ opätovne používa dekódované synchronizované riadky a riadky vlastného katalógu iba vtedy, keď sa aktuálna hodnota SQLite nemení. Neukladá do vyrovnávacej pamäte fond kandidátov, takže úpravy katalógu a odstránenie sa prejavia v ďalšej zostave.

## Samooprava

- **Dočasné vylúčenie**: Skóre < 0.2 → vylúčenie na 5 min. (progresívne predlžovanie, max. 30 min.)
- **Zohľadnenie ističa**: OPEN → automaticky vylúčené; HALF_OPEN → skúšobné požiadavky
- **Režim incidentu**: >50 % OPEN → vypnutie prieskumu, maximalizácia stability
- **Obnovenie po prestávke**: Po skončení vylúčenia je prvá požiadavka „skúšobná“ so skráteným časovým limitom

## Prieskum banditov

5 % žiadostí (konfigurovateľných) je smerovaných k náhodným poskytovateľom na preskúmanie. Vypnuté v režime incidentov.

Konverzácia, ktorá už má použiteľný účet, sa nezúčastňuje náhodných žrebovaní: neposúva ju ani prieskum, ani rotácia medzi blízkymi skóre, pretože presun stojí upstream prompt cache. Zostáva na modeli, na ktorom sa otvoril, aj keď je k dispozícii lacnejší: cenová výhoda iného modelu sa nepočíta do presunu a vyššia cena sa stále počíta proti tomuto modelu. Zmení model, keď je skóre iného kandidáta aspoň o 0,1 vyššie bez tejto výhody (napríklad boli merané obaja a druhý je oveľa rýchlejší), keď je jeho model nad rozpočtom požiadavky, alebo keď je jeho účet pozastavený, mimo kvóty alebo mimo zoznamu kľúča API. Model bez meranej latencie je hodnotený ako predpokladaná; ak sa predpokladá jedna strana tohto porovnania, druhý model sa nepočíta ako rýchlejší ako ten, ktorý sa používa. Stále sa zúčastňujú nové konverzácie, rovnako ako každá požiadavka, keď je zapnuté `disableSessionStickiness`. To platí pre smerovače `rules` a `score`.

## API

Existuje** žiadny vyhradený koncový bod `POST /api/combos/auto`** — Auto-Combo sa spotrebuje dvoma spôsobmi:

1. **Zero-config (odporúčané):** Pošlite akúkoľvek žiadosť o dokončenie rozhovoru pomocou `model: "auto"` alebo `model: "auto/<variant>"`. Virtuálna továreň zostaví kombináciu na základe požiadavky — bez trvalosti, nie sú potrebné žiadne volania API.

2. **Pretrvávajúce kombo so `strategy: "auto"`:** Vytvorte bežné combo cez `POST /api/combos` a nastavte `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Použije sa rovnaký systém hodnotenia; kombo je uložené v `combos` a opakovane použiteľné pomocou ID.

Na zistenie `GET /api/combos/auto` uvádza každý variant s vyriešenou kandidátskou skupinou plus `context_length` / `max_output_tokens` — MAX cez okná kandidátskej skupiny. Klienti (napr. plugin opencode) musia inzerovať tieto hodnoty namiesto `0`: nulový kontext úplne zakáže automatické komprimovanie opencode, čím umožní reláciám rásť, kým vyčistenie histórie brány nezničí kontext. MAX je bezpečné inzerovať, pretože kontextový predbežný filter automatického kombinovania smeruje príliš veľké požiadavky na kandidátov s veľkým oknom.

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

### Stratégie automatického smerovača

Pretrvávajúce kombá `strategy: "auto"` môžu nastaviť `config.routerStrategy` (alebo staršie `config.auto.routerStrategy`) na jednu z:

- `rules` — predvolené vážené bodovanie
- `score` — vyberie najvyššie nakonfigurované vážené skóre. Presné väzby zachovávajú konfigurované poradie kandidátov; existujúce vzorky `explorationRate` z celého radu. Prebiehajúca konverzácia zostáva na svojom modeli, pokiaľ iný nezíska aspoň 0,1 vyššie skóre bez započítania nižšej ceny.
- `cost` / `eco` — najlacnejší zdravý poskytovateľ
- `latency` / `fast` — najnižšia latencia p95 s penalizáciou za spoľahlivosť
- `sla-aware` / `sla` — uprednostňujú kandidátov, ktorí spĺňajú latenciu p95, chybovosť a voliteľné náklady SLOs
- `lkgp` — posledný známy dobrý poskytovateľ ako prvý
- `nadir` — opýtajte sa rozhodnutia [Nadira](https://getnadir.com) API ktorý model v skupine potrebuje výzva; opt-in, fail-open to `rules`
- `decision` — opýtajte sa nakonfigurovaného rozhodcu (TypeSafe System One, vaše vlastné rozhodnutie URL alebo jeden z vlastných modelov komba), ktorý model v skupine vyhovuje požiadavke; za predvolene vypnutým príznakom `COMBO_DECISION_ROUTER_ENABLED`, zlyhanie pri `rules`

### Stratégie smerovača podrobne

Auto-kombo motor odhaľuje 7 zásuvných**RouterStrategy** implementácie, ktoré môžete zameniť cez `config.routerStrategy` (alebo staršie `config.auto.routerStrategy`). Každá stratégia vyberie jedného poskytovateľa zo skupiny kandidátov s daným `RoutingContext` (typ úlohy, rady tool/vision, odhad tokenu, voliteľná politika SLA, voliteľný poskytovateľ posledného známeho dobrého).

#### 1. `rules` (predvolené) — 16-faktorové vážené bodovanie

Zabalí existujúci nástroj na hodnotenie. Odfiltruje kandidátov na ističe `OPEN`, potom spustí `scorePool()` s aktuálnym typom úlohy a `getTaskFitness()` a vyberie poskytovateľa s najvyšším skóre.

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

**Kedy použiť** : Predvolené. Použite, keď chcete vyvážený kompromis medzi všetkými signálmi.

**Alias** : `rules` (bez aliasu)

---

#### 2. `cost` / `eco` — najlacnejší zdravý poskytovateľ

Zoradí zoznam kandidátov podľa `costPer1MTokens` (vzostupne) a vyberie najlacnejšieho. Najprv odfiltruje kandidátov `OPEN`.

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

**Kedy použiť** : Nákladovo citlivé pracovné zaťaženie, dávkové spracovanie alebo úlohy na pozadí.

**Aliasy** : `cost`, `eco`

---

#### 3. `latency` / `fast` — najnižšia latencia p95 s penalizáciou za spoľahlivosť

Zoradené podľa `p95LatencyMs + (errorRate * 1000)`. Pokuta za chybovosť zabezpečuje, že nespoľahliví poskytovatelia sú zaradení nižšie, aj keď je ich nominálna latencia nízka.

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

**Kedy použiť** : Pracovné záťaže citlivé na latenciu, ako je chat v reálnom čase, automatické dopĺňanie alebo interaktívni asistenti kódovania.

**Aliasy** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO súlad

Hodnotí každého kandidáta podľa toho, ako dobre spĺňa nakonfigurovanú politiku SLO :

| Faktor          | Hmotnosť | Vzorec                                                   |
| --------------- | -------- | -------------------------------------------------------- |
| Skóre latencie  | 35%      | `threshold / max(value, ε)`                              |
| Chybové skóre   | 35%      | `threshold / max(value, ε)`                              |
| Zdravotné skóre | 15%      | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)        |
| Skóre nákladov  | 10%      | `threshold / max(value, ε)` alebo inverzne normalizované |
| Skóre stability | 5%       | inverzná normalizovaná latencia stddev                   |

Keď `hardConstraints: true`, kandidáti sú zoradení predovšetkým podľa** skóre porušenia** (do akej miery prekračujú akékoľvek SLO), potom zloženým skóre. Inak je to len zložené skóre.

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

**SLA polia** (nastavené v kombinovanej konfigurácii):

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

**Kedy použiť** : Produkčné úlohy s prísnou latenciou, chybovosťou alebo rozpočtom nákladov.

**Aliasy** : `sla-aware`, `sla`

---

#### 5. `lkgp` — posledný známy dobrý poskytovateľ ako prvý

Skúša** posledný známy dobrý poskytovateľ** (ak je nastavené), potom sa vráti späť k stratégii `rules`. Užitočné pre priľnavosť relácie — rovnaký poskytovateľ spracováva následné požiadavky v konverzácii.

Keď má cena najväčšiu váhu (balenie `cost-saver` alebo vlastné váhy, ktoré robia to isté), hodnotí modely tohto poskytovateľa a vyberie ten najlepší. Rýchlosť sa počíta iba raz, keď každý z týchto modelov má nameranú latenciu. Konverzácia zostáva na svojom aktuálnom modeli, pokiaľ iný jednoznačne nevyhrá. S akýmikoľvek inými závažiami vyberie prvý model v bazéne.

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

**Kedy použiť** : Viacotáčkové konverzácie, pri ktorých chcete, aby rovnaký poskytovateľ spracovával následné požiadavky (napr. pre ukladanie do vyrovnávacej pamäte, súvislosť kontextu alebo konzistentnosť cien).

**Alias** : `lkgp` (bez aliasu)

---

#### 6. `nadir` — prompt-aware výber modelu cez Nadir

Každá vyššie uvedená stratégia zoraďuje kandidátov podľa ich vlastnej telemetrie; nikto z nich žiadosť nečíta. `nadir` odošle posledný používateľský ťah plus ID modelu fondu do [Nadirovho](https://getnadir.com) rozhodnutia API (`POST /v1/bucket`) a smeruje k modelu, ktorý si Nadir vyberie z tejto ponuky (`simple` → najlacnejší schopný model, `complex` → hraničný). Pripojenie, ktoré obsluhuje tento model, stále vyberá `rules`, takže kvóta, stav a náklady sa stále rozhodujú, ktorý účet.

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

`OMNIROUTE_NADIR_API_KEY` a `OMNIROUTE_NADIR_BASE_URL` sú zálohy env pre dva reťazce. `baseUrl` je potrebný iba pre Nadir, ktorý je hostiteľom samostatne (toleruje sa koncové `/v1` ). Bezkľúčové hovory pristávajú na Nadirovej anonymnej úrovni, ktorá je obmedzená na IP. Pomocou kľúča ( [vytvorte jeden](https://app.getnadir.com/dashboard/api-keys) ) sa každé rozhodnutie zaznamená do vášho informačného panela Nadir a počíta sa ako žiadosť Nadir: prvých 50 za mesiac je zadarmo, potom si každý vyberie poplatok za žiadosť z predplateného zostatku ( [aktuálna cena](https://getnadir.com/pricing) ). Na prázdnom zostatku Nadir odpovie HTTP 402, riadok denníka nesie svoj dôvod `balance_empty` a kombinácia smeruje so `rules`, kým nedobijete. Úplné nastavenie a overenie: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Čo opúšťa pole: text poslednej správy používateľa (prvých 16 000 znakov), ID kandidátskeho modelu a značka kanála `source: "omniroute"`. Žiadna systémová výzva, história, nástroje alebo hlavičky.

Zlyhanie je otvorené pri zlyhaní: časový limit (predvolené 2000 ms), non-2xx, nedostupný hostiteľ, chybná odpoveď alebo výber mimo fondu sa riešia podľa rozhodnutia `rules` a dôvodom je predpona `NadirStrategy: fallback (…)`. Po neúspešnom hovore stratégia preskočí sieť na 30 s, takže výpadok stojí jeden časový limit na 30 s, a nie jeden na požiadavku; po 401, 402 alebo 403 (zlý kľúč alebo prázdny zostatok) čaká 5 minút. Udalosti smerovania hlásia `strategy: "nadir"` iba vtedy, keď sa Nadir skutočne rozhodol.

**Kedy použiť** : premávka so zmiešanou obtiažnosťou v bazéne, ktorý zahŕňa modelové úrovne (malý, stredný a hraničný model), kde vždy na hranici sú náklady, ktoré chcete znížiť.

**Alias** : `nadir` (bez aliasu)

---

#### 7. `decision` — zásuvný rozhodca vyberie model

`decision` pýta a** rozhodovateľ** ktorý model v skupine vyhovuje požiadavke, potom zúži skupinu na tento model a nechá `rules` vybrať spojenie (kvóta, zdravie a náklady si stále vyberú účet). Rozhodujúci prvok sa nastavuje v rozhodovacom bloku komba — `config.decision` keď sú gombíky smerovača umiestnené v hornej časti `config` (to, čo píše palubná doska), alebo `config.auto.decision` vedľa `config.auto.routerStrategy`:

| `decider`     | Kto odpovedá                                                                                                                   | Potreby                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), predvolený model `jev-latest`                               | pripojenie `typesafe` alebo kľúč env          |
| `http`        | váš vlastný rozhodovateľ na `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) alebo `"openai-chat"` (dokončenia chatu) | `baseUrl` + `model`; kľúč voliteľný           |
| `combo-model` | jeden z modelov vášho poskytovateľa, ktorý sa v procese nazýva ako sudca fúzie                                                 | `model` ako `provider/model` (bez kombinácie) |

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

Polia (overené prísnou schémou pri ukladaní a znova v čase vyžiadania):

- `decider` — `systemone`, `http` alebo `combo-model`.
- `model` — TypeSafe model, rozhodovací model vo vašom URL alebo `provider/model` volania kombinovaného modelu (až 200 znakov).
- `baseUrl` — len `http` : `http(s)` URL do 500 znakov, bez poverení, dotazu alebo fragmentu. URL smerujúce na toto OmniRoute (spätná slučka + `PORT`) je odmietnuté.
- `wire` — len `http` : `systemone` (predvolené) alebo `openai-chat`.
- `connectionId` — uložené spojenie, ktorého kľúč sa používa (iba v rámci povolených spojení volajúceho kľúča API ). Bez toho `systemone` načíta spojenie `typesafe` a každý sieťový rozhodca sa vráti k `OMNIROUTE_DECISION_API_KEY`. Neexistuje žiadne pole `apiKey` : kľúč nie je nikdy uložený v kombinácii.
- `timeoutMs` — celé číslo, 100–5000, predvolená hodnota je 2000.
- `minConfidence` — 0–1; odpoveď s nižšou istotou padá späť na `rules` (rozhodujúci, ktorý uvádza nedôveru, sa počíta ako 0).
- `descriptions` — až 50 záznamov (kľúč do 300, text do 1 000 znakov), zadaných podľa ID modelu alebo `provider/model`; nenastavené položky získajú vygenerovaný popis cenovej kategórie.

**Vlajka.** `COMBO_DECISION_ROUTER_ENABLED` (predvolené `false`) ohraničuje každého rozhodcu. Kým je vypnuté, `decision` combo nečíta žiadne poverenia, neuskutočňuje žiadne volanie a smeruje pomocou `rules`; log hovorí `fallback (disabled)`. Samotný uložený kľúč ho nikdy nezapne. Kombá bez rozhodovacieho bloku nie sú vôbec ovplyvnené.

**Čo opustí krabicu.** Iba text poslednej správy používateľa (do 8000 znakov; chat/Claude `messages` alebo Responses `input`) a ponuka ID modelov s ich popismi. Nikdy nie systémová výzva, odpovede `instructions`, nástroje, história, hlavičky alebo údaje o účte. Sieťové hovory prechádzajú cez odchádzajúce stráže poskytovateľa bez opakovania, bez presmerovaní a s limitom odozvy 64 KB. Volanie `combo-model` nie je streamované, bez nástrojov, `temperature: 0` s rozpočtom 256 tokenov; rozhodnutie začaté v rámci výzvy na rozhodnutie je odmietnuté.

**Zlyhanie** je otvorené pri zlyhaní: akékoľvek zlyhanie sa vyrieši podľa rozhodnutia `rules` a dôvod znie `decision(<decider>): fallback (<reason>)`, pričom `<reason>` je jedno z `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` alebo `no_user_text`. Po uplynutí časového limitu, chybe HTTP alebo chybe siete sa koncový bod na 30 s preskočí. Úspešný výber číta `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Žiadny URL, kľúč, výzva alebo upstream telo nedosiahne protokol.

Zostavovač kombo zobrazuje tieto polia, keď je stratégia smerovača `decision`, s vygenerovanými popismi ako zástupnými symbolmi a** Rozhodnutie o teste** tlačidlo, ktoré raz zavolá `POST /api/combos/decision-preview` s neuloženými nastaveniami (rovnaký príznak).

**Kedy použiť** : premávka so zmiešanou obtiažnosťou, kde chcete, aby úroveň na žiadosť vybral klasifikátor, ktorý si vyberiete, nie konkrétne Nadir.

**Alias** : `decision` (bez aliasu)

---

### Vlastné stratégie smerovačov

Svoju vlastnú implementáciu `RouterStrategy` si môžete zaregistrovať prostredníctvom verejného API:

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

Potom ho použite:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Sprievodca výberom stratégie smerovača

| Prípad použitia             | Stratégia   | Dôvod                                             |
| --------------------------- | ----------- | ------------------------------------------------- |
| Vyvážené pracovné zaťaženie | `rules`     | Predvolená — zohľadňuje všetky faktory            |
| Minimalizujte náklady       | `cost`      | Vždy vyberá najlacnejšie                          |
| Minimalizujte latenciu      | `latency`   | Vyberá najrýchlejšieho spoľahlivého poskytovateľa |
| Prísne SLOs                 | `sla-aware` | Filtruje podľa prahov p95/error/cost              |
| Viacotáčkový chat           | `lkgp`      | Lepivosť relácie                                  |
| Zmiešaná obtiažnosť         | `nadir`     | Vyberie úroveň modelu na výzvu                    |
| Vlastný klasifikátor        | `decision`  | Váš rozhodca vyberie model                        |

Polia podporujúce SLA:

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

## Vhodnosť pre úlohy

Viac ako 30 modelov bolo ohodnotených v rámci 6 typov úloh (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Podporuje vzory so zástupnými znakmi (napr. `*-coder` → vysoké skóre pre programovanie).

## Rekapitulácia automatických variantov

`AutoVariant` v `autoPrefix.ts` vyhlasuje** 7 hodnôt** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together s holým `auto` (spracúva ho `parseAutoPrefix()` ako `variant: undefined`) a dvoma plochými vrstvami `auto/subscription` a `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` v `builtinCatalog.ts`), existujú** 10 plochý model IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Okrem toho sa rozlišujú aj kompozície `auto/<category>[:<tier>]` a [`auto/<family>[:<tier>]`](#model-families-and-tiers) a aliasy `auto/best-*` / `auto/pro-*` v `builtinCatalog.ts`.

## Ako úrovne zapadajú do Auto-Combo

Bodovacia funkcia so 16 faktormi (`open-sse/services/autoCombo/scoring.ts`) považuje
príslušnosť k úrovni za dva signály: `tierPriority` (0.0476) a `tierAffinity` (0.0476). Úplnú
množinu `DEFAULT_WEIGHTS` nájdete v kanonickej [tabuľke faktorov bodovania](#how-it-works-persisted-auto-combos) vyššie — nastavenia pre jednotlivé balíky (ship-fast/cost-saver/quality-first/
offline-friendly) sú uvedené v tabuľke „Váhové profily jednotlivých balíkov“.

Samotná úroveň **nezaručuje**, že sa ako prvá použije úroveň 1 — ak má úroveň 1 vysokú latenciu alebo
neoptimálny pomer ceny a kvality, zvíťazí úroveň 2. Ak chcete vynútiť poradie úrovní, použite
stratégiu kombinácie `priority` a zoraďte poskytovateľov podľa úrovní.

Ak chcete výrazne uprednostniť úroveň 1 (predplatné), zvýšte váhu `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Definície úrovní a klasifikáciu poskytovateľov nájdete v dokumente [`docs/guides/TIERS.md`](../guides/TIERS.md).

## Testovanie a pokrytie

### Deterministická matica smerovania a rozhodovania (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` dokazuje smerovanie** rozhodnutie** z verejných stratégií pokrýva od začiatku do konca prostredníctvom skutočného kombinovaného potrubia s falošným upstreamom. Pokrytie zahŕňa:

- 18 z 22 verejných stratégií `ROUTING_STRATEGY_VALUES` (usporiadané, vážené, náklady, kontext, fúzia, …); `quota-weighted`, `cache-optimized`, `pipeline` a `jev` nie sú vykonávané maticou a spoliehajú sa na svoje vlastné jednotkové testy.
- `quota-share` (interné) end-to-end: DRR spravodlivosť + saturácia deprioritizácia cez skutočný šev `selectQuotaShareTarget` (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` univerzálne pokrytie všetkých cieľov.

Tento balík beží v CI (`test:integration` job) s `--test-concurrency=1` a `--test-force-exit`, takže je deterministický a nevyžaduje živé poverenia.

### Gated live smoke (NOT v CI — skutoční poskytovatelia)

| Príkaz                                 | Čo to robí                                                                     |
| :------------------------------------- | :----------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Priebežné skutočné smerovanie s `RUN_COMBO_LIVE=1`; snímky živého OmniRoute DB |
| `npm run test:combo:live:vps`          | volania HTTP proti živému serveru OmniRoute (nastavte `COMBO_LIVE_BASE_URL`)   |
| `npm run test:combo:live:vps:failover` | To isté so zámernými scenármi zlyhania                                         |

Tieto dymové testy vykonávajú skutočnú dráhu drôtu (kombo → provider → dokončenie). Sú zámerne vylúčené zo CI pretože vyžadujú živé poverenia a prístup VPS.

---

## Súbory

| Súbor                                                     | Účel                                                                                                       |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16-faktorová bodovacia funkcia, `DEFAULT_WEIGHTS`, bazénová norma                                          |
| `open-sse/services/autoCombo/taskFitness.ts`              | Vyhľadávanie fitness úloh modelu ×                                                                         |
| `open-sse/services/autoCombo/engine.ts`                   | Selekčná logika, bandita, rozpočtový strop                                                                 |
| `open-sse/services/autoCombo/selfHealing.ts`              | Vylúčenie, sondy, režim incidentu                                                                          |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 hmotnostných profilov (rýchla preprava, úspora nákladov, prvoradá kvalita, offline, spoľahlivosť, chaos) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefix parser + 6 variantov                                                                        |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Vytvára `AutoComboConfig` v pamäti zo živých spojení                                                       |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testovací hák na zosmiešňovanie registra poskytovateľov                                                    |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 stratégií)                                                                   |
| `src/sse/handlers/chat.ts`                                | Integrácia: auto-prefix skrat                                                                              |

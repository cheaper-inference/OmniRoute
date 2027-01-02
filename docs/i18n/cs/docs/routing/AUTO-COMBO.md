# OmniRoute Auto-Combo Engine (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Pro uživatele** : Hledáte rychlý začátek? Jednoduchá vysvětlení a příklady naleznete v [uživatelské příručce Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md).

<!-- -->

> Samospravující modelové řetězce s adaptivním skóringem + zero-config auto-routing

## Automatické směrování Zero-Config (předpona `auto/` )

Není vyžadováno žádné vytváření komba. Použijte `auto` nebo variantu `auto/` přímo ve svém klientovi.

### Rychlé příklady

| Model ID            | Chování                                                                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | Modely způsobilých poskytovatelů, strategie LKGP a vyvážené váhy                                                                                                   |
| `auto/coding`       | Závaží kvality pro úlohy kódování                                                                                                                                  |
| `auto/fast`         | Upřednostňuje nižší latenci a zdravé poskytovatele                                                                                                                 |
| `auto/cheap`        | Váhy pro úsporu nákladů: skóre modelů posledního známého dobrého poskytovatele; cena váží většinu, ale není to striktně nejlevnější druh                           |
| `auto/subscription` | Pouze kvóta zahrnutá v plánu, ověřená živě; prázdný fond vrátí HTTP 503, nikdy neúčtovaný záložní zdroj                                                            |
| `auto/thrifty`      | předplatné → keyless → zdarma → levné → premium, jedna příčka po druhé; může účtovat                                                                               |
| `auto/offline`      | Upřednostňuje dostupnost kvót a stav poskytovatele (balíček `offline-friendly` ); požadavky — nejsou offline inference stále směřovány ke vzdáleným poskytovatelům |
| `auto/smart`        | Kvalitní závaží s 10% mírou průzkumu                                                                                                                               |
| `auto/lkgp`         | Explicitní LKGP se stejnou vahou jako výchozí `auto`                                                                                                               |
| `auto/chaos`        | Paralelní panel s jedním modelem na poskytovatele, ve výchozím nastavení až pěti, který vrací jednu odpověď                                                        |

Hmotnostní varianty si zachovávají přilnavost LKGP, takže `fast` a `cheap` vyjadřují preference spíše než zaručování nejnižší latence nebo ceny na každý požadavek. V rámci posledního známého dobrého poskytovatele hodnotí modely pouze trasy, které váží nejvíce; ostatní používají prvního v bazénu. `auto/chaos` provádí několik upstream volání. `auto/thrifty` může využívat placenou kapacitu; návrat ke kvótě plánu závisí na obnovené způsobilosti a ochlazení připojení, nejen na době resetování. Viz [Směrování prvního předplatného](./SUBSCRIPTION_LADDER.md).

Claude Code má svou vlastní objednávku na prostém `auto`: Claude Sonnet dostane až dva pokusy, druhý na jiném účtu, pokud existuje, a pak požadavek pokračuje v obvyklém pořadí, počínaje jiným poskytovatelem, pokud jeden vyhovuje požadavku. Model Sonnet, který je pro požadavek příliš malý nebo o kterém není známo, že by četl jeho obrázky, není na prvním místě. Konverzace zachovává stejný model Sonnet, zatímco odpovídá. Vybírání a** Výchozí automatická varianta** jiný než "Poslední známý dobrý poskytovatel" (Nastavení → Routing) toto vypne, ale toto výchozí nastavení platí pro prostý `auto` od každého klienta. Ostatní klienti a trasy `auto/…` si udržují pořadí. Když Vision Bridge přesune požadavek na obrázek do modelu vidění, je to stále na prvním místě.

### Kategorie × Složení úrovně (`auto/<category>:<tier>`)

Přípony ve stylu OpenRouter jsou odděleny** jakou trasu** (kategorie) od** jak to optimalizovat** (tier), takže je můžete volně skládat (#4235 fáze B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **kategorie** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` udržet modely schopné vidění; `reasoning` zachovává modely reasoning/thinking. `coding` a `chat` nepřidávají filtr schopností. Kategorie bez chatu vybírají váhu na prvním místě před jakýmkoli přepsáním úrovně.
- **Úrovně** (vyberte bodovací váhy / filtr bazénu): `fast` (rychlé odeslání) · `cheap` (také znám jako `floor`, úspora nákladů) · `reliable` (stabilita latence + zdraví jističe) · `free` / `pro` (filtrování fondu podle úrovně modelu přes `classifyTier` — bezplatná úroveň vs. prémiová). `subscription` a `thrifty` aplikují [žebříček odběrů](./SUBSCRIPTION_LADDER.md) založený na připojení .

| Příklad                | Rozhodne se k                                                               |
| ---------------------- | --------------------------------------------------------------------------- |
| `auto/coding:fast`     | způsobilý bazén, váhy s nízkou latencí                                      |
| `auto/coding:cheap`    | způsobilý fond, váhy s úsporou nákladů (také znám jako `auto/coding:floor`) |
| `auto/reasoning:pro`   | Pouze modely reasoning/thinking, prémiová úroveň                            |
| `auto/vision`          | modely schopné vidění se závažím na prvním místě                            |
| `auto/multimodal:free` | multimodální modely, pouze bezplatná úroveň                                 |

Jakékoli platné `auto/<category>[:<tier>]` se vyřeší na vyžádání; kurátorská podmnožina je inzerována v `/v1/models` a na řídicím panelu (`AUTO_SUFFIX_VARIANTS` v `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier filtrování je** ve výchozím nastavení zavřeno** : pokud neodpovídají žádné vhodné modely, trasa je [odmítnuta s HTTP 503](#when-an-auto-route-is-refused-http-503). Filtr je `narrowPoolByCategoryTier` v `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` obnoví původní záložní category/tier na celý fond, když filtr nic neodpovídá; to může zrušit požadovanou úroveň nebo omezení schopností. Filtry modelové rodiny tuto záložní verzi nikdy nepoužívají, směrování pouze s předplatným stále vyžaduje ověřenou kapacitu zahrnutou v plánu a trasa uzavřená nastavením operátora nebo vyloučením účtu klíčem API zůstává uzavřena.

### Modelové rodiny a úrovně

`auto/<family>` uchovává pouze modely jedné rodiny od jakéhokoli připojeného poskytovatele. Výjimkou je `auto/zai`, který zachovává modely poskytovatele z.ai. Rodiny jsou `MODEL_FAMILIES` v `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` a řídicí panel uvádí všechny rodiny, kterým může připojený účet sloužit.

Některé rodiny jsou jednou linií širší rodiny:

| Širší rodina  | Udržuje            | Jeden řádek                                                      |
| ------------- | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`    | každý model GPT    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini` | každý model Gemini | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Rodiny Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` a `auto/claude-fable`) nesdílejí modely.

Rodina má stejné úrovně jako kategorie. Trasa pak zachovává modely, které odpovídají oběma částem:

| Příklad                     | Rozhodne se k                                          |
| --------------------------- | ------------------------------------------------------ |
| `auto/gpt-sol:subscription` | modely GPT Sol, pouze na účty, jejichž plán je pokrývá |
| `auto/claude-opus:cheap`    | modely Claude Opus, úsporné hmotnosti                  |
| `auto/gpt:free`             | modely GPT, pouze bezplatná úroveň                     |

Jakákoli platná `auto/<family>:<tier>` se řeší na vyžádání, ale jsou uvedeny pouze holé rodiny. Bez úrovně používá rodina výchozí váhy. Pokud žádný připojený model nevyhovuje, trasa je [odmítnuta pomocí HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Inteligence živého modelu:** automatické směrování fitness je informováno živě** Aréna ELO** žebříček +** modely.dev** data úrovně, když je zapnutý příznak `ARENA_ELO_SYNC_ENABLED` (jinak se vrátí ke statické mapě fitness).

**Jak používat:**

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

**Co se stane:**

1. OmniRoute detekuje předponu `auto/` v `src/sse/handlers/chat.ts`
2. Dotazy na všechny** aktivní připojení k poskytovateli** z databáze
3. Aplikuje filtry pověření, viditelnosti modelu a způsobilosti
4. Vytváří logické kandidáty provider/model z dostupných modelů a udržuje seznamy povolených účtů pro odeslání
5. Staví a** virtuální kombo** v paměti (neuloženo v DB)
6. Trasy využívající strategii váhového profilu + LKGP vybrané varianty

Známé modely pouze pro volání nástroje (ScaleDown Toolcall a Toolcall Fast na OpenRouter, ScaleDown Toolcall na Kilo Code) jsou vyloučeny z automaticky nalezených kandidátů, včetně záložního katalogu: nemohou vytvořit konečnou textovou odpověď. Přímé požadavky na model a explicitně nakonfigurované kombinované cíle zůstávají dostupné.

**Klíčové vlastnosti:**

- ✅** Vždy zapnuto:** Bez přepínání, bez vytváření komba, bez nutnosti konfigurace
- ✅** Dynamický:** Automaticky odráží aktuální připojené poskytovatele
- ✅** Lepivost relace:** LKGP zajišťuje prioritu posledního úspěšného poskytovatele
- ✅** S vědomím více účtů:** Logičtí kandidáti provider/model si ponechávají způsobilé seznamy povolených účtů
- ✅** Nevyžaduje se žádná uložená kombinace:** Virtuální konfigurace zůstane v paměti; normální metriky směrování a stav běhu mohou stále přetrvávat

### Když je cesta `auto` odmítnuta (HTTP 503)

Některé `auto` cesty jsou** ZAVŘENO** : když je nikdo nemůže obsloužit, OmniRoute odpoví HTTP 503 namísto vyplnění trasy ze zbytku aktivního katalogu. Požadavek se nedostane k žádnému poskytovateli a globální záložní model na něj také neodpovídá. Prázdná trasa je uzavřena, když:

- filtruje podle rodiny modelu (`auto/glm`), podle schopnosti (`auto/vision`) nebo podle úrovně `free`/`pro` (`auto/coding:free`), nebo je to `auto/subscription`;
- nastavení operátora rozhoduje o tom, kdo může sloužit: `freeAccessPolicy: "strict"` vždy ano a `hidePaidModels`, seznam viditelnosti modelu a `excludeTosAvoid`, když přeskočí model připojeného účtu, dokonce i ten, který je pozastaven nebo který `auto` vynechá;
- klíč API vylučuje účet na tomto kanálu (viz další část).

Jakákoli další prázdná trasa se stále rozšiřuje na aktivní připojení.

Když pouze chybějící načtení kvóty ponechá uzavřenou trasu prázdnou, požadavek se nejprve zeptá na kvótu a v případě potřeby obnoví přihlášení k účtu, jehož platnost vypršela. Počká až 2,5 sekundy a poté znovu zkontroluje trasu, než ji odmítne.

Trasa uzavřená pouze nastavením nebo klíčem, bez vlastního filtru, také čeká na návrat uzamčeného modelu, ve výchozím nastavení až 90 sekund, ale pouze na zámky [, na které kombo čeká](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Zámek zanechaný 429 od poskytovatele bez omezení na model v OmniRoute (například OpenAI nebo Mistral) není jedním z nich. U takového zámku a u pozastaveného účtu je odmítnutí okamžité a nese zbývající čas.

Zpráva uvádí důvod bez pojmenování účtů. Důvod se týká pouze účtů, které může klíč použít:

| Důvod                                                          | Co pomáhá                                                                                                       |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Zbývající kvóta zatím není známa                               | Zkuste to za chvíli znovu; pokud to bude pokračovat, přihlaste se znovu k účtu                                  |
| Odpovídající účty jsou pozastaveny                             | Zkuste to znovu, až pauza skončí                                                                                |
| Odpovídajícím účtům nezbývá žádná kvóta                        | Zkuste to znovu po resetování                                                                                   |
| Připojené účty patří poskytovatelům označeným ToS „vyhnout se“ | Zapněte „Zahrnout poskytovatele označené ToS: avoid in auto“ na stránce Kombinace nebo si model přímo vyžádejte |
| Aktuální nastavení směrování nebo klíč nenechají nikoho        | Změňte je nebo připojte jiný účet                                                                               |
| Žádný připojený poskytovatel neodpovídá                        | Připojte jednu nebo použijte jinou trasu                                                                        |

Když je čekání známé, odpověď nese `Retry-After`. `x-should-retry: false` říká klientovi, aby neopakoval požadavek, protože čekání je neznámé nebo delší než 60 sekund. Požadavek na streamování, který čekal, již může mít otevřené připojení: obdrží stejný důvod jako chybová událost, bez těchto hlaviček.

Modelový alias trasy `auto` dostane stejné odmítnutí, stejné čekání na kvótu a stejné vyloučené účty. Může být okamžitě odmítnut tam, kde by samotná trasa čekala na uzamčený model.

Krok uloženého komba není odmítnut: když je jeho trasa prázdná, odpovídá další krok, a pokud žádný krok nemůže, globální záložní model stále může. Na kvótu nejprve čeká obyčejný krok `auto` ; krok `auto/…` ne. Účty, které jsou klíčem vyloučeny z trasy, zůstávají mimo ni také jako krok a jako globální záložní model.

### Kontrola kandidáta na klíč (#7819, Úroveň 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = přípona za `auto/` nebo doslovné `auto` pro základní kanál) je** pouze pro čtení** koncový bod, který uvádí aktuální seznam kandidátů kanálu `auto/*` zdobený živou dosažitelností, přičemž znovu používá existující čtení odolnosti (nikdy nezpracovaný breaker `state`):

- jistič poskytovatele — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- cooldown připojení — `rateLimitedUntil` / `testStatus` na vyřešeném řádku `provider_connections` (stav `unavailable` může trvat pauzu asi o minutu, zatímco trasy již používají účet)
- model lockout — `isModelLocked(provider, connectionId, model)`

Každý kandidát také nese vlajku `excluded` tohoto klíče API. Výjimky se ukládají pro každý klíč API ( tabulka `auto_candidate_overrides`, migrace `128`) — OmniRoute je s jedním tenantem bez tabulky `users`, takže `apiKeyId` je nejbližší skutečná identita pro volajícího — a vynucuje se v tlumivce fondu kandidátů v `open-sse/services/autoCombo/virtualFactory.ts` prostřednictvím čistého, jednotkami testovaného `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`). Filtr je** fail-open** : Nenastavené apiKeyId/channel nebo selhání vyhledávání DB ponechají fond nefiltrovaný, takže operátor bez nakonfigurovaných přepsání vidí bajt směrování stejný jako před touto funkcí. Jakmile klíč vyloučí účet na kanálu, prázdný fond tam zůstane prázdný: požadavek je [odmítnut](#when-an-auto-route-is-refused-http-503), místo aby se dostal na vyloučený účet.

**Odloženo na následný problém:** na kandidáta váží + explicitní řazení (úroveň 3 — vstupy do existujících cest strategie weighted/priority ) a připnutí konkrétní strategie `combo.ts` na kanál `auto/*` (úroveň 4). Podívejte se na plán #7819 pro otevřenou otázku, zda by přepisy měly zůstat na klíč API, nebo by se měly stát globálními vzhledem k modelu s jedním tenantem.

**V zákulisí:**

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

**Implementační soubory:**

| Soubor                                                    | Účel                                                    |
| --------------------------------------------------------- | ------------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Analyzátor předpon (`parseAutoPrefix`)                  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Vytváří virtuální objekty `AutoComboConfig`             |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testovací háček pro zesměšňování registru poskytovatelů |
| `src/sse/handlers/chat.ts`                                | Integrace: auto prefix zkrat                            |
| `src/shared/constants/providers.ts`                       | vstup do systému `SYSTEM_PROVIDERS.auto`                |

## Předvolby účtu pro uložená automatická komba

Inteligentní automatický editor nabízí volitelnou možnost** Předvolby účtu** sekce. Každé připojení může být Preferované, Normální (výchozí), Rezervované nebo Vyloučené. Více připojení může sdílet vrstvu. Automaticky vybírá v rámci první vhodné úrovně a zachovává zde své chování scoring/router ; neúspěšné pokusy propadají na zbývající konkrétní účty, upřednostňované před normálními před rezervou. Toto kombo nikdy nepoužívá vyloučená připojení.

Nastavení je uloženo jako `config.accountPreferences`, klíčované spojením ID:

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

Vynechaná nebo prázdná mapa zachová stávající směrování. Předvolby nepovolují zakázaná připojení, neudělují přístup ke klíči API, neobnovují kandidáty s blokováním kvót ani neobcházejí kontroly rozpočtu. Každý pokus je omezen na jeho konkrétní připojení, takže záložní účet nemůže přeskakovat úrovně za kombinovaným routerem. Stávající afinita relace si může ponechat způsobilý účet; vyloučení účtu vázaného na nativní tah zastaví, že se otočí místo tichého střídání účtů.

Nakonfigurované předvolby používají automatickou cestu s ohledem na účet: neodesílají se neomezená kontextová mezipaměť, inteligentní potrubí, chaos a stínové zkratky. Spekulativní zajištění je pro tyto požadavky zakázáno, takže rezervní účty nemohou závodit s těmi preferovanými. Jiné kombinované strategie toto nastavení neinterpretují. Změnou kombinace z možnosti Auto zůstanou uložené předvolby pro pozdější přepnutí zpět.

## Kombinovaná jména, která odpovídají skutečnému ID modelu

Kombo, jehož `name` je identické s holým ID modelu (např. combo s názvem `gpt-5.5`), je** záměrný, podporovaný vzor** , nejedná se o chybu: je to mechanismus pro nouzovou zálohu poskytovatele na model-id dokumentovaný v [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Vzhledem k tomu, že kombinované rozlišení je kontrolováno před rozlišením holého modelu-id (`getComboForModel()` v `src/sse/services/model.ts`), je požadavek na holé id `gpt-5.5` směrován přes cíle komba (např. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) namísto přímo k jedinému poskytovateli — čímž se znovu používá priorita combo-before-rewrite vytvořená pro [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) a je regresně testována `tests/unit/responses-combo-resolution-3227.test.ts` `tests/unit/combo-name-codex-responses-rewrite.test.ts`

Vytvoření nebo přejmenování komba na název, který zastíní skutečné ID modelu, je** nikdy neodmítl** — by to narušilo tento dokumentovaný pracovní postup. Místo toho (#8530), `POST /api/combos` a `PUT /api/combos/[id]` připojí k odpovědi neblokující pole `warning` když (nový) název koliduje se skutečným ID modelu:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Při bootování `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) také zaprotokoluje jednořádkové varování `[STARTUP]` s výčtem každého existujícího komba, které zastíní ID modelu, takže operátoři, kteří na toto narazili náhodně (spíše než úmyslně, za #6940), mají signál. Detekční pomocník žije v `src/lib/combos/modelNameCollision.ts`.

## Volání vlastní kombinace od klienta

Trvalá komba (Nastavení → komba) se používají pouze tehdy, když klient odešle komba** přesné jméno** v poli `model` — není žádná fuzzy nebo částečná shoda názvu combo a žádná předpona `auto/`. Pořadí rozlišení (`getComboForModel()` v `src/sse/services/model.ts`):

1. přesná shoda combo-name (`model: "my-combo"`),
2. předpona `combo/<name>` (`model: "combo/my-combo"`),
3. model → combo glob mappings (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Dvě běžné úskalí:

- **`auto` nepoužívá vaše komba.** `auto`/`auto/*` vytváří svůj vlastní fond kandidátů s nulovou konfigurací a konzultuje trvalá komba pouze v případě, že se kombo doslova jmenuje `auto` (nedoporučuje se). Chcete-li směrovat přes kombo, pošlete jeho přesný název — ne `auto`.
- **`openrouter/auto` je skutečný placený produkt OpenRouter** ("Auto Best Available"), nikoli alias OmniRoute. Je to jediná položka statického modelu registru OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) a je účtována samostatně. Použijte Nastavení → Routing → Skrýt placené modely, abyste je vyloučili z fondů `auto`.

Viz [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) a [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) pro původní zmatek tohoto dokumentu.

### Potvrzená záloha přetížení pro komba prioritního chatu

Nastavte `config.fallbackOnlyOnConfirmedOverload` na `true` na prioritní kombinaci s přesně dvěma explicitními kroky `kind: "model"`. Toto nastavení je ve výchozím nastavení vypnuto a na ostatních kombech se nic nemění. Platí to při přímém volání této konverzační kombinace nejvyšší úrovně, nikoli na rozšířené vnořené reference komba, jiné trasy koncových bodů nebo globální výchozí hodnoty komba.

Druhý krok je způsobilý pouze po strukturovaném odmítnutí `provider_overloaded` ze JSON kompatibilního s OpenAI nebo po chybě SSE před výstupem. Samotný stav HTTP, chybějící pověření, chyby zásad a rozpočtu a chyby po obsahu, zdůvodnění nebo volání nástroje nejsou způsobilé. Krátká ohraničená sonda považuje neznámé formáty za nezpůsobilé. Toto kombo nemá žádné globální záložní nebo spekulativní odeslání. V obou větvích stále probíhá běžná kontrola autorizace, výběru připojení a požadavků, takže účet s omezenou sazbou je předán dalšímu účtu stejného modelu. Potvrzené přetížení okamžitě ukončí svou nohu, aniž by vyzkoušelo ostatní účty. Druhý model získává původní zprávy bez univerzální předávací poznámky nebo shrnutí.

### Vyberte kombinaci z výzvy

Když je `PROMPT_TAG_ROUTING_ENABLED` zapnuté (ve výchozím nastavení je vypnuto), `[tag]` na začátku uživatelské zprávy pojmenuje kombinaci, která odpovídá. Klient si ponechá vybraný jeden model a osoba při psaní přepíná kombinace:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Tento požadavek jde do kombinace `audit-pro` a poskytovatel obdrží `review the patch`.

- Značka je název kombinace, s nebo bez `combo/`. Velká a malá písmena se počítají pouze v případě, že dvě komba mají jinak stejný název.
- Nejnovější štítek je platný, dokud není napsán jiný. Klient musí odeslat celou konverzaci, jako to dělají agenti.
- Značka, která nepojmenovává žádné kombo, je prostý text: `[see the docs]` zůstane ve výzvě. Stejně tak název neaktivního komba, komba bez chatovacích modelů nebo komba, které klíč API nemusí používat.
- Požadavek musí vyžadovat kombinaci nebo cestu `auto`. Konkrétní model vždy vyhraje, i když jej mapování komba modelu → pošle do komba.
- Připnutý klíč API, `X-Route-Model`, háček před žádostí, směrování úkolu nebo vyhledávání na webu a pravidlo uvažování si mohou vybrat.
- Zpráva, která je pouze tagem, stále vybírá combo, ale ponechává si svůj text, protože někteří poskytovatelé odmítají prázdnou zprávu.

Každý, kdo umí napsat výzvu, si může vybrat libovolnou kombinaci, kterou může použít klíč API. Omezte kombinace kláves, když ostatní lidé píší výzvy.

<a id="how-it-works-persisted-auto-combos"></a>

## Jak to funguje (trvalá automatická komba)

Auto-Combo Engine dynamicky hodnotí kandidáty provider/model pomocí** 16 deklarovaných faktorů** (definováno v `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Výchozí váhy součet `1.0`; vlastní váhy jsou renormalizovány pomocí `normalizeScoringWeights()`. Tři faktory mají standardně nulovou váhu: `cacheAffinity`, `resetWindowAffinity` a `reliability`. Balíčky režimů dávají `reliability` váhu `0.03` nebo `0.04` v `reliability-first`; `quality` ve výchozím nastavení nese `0.03` a v `quality-first` a `0.02` v ostatních balíčcích. `cacheAffinity` také zajišťuje deduplikaci prompt-cache mimo vážené skóre.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Zdroj: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regenerujte přes `npm run docs:render-diagrams`). Název souboru je historický; zdroj a vykreslený diagram ukazují všech 16 faktorů deklarovaných v `DEFAULT_WEIGHTS`.

| Faktor                | Výchozí hmotnost | Popis                                                                                                                                                                                                                    |
| :-------------------- | :--------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429           | Zbývající rezerva kvóty / limitu sazby [0..1]                                                                                                                                                                            |
| `health`              | 0.1605           | Zdravotní skóre z jističe (CLOSED= 1,0, HALF_OPEN= 0,5, OPEN= 0,0)                                                                                                                                                       |
| `costInv`             | 0.1429           | Inverzní** smíšené** náklady (60 % vstup + 40 % výstupní cena tokenu, normalizováno) — levnější = vyšší skóre                                                                                                            |
| `latencyInv`          | 0.1143           | Inverzní latence p95 se normalizovala tak, aby shromáždila — rychlejší = vyšší skóre                                                                                                                                     |
| `taskFit`             | 0.0762           | Vhodnost typu úkolu (kódování, kontrola, plánování, analýza, ladění, dokumenty)                                                                                                                                          |
| `stability`           | 0.0476           | Stabilita založená na rozptylu od standardní odchylky latence — kandidát, jehož kolísání doby odezvy má nižší skóre                                                                                                      |
| `tierPriority`        | 0.0476           | Priorita na úrovni účtu — Ultra = 1.0, Pro = 0.67, standardní = 0.33, zdarma = 0.0                                                                                                                                       |
| `tierAffinity`        | 0.0476           | Afinita mezi úrovní kandidáta a úrovní doporučenou manifestem                                                                                                                                                            |
| `specificityMatch`    | 0.0476           | Shoda mezi specifičností požadavku (zjevná nápověda) a úrovní modelu                                                                                                                                                     |
| `contextAffinity`     | 0.0476           | Afinita mezi potřebou kontextového okna požadavku a kontextovým oknem modelu                                                                                                                                             |
| `sessionAvailability` | 0.0476           | dostupnost relace OAuth kandidáta připojení pro tuto relaci (`getOAuthSessionAvailability()`; skóre připojení bez OAuth 1,0)                                                                                             |
| `connectionDensity`   | 0.0476           | Rozloží zatížení mezi připojení stejného poskytovatele (anti-koncentrace)                                                                                                                                                |
| `cacheAffinity`       | 0.00             | Rendezvous-hash afinita k připojení, které pravděpodobně již obsahuje předponu prompt-cache tohoto požadavku (`open-sse/services/combo/promptCacheAffinity.ts`); ve výchozím nastavení zakázáno (#8008)                  |
| `resetWindowAffinity` | 0.00             | Předpojatost vůči připojením, jejichž okno pro obnovení kvóty je příznivé (ve výchozím nastavení zakázáno)                                                                                                               |
| `quality`             | 0.03             | Signál výstupní kvality řízený zpětnou vazbou ze sledovače kvality události směrování; kandidáti bez pozorování obdrží neutrálních 0,5                                                                                   |
| `reliability`         | 0.00             | Pozorovaný podíl úspěšnosti, `1 - failureRate`, z 24h historie používání za minimální hranicí deseti vzorků (jinak metriky v reálném čase); kandidáti bez připomínek jsou čteni jako 1.0. Ve výchozím nastavení zakázáno |

In-memory `quality` tracker (`open-sse/services/routing/quality.ts`) je po studeném restartu prázdný, takže každý kandidát získá neutrální `0.5` dokud nepřistanou první pozorování.

> **Nečitelná kvóta (#15347).** Když má poskytovatel načítání kvót, ale nevrací nic čitelného (neúspěšné načítání, chybějící pověření, použití pouze zprávou nebo chybně vytvořený snímek bez analyzovatelného `windows` a žádného konečného `percentUsed`, včetně `percentUsed: null`), kandidát získá `0` na ose `quota` a jeho konečné skóre se vynásobí vzorem `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` jako soft- `autoStrategy.ts`. pokuta. Neúspěšné čtení o použití je důkazem o telemetrii, nikoli o poskytovateli, takže se řadí přísně pod jakékoli skutečné čtení, včetně potvrzeného 100%-used, ale nikdy není tvrdě blokováno nebo vyřazeno. Poskytovatel bez omezení hlásí `unlimited: true` a hodnotí jako plnou kvótu; poskytovatel bez registrovaného nástroje pro získávání kvót nemá vůbec žádný zdroj telemetrie a zachovává výchozí hodnotu `100`.

**Součet:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` jak je deklarováno v `DEFAULT_WEIGHTS`; uživatelem konfigurované váhy jsou před vyhodnocením renormalizovány do rozdělení podle `normalizeScoringWeights()`.

## Balíčky režimů

6 předdefinovaných hmotnostních profilů v `open-sse/services/autoCombo/modePacks.ts`. Každý balíček přímo nahradí výchozí váhy, aby zkreslil výběr směrem k jednomu cíli. Každý balíček se již rovná `1.0` (`0.9999` jak je vytištěno na čtyři desetinná místa), takže `normalizeScoringWeights()` nemá nic smysluplného k opravě, když je balíček aktivní — níže uvedené hodnoty jsou pro zaokrouhlení hodnoty, které platí skóre.

| Faktor                | loď rychle | úspora nákladů | kvalita na prvním místě | offline    | spolehlivost - na prvním místě | chaosový režim |
| :-------------------- | :--------- | :------------- | :---------------------- | :--------- | :----------------------------- | :------------- |
| `quota`               | 0.1133     | 0.1133         | 0.0752                  | **0.3324** | 0.1133                         | 0.0376         |
| `health`              | 0.2667     | 0.1810         | 0.1714                  | 0.2667     | **0.3524**                     | **0.4000**     |
| `costInv`             | 0.0276     | **0.3324**     | 0.0276                  | 0.0752     | 0.0181                         | 0.0140         |
| `latencyInv`          | **0.3048** | 0.0476         | 0.0476                  | 0.0476     | 0.0476                         | 0.0186         |
| `taskFit`             | 0.0952     | 0.0952         | **0.3524**              | 0.0000     | 0.0952                         | 0.1905         |
| `stability`           | 0.0000     | 0.0476         | 0.1429                  | 0.0952     | 0.1905                         | 0.1714         |
| `tierPriority`        | 0.0376     | 0.0376         | 0.0276                  | 0.0376     | 0.0276                         | 0.0040         |
| `tierAffinity`        | 0.0000     | 0.0000         | 0.0000                  | 0.0000     | 0.0000                         | 0.0000         |
| `specificityMatch`    | 0.0000     | 0.0000         | 0.0000                  | 0.0000     | 0.0000                         | 0.0000         |
| `contextAffinity`     | 0.0095     | 0.0000         | 0.0000                  | 0.0000     | 0.0000                         | 0.0186         |
| `sessionAvailability` | 0.0476     | 0.0476         | 0.0476                  | 0.0476     | 0.0476                         | 0.0476         |
| `resetWindowAffinity` | 0.0000     | 0.0000         | 0.0000                  | 0.0000     | 0.0000                         | 0.0000         |
| `connectionDensity`   | 0.0476     | 0.0476         | 0.0476                  | 0.0476     | 0.0476                         | 0.0476         |
| `quality`             | 0.02       | 0.02           | **0.03**                | 0.02       | 0.02                           | 0.02           |
| `reliability`         | 0.03       | 0.03           | 0.03                    | 0.03       | **0.04**                       | 0.03           |

Poznámky:

- **Balíčky nesou `quality` a `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) a nahraďte hmotnostní mapu velkoobchodně (`weights = pack`, ne sloučení). `DEFAULT_WEIGHTS` nese `quality 0.03 / reliability 0`; výběr `balanced`/`default` zachová tyto výchozí hodnoty, výběr balíčku použije hodnoty balíčku výše. Na studeném fondu (zatím žádná pozorování, takže `quality 0.5` a `reliability 1`) tyto dva faktory přidávají `+0.04` pod generický balíček (`0.03 + 0.01`), `+0.045` pod `quality-first` a `+0.05` pod `reliability-first`.
- `tierAffinity`, `specificityMatch` a `resetWindowAffinity` jsou výslovně `0` v každém balíčku.
- Zdůraznění každého balíčku na první pohled:
  - **loď rychle** → latencyInv 0,3048 + zdraví 0,2667 (nízká latence, zdravá připojení)
  - **úspora nákladů** → costInv 0,3324 (nejlevnější výhra tokenů)
  - **kvalita na prvním místě** → taskFit 0,3524 + stabilita 0,1429 + kvalita 0,03, nejvyšší ze všech balení (nejlepší model pro daný úkol, konzistentní)
  - **offline** → kvóta 0,3324 + zdraví 0,2667 (maximální světlá výška bez ohledu na speed/cost)
  - **spolehlivost - na prvním místě** zdraví → 0,3524 stabilita + 0,1905 spolehlivost + 0,04, nejvyšší ze všech balíčků (nejméně překvapení)
  - **chaosový režim** zdraví → 0,4000 + taskFit 0,1905 (balíček hmotnosti `auto/chaos` přiřadí členům panelu; paralelní ventilátor tyto hmotnosti nečte a nejedná se o profil vstřikování chyb, viz [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Ovládací prvky podle požadavku (záhlaví) — #6023 / #6024 / #6025 / #3470

`auto` combo lze řídit** na žádost** přes tři hlavičky, bez mutování uložené konfigurace komba. Ty se vztahují pouze na strategii `auto` a pouze na požadavek, který je nese; uložené `modePack`/`budgetCap`/`budgetFallback` komba se použijí, když chybí záhlaví.

| Záhlaví                       | Přijímá                                                                                                                                                                                                   | Účinek                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | přednastavený alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) nebo nezpracovaný název balíčku (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Přepíše váhy bodování pro tento požadavek. `balanced`/`default` vynutí výchozí váhy (bez balení). Neznámé hodnoty jsou ignorovány (konfigurace zachována).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `X-OmniRoute-Budget`          | kladné číslo (max. USD na požadavek)                                                                                                                                                                      | Strop pevných nákladů: kandidáti, jejichž odhadované náklady je převyšují, jsou před výběrem filtrováni. Co se stane, když** každý** kandidát překračuje jej ovládá `X-OmniRoute-Budget-Fallback` níže.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (výchozí, aliasy: `cheapest-viable`, `soft`) nebo `strict` (aliasy: `block`, `hard`)                                                                                                           | `cheapest`: spadá zpět k globálně nejlevnějšímu kandidátovi, i když stále překračuje limit (starší chování). `strict`: odmítá vybrat — požadavek rychle selže se `HTTP 402` místo tichého překročení výdajů. Neznámé hodnoty jsou ignorovány.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `X-OmniRoute-Effort`          | `auto` (ostatní hodnoty vyhrazeny)                                                                                                                                                                        | U cílů OpenAI Chat Completions brána vyhodnotí `auto` na `low`, `medium` nebo `high` z poslední uživatelské zprávy, délky kontextu a výsledků nástroje před aktuálním tahem. Ignoruje události po poslední uživatelské zprávě, aby bylo úsilí stabilní ve smyčce nástroje. Explicitní klientské ovládací prvky mají přednost. Objekt `reasoning` obsahující pouze booleovský `exclude` řídí viditelnost, takže každý kombinovaný cíl může stále uplatnit své úsilí. Brána zachovává `exclude` a přidává `reasoning.effort` k cílům, které tento objekt přijímají. Záhlaví nemá žádný vliv na cíle Claude nebo Gemini (viz `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Například u `reasoning: {"exclude": true}`, primární `-medium` a záložní `-xhigh` vyžadují skryté uvažování, ale používají různé úrovně úsilí. Odeslání `reasoning: {"exclude": true, "effort": "low"}` ponechá `low` na oba pokusy. Samotný příznak viditelnosti nikdy nepřihlásí požadavek k adaptivnímu úsilí. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Rozlišení je čistá funkce (`open-sse/services/autoCombo/requestControls.ts`); vyřešené hodnoty napájejí stávající vstupy `config.modePack` / `config.budgetCap` / `config.budgetFallback` motoru. Uložené `config.budgetFallback` komba („striktní“ | „nejlevnější“) nastavuje trvalou politiku; hlavička jej přepíše pro jeden požadavek.

V případě nízkého rozpočtu se pro počáteční výběr a opakování používá stejná sada vhodných modelů bez ohledu na strategii směrovače. Pokud alespoň jeden model vyhovuje, neúspěšný pokus nepropadne do modelů, jejichž odhadované náklady přesahují strop. Pokud žádný z původních kandidátů nevyhovuje, zůstane v původním pořadí opakování pouze model(y) s nejnižším odhadem. Jinak způsobilé zotavení stejné rodiny může stále používat sourozence, který není uveden v seznamu, ale pouze se známým odhadem v rámci stropu (nebo ne vyšším než nejnižší odhad, pokud se použije měkký nouzový režim). Při přísném rozpočtu musí mít vymáhání také známý odhad v rámci stropu.

## Všechny směrovací strategie

OmniRoute's combo engine podporuje** 22 směrovacích strategií** (deklarováno v `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Samotný motor Auto Combo je vystaven v rámci strategie `auto` ; ostatní jsou k dispozici pro trvalá komba.

| Strategie           | Popis                                                                                                                                                                                                                                                                                                                                                                                     |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Seřazený seznam prvního cíle s explicitní prioritou                                                                                                                                                                                                                                                                                                                                       |
| `weighted`          | Proporcionální náhodné losování na žádost podle cílové hmotnosti; ostatní cíle se stanou záložními (viz níže)                                                                                                                                                                                                                                                                             |
| `round-robin`       | Procházejte cíle v pořadí, v lepivých dávkách (standardně 3 úspěchy na cíl; viz níže)                                                                                                                                                                                                                                                                                                     |
| `context-relay`     | Prioritní pořadí plus shrnutí předání, když se konverzace přesune na jiný účet                                                                                                                                                                                                                                                                                                            |
| `fill-first`        | Před přechodem na další vyplňte kvótu každého cíle                                                                                                                                                                                                                                                                                                                                        |
| `p2c`               | Vyzkoušejte dva cíle a upřednostněte ten zdravější, rychlejší                                                                                                                                                                                                                                                                                                                             |
| `random`            | Čerstvé Fisher-Yates zamíchat na vyžádání; po sobě jdoucí požadavky mohou začít na stejném cíli                                                                                                                                                                                                                                                                                           |
| `least-used`        | Vyberte cíl s nejmenším počtem zaznamenaných požadavků v této kombinaci (na modelový účet + )                                                                                                                                                                                                                                                                                             |
| `cost-optimized`    | Nejprve vyzkoušejte nejnižší cenu vstupního tokenu katalogu; neznámé ceny jsou poslední (nikoli konečná cena požadavku)                                                                                                                                                                                                                                                                   |
| `reset-aware` ⭐    | Skóre zbývající relace a týdenní kvóty plus naléhavost resetování; těsné vazby rotují                                                                                                                                                                                                                                                                                                     |
| `reset-window`      | Preferovat cíle, jejichž okno kvóty se resetuje co nejdříve                                                                                                                                                                                                                                                                                                                               |
| `expiry-first`      | Utraťte účet, jehož kvóta by jinak vypršela, nevyužitá jako první — nejvyšší zbytek s nejbližším termínem resetování je první                                                                                                                                                                                                                                                             |
| `headroom`          | Vyberte cíl s největším zbývajícím prostorem kvóty                                                                                                                                                                                                                                                                                                                                        |
| `quota-weighted`    | Distribuovat požadavky podle dostupnosti kvót a zatížení během letu; zachovat afinitu relace                                                                                                                                                                                                                                                                                              |
| `strict-random`     | Zamíchaný balíček na kombo: každý cíl je použit jednou před přemícháním; poslední z jednoho cyklu nikdy nezačíná další                                                                                                                                                                                                                                                                    |
| `auto`              | Použijte automatické kombo hodnocení (16faktorové) —** doporučeno**                                                                                                                                                                                                                                                                                                                       |
| `lkgp`              | Poslední známá dobrá cesta (připne se k poslednímu úspěšnému poskytovateli, pak se vrátí k pravidlům)                                                                                                                                                                                                                                                                                     |
| `context-optimized` | Nejprve vyzkoušejte největší známé kontextové okno (vyřešené limity schopností modelu)                                                                                                                                                                                                                                                                                                    |
| `cache-optimized`   | Upřednostnit vhodné připojení, které pravděpodobně obsahuje předponu výzvy v mezipaměti (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                         |
| `fusion` 🧬         | Rozprostřete paralelně panel modelů a poté pomocí porotce syntetizujte jednu odpověď (viz níže)                                                                                                                                                                                                                                                                                           |
| `pipeline`          | Spouštět cíle postupně, seřadit výstup každého kroku do vstupu dalšího kroku; je vrácena pouze konečná odpověď (#6396)                                                                                                                                                                                                                                                                    |
| `jev`               | seznam uživatelských preferencí; Jev připouští, které položky běží pro tento požadavek. První vítěz, zbytek si nechá vaši objednávku. Placené: voláno pouze když je `COMBO_JEV_STRATEGY_ENABLED` zapnuto (výchozí vypnuto); každé volání odešle ohraničený úryvek nebo vyhledávací dotaz nebo stránku URL na api.typesafe.ai. Pokud není k dispozici, vrátí se k vaší objednávce (#15276) |

⭐ = Novinka ve verzi 3.8.0 · 🧬 = Novinka ve verzi 3.8.36

Strategie `jev` provádí placená volání TypeSafe pouze v případě, že je povoleno `COMBO_JEV_STRATEGY_ENABLED`. Samotný uložený klíč TypeSafe to neumožňuje. Když je příznak vypnutý, kombo zachovává příkaz operátora, aniž by provedlo toto volání (`open-sse/services/combo/jevAsk.ts`). Když OmniRoute nenajde žádný uživatelský text k odeslání, combo také zachová toto pořadí bez volání. Čte pouze `messages`, `input` a `prompt`, takže to zahrnuje přehodnocení, požadavek na vložení, jehož `input` je seznam, obrázek v konverzaci bez textu a hledání nebo načtení stránky v kombinaci, která zvolila `jev` pouze pro chat.

Kombinace si také může vybrat `jev` pro svou trasu `search` nebo `web-fetch`. Tato trasa odešle vyhledávací dotaz nebo stránku URL do api.typesafe.ai, nikdy výsledky nebo text stránky. URL se obejde bez jeho userinfo, jeho fragmentu a parametrů dotazu, které nejsou na seznamu povolených v `open-sse/services/combo/jevWebCapabilities.ts`; jeho cesta je odeslána tak, jak je. Poskytovatel, kterého Jev vybere, běží jako první a každý další cíl zůstane ve vaší objednávce jako záložní.

### Prioritní objednávka a požadavek na kompatibilitu

`priority` začíná objednávkou uloženou v kombu. To je základní linie, nikoli příslib, že pro každý požadavek bude proveden pokus o první nakonfigurovaný cíl.

Například krátký požadavek může uložit uloženou objednávku, zatímco dlouhý požadavek může nejprve vyzkoušet model s nižším hodnocením. Pokud se odhaduje, že požadavek překročí známý kontextový limit cíle a zůstane více kandidátů, může filtr kompatibility podporovat cíle, které se zdají být vhodné. Odhad může zahrnovat vstupní i požadovaný výstupní rozpočet. Povýšené cíle si uchovávají uložené pořadí a cíle s poddimenzovaným nebo neznámým kontextovým oknem je následují, rovněž v uloženém pořadí. Poddimenzované nebo neznámé kontextové okno není samo o sobě tvrdým vyloučením. V jednom případě se stále mění pořadí cílů přizpůsobení: když je odhad nad ručním přepsáním kontextu, ale ne více než pětkrát, nejprve jdou cíle přizpůsobení s uloženým přepsáním, poté tento cíl s ručním přepsáním a poté cíle přizpůsobení, jejichž limit pochází pouze z katalogu. Uložené přepsání může pocházet z automatického zjišťování modelu a také z úprav operátorem.

Kombinovaná volba `demoteZeroOutputHeadroom`, která je ve výchozím nastavení vypnutá, umožňuje požadovanému výstupu také změnit pořadí. Je-li zapnuto, když požadavek požaduje zdůvodnění a známý výstupní strop uvažovacího cíle je roven `max_tokens`, jsou před ním zkoušeny pozdější cíle se známým větším stropem, protože uvažování může využít celý rozpočet, než začne odpověď. Zapněte jej v pokročilém nastavení komba („Nejprve zkuste modely s větším výstupním prostorem“) nebo jej nastavte v `config` komba. Globální kombo je výchozí a poskytovatel přepíše jej odmítne.

Možnost pouze změní pořadí. Nikdy nezvýší `max_tokens` klienta, takže sám odešle stejnou hodnotu do cíle s větším stropem (`open-sse/services/reasoningTokenBuffer.ts`). Větší strop se používá ve dvou případech:

- Požadavek ve formátu OpenAI směřuje k cíli ve formátu Claude s rozpočtem na numerické myšlení. Překladatel přidá tento rozpočet do `max_tokens`, až do stropu cíle (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` je nastaveno nad požadovanou hodnotu. OmniRoute poté zvedne `max_tokens` na toto patro až ke stropu cíle.

Změnu omezuje pět věcí:

- Cíl nastavený na postup pouze po vyčerpání kvóty si udržuje své místo a žádný pozdější cíl se před ním nepohne.
- V kombinaci `weighted` cíl, jehož krok má váhu `0` nikdy neposune dopředu. Zůstává záložní.
- Cíl s neznámým kontextovým oknem nikdy neprojde tím, o kterém je známo, že se hodí.
- Žádný cíl se nepřesouvá z jedné kontextové skupiny do druhé. Když se odhaduje, že požadavek překročí známý kontextový limit cíle, přizpůsobení cílů s uloženým kontextovým přepsáním vytvoří skupinu, která zůstane před těmi, které jsou pouze v katalogu, i když nezbude žádný výstupní prostor. `priority` a `auto` rozdělují skupiny pouze tehdy, když je odhad vyšší než ruční přepsání kontextu, ale ne více než pětinásobek (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` uchovává uloženou objednávku.

Tato možnost nemá žádný účinek v kombinacích `round-robin`, `jev`, `fusion` a `pipeline`. Také nezmění pořadí položek komba, které spouští vnořené kombo s `nestedComboMode: "execute"`; vnořené kombo má své vlastní nastavení. Ve strategiích jako `cost-optimized`, `least-used` a `random` se afinita rychlé mezipaměti spustí později a může znovu změnit pořadí cílů. V `context-relay` se to stane pouze tehdy, když klient odešle `prompt_cache_key`, na nejvyšší úrovni nebo v `metadata` (`open-sse/services/combo/targetResolution.ts`).

Samostatně, pokud je povoleno `evalRouting`, mohou vhodné výsledky nedávného hodnocení změnit pořadí cílů před spuštěním filtru kompatibility.

Při zkoumání změny v pořadí porovnejte pokusy o cíle pro skutečný požadavek s uloženým seznamem. Zkontrolujte směrování řízené eval a také kontextová okna a přepisy cílů. Protokol `Trying model N/M` udává pozici v pořadí pokusů požadavku, nikoli nakonfigurovaný slot. Nástroj MCP `omniroute_simulate_route` hlásí nouzový strom z nakonfigurovaného seznamu. Přijímá odhad tokenu pro výpočet nákladů, nikoli tělo požadavku, a nespouští filtr kompatibility živého požadavku. Krátká sonda nebo simulace tedy může ukázat jiný řád než dlouhý požadavek.

### sémantika `weighted`

`weighted` je a** poměrné náhodné losování na žádost** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), nikoli ekvalizér:

- Každá žádost se losuje** jeden** krok s pravděpodobností `weight / totalWeight`; zbývající kroky jsou seřazeny podle sestupné váhy jako záložní řetězec pro daný požadavek.
- Krok, jehož váha je `0` (nebo chybí), je** nikdy nekreslené** zatímco jakýkoli jiný krok má váhu > 0 — může sloužit pouze jako nouzový krok poté, co nakreslený krok selže. Jen když** vše** váhy jsou 0, výběr bude jednotný.
- Kroky, jejichž cíle jsou všechny nedostupné — jistič poskytovatele `OPEN`, ochlazení připojení, uzamčení modelu — jsou odstraněny z losování dříve, než k tomu dojde (`open-sse/services/combo/targetResolution.ts`), takže každý požadavek může dočasně vyhrát jediný zdravý krok.
- `stickyWeightedLimit` (kombinovaná konfigurace, výchozí `1` = vypnuto) připíná nakreslený krok pro tolik po sobě jdoucích úspěchů, než bude znovu vykreslen.

Pro striktní rotaci použijte `round-robin`; stejné váhy na `weighted` poskytují statistické —, nikoli striktní rovnováhu —.

### Agentický režim potrubí

`pipeline` combo s alespoň dvěma modely se může rozhodnout pro směrování planner/executor pomocí `config.agenticOrchestration.enabled`. První cíl vlastní plánování a konečné odpovědi; druhý cíl vysílá klientská nativní volání nástrojů. OmniRoute detekuje pokračování ve výsledcích nástroje z protokolu požadavku, zeptá se plánovače, zda je potřeba další kolo nástroje, a dynamicky učiní z vykonavatele nebo plánovače konečným krokem pro klienta.

Volitelné `config.agenticOrchestration.contextCompaction` aplikuje samostatný rozpočet užitečného zatížení před každým odesláním plánovače nebo exekutora. Aktivujte to explicitně:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Jedná se o serializované rozpočty znaků JSON vybrané operátorem, nikoli kontextová okna tokenů nebo garantované upstream limity. Přesný model IDs přepíše výchozí. Nad prahovou hodnotou zhutnění odstraní identické definice nástrojů, ořízne evidenci příliš velkých nástrojů pomocí výtahu a odstraní staré kompletní skupiny historie směrem k cílovému poměru. Uchovává instrukce system/developer, nejnovější požadavek uživatele, poslední kolo nástroje včetně paralelního calls/results a hlavní směrovací instrukce Gemini. Nejvyšší úrovně pokynů a nastavení nástrojů jsou zachovány. Značka vynechání zaznamenává odstraněnou historii; toto je deterministické ořezávání, nikoli sémantické shrnutí. Pokud připnutý kontext stále překračuje rozpočet, požadavek před kontaktováním modelu vrátí 413. Pokud je komprimace vypnuta nebo je pod prahovou hodnotou, požadavek prochází beze změny.

U pokračování s výsledkem nástroje OmniRoute také zastaví provádění, když dvě po sobě jdoucí dokončená kola opakují stejná volání nástroje s nezměněnými výsledky, nebo když každý explicitně označený výsledek ve dvou po sobě jdoucích kolech selhal. Změněné výsledky umožňují opakované volání (například dotazování). Strážce se resetuje na nový požadavek uživatele, seskupuje paralelní hovory do jednoho kola a podporuje Anthropic, dokončení chatu, odpovědi a historii Gemini. Plánovač obdrží důvod a vlastní konečnou odpověď, i když požaduje další kolo nástroje.

Další modely po druhém cíli jsou objednány zálohy exekutorů. Neúspěšná odezva HTTP nebo výjimka přenosu postoupí k dalšímu spouštěcímu programu, který nese stejné rozhodnutí plánovače a nativní nástroje, ale vlastní krok a vyřešené připojení daného spouštěče. První úspěšná odpověď je vrácena beze změny, včetně streamování SSE ; selhání po úspěšném spuštění streamu zde nelze opakovat. Pokud selžou všechny exekutory, vrátí se poslední selhání. Klient přeruší zastavení odeslání.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Exekutor může vydávat více nezávislých volání v jedné odpovědi. Závislá volání jsou zpracovávána v pozdějších kolech klientského nástroje a výsledku, přičemž plánovač kontroluje každý výsledek. `maxToolRounds` je výchozí `8` a přijímá `1`–`32`; jakmile je dosaženo, musí plánovač vytvořit nejlepší dostupnou konečnou odpověď. Rozhodnutí interního plánovače jsou ukládána do vyrovnávací paměti, zatímco vybraná odezva na straně klienta zachovává původní preference streamování.

### `round-robin` lepkavá dávka a rozšíření účtu

Round-robin je dávkový, nikoli jeden požadavek na krok:

- `stickyRoundRobinLimit` (kombinovaná konfigurace, poté `comboStickyRoundRobinLimit` a poté `settings.stickyRoundRobinLimit`, výchozí** 3** ) udržuje stejný cíl pro tolik po sobě jdoucích úspěchů před otočením. Nastavte přepsání komba na `1` pro rotaci jednoho požadavku. Combo editor ukazuje efektivní hodnotu a z jaké vrstvy pochází.
- `connectionAwareExpansion` (kombinovaná konfigurace, poté nastavení, výchozí** falešný** ) rozšiřuje každý krok na úrovni poskytovatele na cíle pro jednotlivé účty před rotací. Strategie skupiny B (prioritní, vážené, cyklické, náhodné, p2c, nejméně používané, nákladově optimalizované, lkgp, fill-first, striktně náhodné, kontextově optimalizované, mezipaměť optimalizované, kontextové relé, fúze, potrubí, jev) uchovávají zobrazení na úrovni poskytovatele, dokud není zapnuto. Combo editor odhaluje inherit / on / off; dědit používá globální výchozí nastavení (vypnuto).
- Směrování lokality prompt-cache (`promptCacheAffinityEnabled`, výchozí** věrný** ) změní pořadí připojených připojení, takže odpovídající klíče mezipaměti zůstanou na jednom účtu. Má přednost před cyklickou rotací a váženou rotací mezi připnutými kroky pro jednotlivé účty. Pokud potřebujete striktní rotaci, vypněte jej v Nastavení → Combo výchozí hodnoty. Neexistuje žádné přepsání jednotlivých kombinací.

Upřednostňujte rotaci více účtů na jednom modelu** jeden krok dynamického účtu** (prázdné `connectionId`, celý bazén) s lepivým limitem `1`, nikoli tři připnuté `connectionId` s. Připnuté kroky plus afinita se hroutí na stejný účet, i když počítadlo RR postupuje.

### Důvodné zdržení (přihlášení)

Ve výchozím nastavení combo potvrdí cíl streamování v okamžiku, kdy jeho první událost nese zdůvodnění. Cíl, který chvíli přemýšlí a pak je přerušen, již stream provedl, takže kombo nemůže čistě selhat. Holdback uzavírá tuto mezeru pro komba, která o to požádají:

- Potřebuje příznak funkce `COMBO_REASONING_HOLDBACK_ENABLED` (výchozí** vypnuto** ) a `retainReasoningBeforeAnswer: true` v kombech** vlastní** config. Nastavení → Combo výchozí nastavení nikdy neudělí.
- Rozsah: streaming, žádost o dokončení chatu s jednou volbou s historií ve formátu prostého textu (žádné nástroje, výsledky nástrojů nebo média), žádná vázaná relace nebo připnutý model a sekvenční odesílání (žádné zajištění, žádný chráněný prioritní cíl). Cokoli jiného zachovává dnešní chování. Běží uvnitř brány prvního výstupu pro každý cíl, takže také potřebuje časový limit pro každý cíl nad `0`: s deaktivovaným časovým limitem se zadržování neuplatní (uvažování běží jako obvykle) a běžec zaznamená varování, které pojmenuje cíl.
- Zatímco cíl posílá pouze zdůvodnění, události role nebo komentáře, stream je zadržen. Token první odpovědi, volání nástroje, odmítnutí, důvod dokončení nebo nerozpoznaný rámec jej potvrdí a každý držený bajt se jednou dostane ke klientovi v pořadí. Nanejvýš** 64 KiB** je zadržen a stále platí cílový rozpočet pro první výstup.
- Pokud je cíl při uvažování přerušen, vyprší časový limit nebo překročí limit, kombo se přesune na další cíl. Totéž se stane, když se kolo uzavře na výstupním limitu (`finish_reason` `length` nebo nezpracované `max_tokens`) pouze po uvažování: nic z tohoto cíle se ke klientovi nedostane, a když žádný pozdější cíl neodpoví, combo vrátí svou agregovanou chybu `502`. Pouze střih nebo časový limit zanechá koncept; přetečení a výstupní limit nikdy nepřesahuje jeden. Koncept je předán pouze cíli, jehož poskytovatel je uveden v `reasoningCheckpointProviders` komba, citovaný jako nedůvěryhodná data JSON v hlavní systémové zprávě s redigovanými řetězci ve tvaru pověření. Cíl, který není uveden, nebo požadavek, který by mohl volat nástroje, získá původní tělo. Podepsané, zašifrované nebo skryté zdůvodnění není nikdy součástí konceptu.
- Koncept je uložen v paměti pouze pro požadavek. Nikdy se nezaprotokoluje a odeslání, které jej přeposílá, je zpracováno jako požadavek bez protokolu: žádný protokol hovorů, zachycení kanálu nebo uchovaná užitečná zátěž požadavku udržuje tělo, které jej nese (počítadla využití a výsledky jsou stále zaznamenávány).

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

### Obnovení střiženého streamu (přihlášení)

Holdback výše řeší škrt během uvažování. Řez poté, co se část odpovědi dostala ke klientovi, je jiný případ: kombo jej může obnovit na dalším cíli.

- Potřebuje příznak funkce `COMBO_STREAM_CHECKPOINT_ENABLED` (výchozí** vypnuto** ), `resumeStreamFromCheckpoint: true` v kombech** vlastní** config a neprázdné `reasoningCheckpointProviders`; pouze pozdější cíl kótovaného poskytovatele může převzít. Nepotřebuje `retainReasoningBeforeAnswer`.
- Rozsah je stejný jako pozastavení (streamování, dokončení chatu s jedním výběrem, historie prostého textu, žádná vázaná relace nebo připnutý model, sekvenční odesílání).
- Jedna výměna na řez, povolená normálními branami, s použitím jednoho slotu `maxGlobalAttempts`. Musí odrážet přesnou kotvu z dodaného textu; klient pak obdrží pouze to, co následuje. Bez odpovídající kotvy nebo při jakémkoli selhání si klient ponechá svou předponu a získá původní selhání.

Podrobnosti, limity a přednost před pokračováním stejného cíle: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

## Strategie Fusion

`fusion` je jediná strategie, která **nevybírá** jeden cíl. Rozešle prompt
**všem modelům panelu paralelně** a poté konfigurovatelný **hodnoticí model** syntetizuje
ze všech odpovědí panelu jedinou finální odpověď. Převzato z upstream projektu `decolua/9router`
(návrh Fusion od OpenRouteru); implementace se nachází v `open-sse/services/fusion.ts`.

Jak funguje:

0. **Vynechání panelu u požadavků s nástroji** — požadavek, který obsahuje neprázdné pole `tools`
   a jehož `tool_choice` není explicitně nastaveno na `"none"`, panel zcela vynechá: je směrován
   přímo do jediného modelu (nakonfigurovaného hodnoticího modelu nebo `panel[0]`), přičemž
   `tools`/`tool_choice` jsou předány beze změny. Členové panelu nemají přístup k nástrojům
   a instrukce pro syntézu hodnoticího modelu odrazuje od generování volání nástrojů, takže
   klienti využívající agenty či volání nástrojů získají skutečné rozhodnutí o volání nástroje
   namísto syntetizované prózy (#6771).
1. **Paralelní rozeslání** (pouze požadavky bez nástrojů) — prompt je odeslán současně všem
   modelům panelu, vynuceně bez streamování a s odebranými nástroji (hodnoticí model potřebuje
   pro syntézu kompletní text).
2. **Shromažďování s kvórem a dodatečnou lhůtou** — jakmile dorazí `minPanel` odpovědí, spustí
   se krátký časovač dodatečné lhůty pro opozdilé modely; poté Fusion pokračuje s tím, co bylo
   shromážděno. Tím se omezuje dopad nejpomalejšího modelu na celkovou dobu zpracování, která
   je ohraničena pevným časovým limitem.
3. **Syntéza hodnoticím modelem** — odpovědi panelu jsou anonymizovány (`Source 1`, `Source 2`, … —
   hodnoticí model tak posuzuje obsah, nikoli značku modelu) a předány hodnoticímu modelu, který
   analyzuje shodu / rozpory / částečné pokrytí / jedinečné postřehy / slepá místa a poté
   vytvoří **jednu** autoritativní odpověď. Volání hodnoticího modelu zachovává původní příznak
   `stream` klienta i nástroje, takže streamování a následné použití nástrojů nadále fungují.
4. **Řízená degradace** — 0 odpovědí panelu → `503`; právě 1 přeživší odpověď → tato odpověď
   je vrácena přímo (není co slučovat); panel s jediným modelem odpovídá přímo.

Členem panelu může být také krok `combo-ref` (`{kind: "combo-ref", comboName: "..."}`), který
odkazuje na jiné combo — vyhodnotí se jako **jeden samostatný hlas panelu** (úplné rekurzivní
směrování do odkazovaného comba, nikoli paralelní rozeslání na vlastní cíle tohoto comba),
se stejnou ochranou proti nadměrné hloubce a cyklům, jakou již používají všechny ostatní
strategie pracující s combo-ref (#6764).

### Konfigurace

Konfiguruje se v objektu `config` daného comba (bez migrace schématu — znovu využívá
existující tabulku `combos`):

| Pole                                     | Typ      | Výchozí hodnota    | Účel                                                                                                |
| :--------------------------------------- | :------- | :----------------- | :-------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | první model panelu | Model, který syntetizuje finální odpověď                                                            |
| `config.fusionTuning.minPanel`           | `number` | `2`                | Počet úspěšných odpovědí nutných ke spuštění časovače dodatečné lhůty (omezeno na `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`             | Jak dlouho po dosažení kvóra čekat na opozdilé modely                                               |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`            | Absolutní limit, aby jeden zaseknutý model nemohl pozdržet požadavek                                |

Výchozí hodnoty jsou definovány v `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Příklad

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

Poté jej volejte jako jakékoli jiné combo: `{"model":"fusion-panel","messages":[...]}`.

## Virtuální Auto-Combo Factory

Auto Combo engine nevyžaduje předdefinovaná komba. Místo toho `open-sse/services/autoCombo/virtualFactory.ts` vytváří kandidáty za běhu:

1. Vytáhne `getProviderConnections({ isActive: true })` (všechna povolená připojení)
2. Filtry na uživatele s platnými přihlašovacími údaji (klíč API nebo token OAuth, kterému nevypršela platnost přes `hasUsableOAuthToken()`)
3. Křížové odkazy se `getProviderRegistry()` pro dostupnost modelu + ceny
4. Pro každou n-tici `(provider, model, connection)` sestaví `VirtualAutoComboCandidate`
5. Vybere `connection.defaultModel` (nebo první model registru) jako cíl odeslání
6. Boduje každého kandidáta pomocí 16faktorového `scorePool()` a váhového balíčku varianty
7. Vrátí výsledné `AutoComboConfig` v paměti pro `handleComboChat()` — nikdy nepřetrvalo na DB

To znamená** přidání nového poskytovatele s povoleným `auto/*` automaticky rozšíří kandidátskou skupinu** — není potřeba žádná ruční kombinovaná editace. Virtuální kombo je přestavěno na žádost, takže nově přidaná nebo nově zdravá připojení jsou okamžitě přijímána.

Kandidátský tvůrce znovu použije dekódované synchronizované a vlastní řádky katalogu pouze v případě, že se aktuální hodnota SQLite nezmění. Neukládá do mezipaměti fond kandidátů, takže úpravy katalogu a odstranění se projeví v dalším sestavení.

## Samoopravování

- **Dočasné vyloučení**: Skóre < 0.2 → vyloučení na 5 min (progresivní prodlužování, maximálně 30 min)
- **Zohlednění jističe**: OPEN → automaticky vyloučeno; HALF_OPEN → ověřovací požadavky
- **Režim incidentu**: >50 % OPEN → vypnout průzkum, maximalizovat stabilitu
- **Obnovení po uplynutí čekací doby**: Po vyloučení je první požadavek „ověřovací“ se zkráceným časovým limitem

## Průzkum banditů

5 % požadavků (konfigurovatelných) je směrováno k náhodným poskytovatelům k prozkoumání. Deaktivováno v režimu incidentu.

Konverzace, která již má použitelný účet, se neúčastní náhodných losování: neposouvá ji ani průzkum, ani rotace mezi blízkými skóre, protože přesun stojí upstream prompt cache. Zůstává na modelu, na kterém otevřel, i když je k dispozici levnější: cenová výhoda jiného modelu se do přesunu nepočítá a vyšší cena se stále počítá proti tomuto modelu. Změní model, když je skóre jiného kandidáta alespoň o 0,1 vyšší bez této výhody (například byly změřeny oba a druhý je mnohem rychlejší), když je jeho model nad rozpočtem požadavku, nebo když je jeho účet pozastaven, je mimo kvótu nebo je mimo seznam klíče API. Model bez naměřené latence je hodnocen předpokládanou latencí; když se předpokládá obě strany tohoto srovnání, druhý model se nepočítá jako rychlejší než ten, který se používá. Stále se účastní nové konverzace a stejně tak každý požadavek, když je zapnuto `disableSessionStickiness`. To platí pro routery `rules` a `score`.

## API

Existuje** žádný vyhrazený koncový bod `POST /api/combos/auto`** — Auto-Combo se spotřebovává dvěma způsoby:

1. **Zero-config (doporučeno):** Pošlete jakýkoli požadavek na dokončení chatu pomocí `model: "auto"` nebo `model: "auto/<variant>"`. Virtuální továrna sestaví kombo na žádost — bez persistence, bez nutnosti volání API.

2. **Trvalé kombo se `strategy: "auto"`:** Vytvořte běžné kombo přes `POST /api/combos` a nastavte `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Je použit stejný bodovací stroj; kombo je uloženo v `combos` a znovu použitelné pomocí ID.

Pro zjištění `GET /api/combos/auto` uvádí každou variantu se svým vyřešeným kandidátním fondem plus `context_length` / `max_output_tokens` — MAX napříč okny kandidátského fondu. Klienti (např. plugin opencode) musí inzerovat tyto hodnoty místo `0`: nulový kontext zcela zakáže automatické komprimování opencode a nechá relace růst, dokud historie brány nezničí kontext. MAX je bezpečné inzerovat, protože kontextový předfiltr s automatickým kombinováním směruje příliš velké požadavky na kandidáty s velkým oknem.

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

### Strategie automatického routeru

Trvalá komba `strategy: "auto"` mohou nastavit `config.routerStrategy` (nebo starší `config.auto.routerStrategy`) na jednu z:

- `rules` — výchozí vážené hodnocení
- `score` — vybere nejvyšší nakonfigurované vážené skóre. Přesné vazby zachovávají nakonfigurované pořadí kandidátů; existující vzorky `explorationRate` z celého hodnoceného fondu. Probíhající konverzace zůstává na svém modelu, pokud jiná nezíská alespoň o 0,1 vyšší skóre, aniž by se započítávala nižší cena.
- `cost` / `eco` — nejlevnější zdravý poskytovatel
- `latency` / `fast` — nejnižší latence p95 s penalizací za spolehlivost
- `sla-aware` / `sla` — preferují kandidáty, kteří splňují p95 latenci, chybovost a volitelné náklady SLOs
- `lkgp` — poslední známý dobrý poskytovatel jako první
- `nadir` — zeptejte se [Nadirova](https://getnadir.com) rozhodnutí API který model ve fondu výzva potřebuje; opt-in, fail-open to `rules`
- `decision` — zeptejte se nakonfigurovaného rozhodce (TypeSafe System One, vaše vlastní rozhodnutí URL nebo jeden z vlastních modelů komba), který model ve fondu vyhovuje požadavku; za výchozím příznakem `COMBO_DECISION_ROUTER_ENABLED` vypnuto, selhání otevření na `rules`

### Strategie routeru podrobně

Auto-kombo motor odhaluje 7 zásuvných**RouterStrategy** implementace, které můžete zaměnit přes `config.routerStrategy` (nebo starší `config.auto.routerStrategy`). Každá strategie vybere jednoho poskytovatele ze skupiny kandidátů s daným `RoutingContext` (typ úlohy, rady tool/vision, odhad tokenu, volitelná zásada SLA, volitelný poskytovatel posledního známého dobrého).

#### 1. `rules` (výchozí) — 16faktorové vážené bodování

Zabalí stávající vyhodnocovací modul. Odfiltruje kandidáty na jističe `OPEN`, poté spustí `scorePool()` s aktuálním typem úlohy a `getTaskFitness()` a vybere poskytovatele s nejvyšším skóre.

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

**Kdy použít** : Výchozí. Použijte, když chcete vyvážený kompromis napříč všemi signály.

**Přezdívka** : `rules` (žádný alias)

---

#### 2. `cost` / `eco` — nejlevnější zdravý poskytovatel

Seřadí kandidátskou skupinu podle `costPer1MTokens` (vzestupně) a vybere nejlevnější. Nejprve odfiltruje kandidáty `OPEN`.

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

**Kdy použít** : Nákladově citlivé úlohy, dávkové zpracování nebo úlohy na pozadí.

**Přezdívky** : `cost`, `eco`

---

#### 3. `latency` / `fast` — nejnižší latence p95 s penalizací za spolehlivost

Řazení podle `p95LatencyMs + (errorRate * 1000)`. Pokuta za chybovost zajišťuje, že nespolehliví poskytovatelé jsou zařazeni níže, i když je jejich nominální latence nízká.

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

**Kdy použít** : Pracovní zátěže citlivé na latenci, jako je chat v reálném čase, automatické doplňování nebo interaktivní asistenti kódování.

**Přezdívky** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO vyhovění

Hodnotí každého kandidáta podle toho, jak dobře vyhovuje nakonfigurované zásadě SLO :

| Faktor          | Hmotnost | Vzorec                                                  |
| --------------- | -------- | ------------------------------------------------------- |
| Skóre latence   | 35%      | `threshold / max(value, ε)`                             |
| Skóre chyb      | 35%      | `threshold / max(value, ε)`                             |
| Skóre zdraví    | 15%      | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)       |
| Skóre nákladů   | 10%      | `threshold / max(value, ε)` nebo inverzně normalizované |
| Skóre stability | 5%       | inverzní normalizovaná latence stddev                   |

Když `hardConstraints: true`, kandidáti jsou tříděni primárně podle** skóre porušení** (jak dalece překračují jakékoli SLO), pak složeným skóre. Jinak je to jen složené skóre.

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

**SLA pole** (nastaveno v konfiguraci combo):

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

**Kdy použít** : Produkční úlohy s přísnou latencí, chybovostí nebo rozpočty nákladů.

**Přezdívky** : `sla-aware`, `sla`

---

#### 5. `lkgp` — poslední známý dobrý poskytovatel jako první

Zkouší** poslední známý dobrý poskytovatel** (pokud je nastaveno) nejprve, pak se vrátí zpět ke strategii `rules`. Užitečné pro lepivost relace — stejný poskytovatel zpracovává následné požadavky v konverzaci.

Když má cena největší váhu (balíček `cost-saver` nebo vlastní váhy, které dělají totéž), hodnotí modely daného poskytovatele a vybírá ten nejlepší. Rychlost se počítá pouze tehdy, když má každý z těchto modelů naměřenou latenci. Konverzace zůstává na aktuálním modelu, pokud jiný jasně nevyhraje. S jakýmikoli jinými závažími vybere první model v bazénu.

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

**Kdy použít** : Víceotáčkové konverzace, kde chcete, aby stejný poskytovatel zpracovával následné požadavky (např. pro ukládání do mezipaměti, kontinuitu kontextu nebo konzistenci cen).

**Přezdívka** : `lkgp` (žádný alias)

---

#### 6. `nadir` — prompt-aware volba modelu přes Nadir

Každá výše uvedená strategie řadí kandidáty podle jejich vlastní telemetrie; nikdo z nich žádost nečte. `nadir` odešle poslední tah uživatele plus ID modelu fondu do [Nadirova](https://getnadir.com) rozhodnutí API (`POST /v1/bucket`) a směruje k modelu, který si Nadir z této nabídky vybere (`simple` → nejlevnější schopný model, `complex` → hraniční). Připojení obsluhující tento model stále vybírá `rules`, takže kvóta, stav a náklady se stále rozhodují, který účet.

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

`OMNIROUTE_NADIR_API_KEY` a `OMNIROUTE_NADIR_BASE_URL` jsou náhrady env pro dva řetězce. `baseUrl` je potřeba pouze pro Nadir s vlastním hostitelem (toleruje se koncové `/v1` ). Bezklíčové hovory přistávají na Nadirově anonymní úrovni, která je omezena sazbou za IP. S klíčem ( [vytvořit jeden](https://app.getnadir.com/dashboard/api-keys) ) je každé rozhodnutí zaprotokolováno do vašeho nadirského řídicího panelu a počítá se jako nadirský požadavek: prvních 50 za měsíc je zdarma, poté si každý vybere poplatek za žádost z předplaceného zůstatku ( [aktuální cena](https://getnadir.com/pricing) ). Na prázdném zůstatku Nadir odpoví HTTP 402, řádek protokolu nese svůj důvod `balance_empty` a combo směruje se `rules` dokud nedoplníte. Úplné nastavení a ověření: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Co opouští pole: text poslední uživatelské zprávy (prvních 16 tisíc znaků), ID kandidátského modelu a značka kanálu `source: "omniroute"`. Žádné systémové výzvy, historie, nástroje nebo záhlaví.

Chování při selhání je otevřené: časový limit (výchozí 2000 ms), non-2xx, nedostupný hostitel, chybně vytvořená odpověď nebo výběr mimo fond se vyřeší rozhodnutím `rules` a důvodem je předpona `NadirStrategy: fallback (…)`. Po neúspěšném volání strategie přeskočí síť na 30 s, takže výpadek stojí jeden časový limit za 30 s, nikoli jeden na požadavek; po 401, 402 nebo 403 (špatný klíč nebo prázdný zůstatek) čeká 5 minut. Události směrování hlásí `strategy: "nadir"` pouze tehdy, když se Nadir skutečně rozhodl.

**Kdy použít** : provoz se smíšenou obtížností na fondu, který zahrnuje úrovně modelů (malý, střední a hraniční model), kde vždy-hraniční jsou náklady, které chcete snížit.

**Přezdívka** : `nadir` (žádný alias)

---

#### 7. `decision` — zásuvné rozhodnutí vybírá model

`decision` se ptá a** rozhodce** který model ve fondu vyhovuje požadavku, pak zúží fond na tento model a nechá `rules` vybrat připojení (kvóta, zdraví a náklady si stále zvolí účet). Rozhodující prvek se nastavuje v rozhodovacím bloku komba — `config.decision` když ovladače routeru sedí v horní části `config` (co píše řídicí panel) nebo `config.auto.decision` vedle `config.auto.routerStrategy`:

| `decider`     | Kdo odpovídá                                                                                                                | Potřeby                                         |
| ------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), výchozí model `jev-latest`                               | připojení `typesafe` nebo klíč env              |
| `http`        | vaše vlastní rozhodnutí na `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) nebo `"openai-chat"` (dokončení chatu) | `baseUrl` + `model`; klíč volitelný             |
| `combo-model` | jeden z modelů vašeho poskytovatele, nazývaný v procesu jako soudce fúze                                                    | `model` jako `provider/model` (žádná kombinace) |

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

Pole (ověřená přísným schématem při uložení a znovu při požadavku):

- `decider` — `systemone`, `http` nebo `combo-model`.
- `model` — TypeSafe model, rozhodovací model ve vašem URL nebo `provider/model` volání kombinovaného modelu (až 200 znaků).
- `baseUrl` — pouze `http` : `http(s)` URL až 500 znaků, bez pověření, dotazu nebo fragmentu. URL ukazující na toto OmniRoute (zpětná smyčka + `PORT`) je odmítnut.
- `wire` — pouze `http` : `systemone` (výchozí) nebo `openai-chat`.
- `connectionId` — uložené spojení, jehož klíč je použit (pouze uvnitř povolených spojení volajícího klíče API ). Bez něj `systemone` čte připojení `typesafe` a každý síťový rozhodovatel se vrátí k `OMNIROUTE_DECISION_API_KEY`. Neexistuje žádné pole `apiKey` : klíč není nikdy uložen v kombinaci.
- `timeoutMs` — celé číslo, 100–5000, výchozí 2000.
- `minConfidence` — 0–1; odpověď s nižší spolehlivostí spadá zpět na `rules` (rozhodující, který uvádí nedůvěru, se počítá jako 0).
- `descriptions` — až 50 záznamů (klíč až 300, text až 1000 znaků), zadané pomocí ID modelu nebo `provider/model`; nenastavené položky získají vygenerovaný popis cenové kategorie.

**Vlajka.** `COMBO_DECISION_ROUTER_ENABLED` (výchozí `false`) ohraničuje každého rozhodujícího. Když je vypnuto, `decision` combo nečte žádné pověření, neprovádí žádné volání a směruje pomocí `rules`; log říká `fallback (disabled)`. Samotný uložený klíč jej nikdy nezapne. Komba bez rozhodovacího bloku nejsou ovlivněna vůbec.

**Co opustí krabici.** Pouze text poslední uživatelské zprávy (až 8000 znaků; chat/Claude `messages` nebo Responses `input`) a nabídka ID modelů s jejich popisy. Nikdy systémová výzva, odpovědi `instructions`, nástroje, historie, záhlaví nebo data účtu. Síťová volání procházejí přes odchozí stráž poskytovatele bez opakování, bez přesměrování a s limitem odezvy 64 KB. Volání `combo-model` není streamované, bez nástrojů, `temperature: 0`, s rozpočtem 256 tokenů; rozhodnutí zahájené v rámci výzvy k rozhodnutí je odmítnuto.

**Failure behavior** is fail-open: any failure resolves to the `rules` decision, and the reason reads `decision(<decider>): fallback (<reason>)`, with `<reason>` one of `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` or `no_user_text`. After a timeout, HTTP error or network error the endpoint is skipped for 30 s. A successful pick reads `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. No URL, key, prompt or upstream body reaches the log.

Tvůrce combo zobrazuje tato pole, když je strategie routeru `decision`, s vygenerovanými popisy jako zástupnými symboly a** Rozhodnutí o testu** tlačítko, které jednou zavolá `POST /api/combos/decision-preview` s neuloženým nastavením (stejný příznak).

**Kdy použít** : provoz se smíšenou obtížností, kde chcete, aby úroveň na požadavek byla vybrána klasifikátorem, který si zvolíte, nikoli konkrétně Nadirem.

**Přezdívka** : `decision` (žádný alias)

---

### Vlastní strategie routeru

Svou vlastní implementaci `RouterStrategy` můžete zaregistrovat prostřednictvím veřejného API:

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

Pak to použijte:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Průvodce výběrem strategie routeru

| Případ použití          | Strategie   | Důvod                                            |
| ----------------------- | ----------- | ------------------------------------------------ |
| Vyvážená pracovní zátěž | `rules`     | Výchozí — bere v úvahu všechny faktory           |
| Minimalizujte náklady   | `cost`      | Vždy vybírá nejlevnější                          |
| Minimalizujte latenci   | `latency`   | Vybírá nejrychlejšího spolehlivého poskytovatele |
| Přísná SLOs             | `sla-aware` | Filtruje podle prahových hodnot p95/error/cost   |
| Víceotáčkový chat       | `lkgp`      | Lepivost relace                                  |
| Smíšená obtížnost       | `nadir`     | Vybere úroveň modelu na výzvu                    |
| Vlastní klasifikátor    | `decision`  | Tvůj, kdo rozhoduje, vybere model                |

Pole s podporou SLA:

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

## Vhodnost pro úlohy

Více než 30 modelů bylo ohodnoceno napříč 6 typy úloh (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Podporuje zástupné vzory (např. `*-coder` → vysoké skóre pro programování).

## Rekapitulace automatických variant

`AutoVariant` v `autoPrefix.ts` prohlašuje** 7 hodnot** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together s holým `auto` ( `parseAutoPrefix()` zpracovává jako `variant: undefined`) a dvěma překryvnými vrstvami `auto/subscription` a `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` v `builtinCatalog.ts`), existují** 10 plochý model IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Kromě toho se rozlišují také kompozice `auto/<category>[:<tier>]` a [`auto/<family>[:<tier>]`](#model-families-and-tiers) a aliasy `auto/best-*` / `auto/pro-*` v `builtinCatalog.ts`.

## Jak úrovně zapadají do Auto-Combo

Bodovací funkce se 16 faktory (`open-sse/services/autoCombo/scoring.ts`) považuje příslušnost k úrovni za dva signály: `tierPriority` (0.0476) a `tierAffinity` (0.0476). Úplnou sadu `DEFAULT_WEIGHTS` najdete výše v kanonické [tabulce bodovacích faktorů](#how-it-works-persisted-auto-combos) — přepsané hodnoty pro jednotlivé balíčky (ship-fast/cost-saver/quality-first/offline-friendly) jsou uvedeny v tabulce „Váhové profily jednotlivých balíčků“.

Samotná úroveň **nezaručuje**, že bude Tier 1 první — pokud má Tier 1 vysokou latenci nebo neoptimální poměr ceny a kvality, zvítězí Tier 2. Chcete-li vynutit pořadí podle úrovní, použijte strategii kombinace `priority` a seřaďte poskytovatele podle úrovně.

Chcete-li výrazně upřednostnit Tier 1 (předplatné), zvyšte váhu `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Definice úrovní a klasifikaci poskytovatelů najdete v souboru [`docs/guides/TIERS.md`](../guides/TIERS.md).

## Testování a pokrytí

### Deterministická matice směrování-rozhodování (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` dokazuje směrování** rozhodnutí** z veřejných strategií pokrývá end-to-end prostřednictvím skutečného kombinovaného potrubí s předstíraným upstreamem. Pokrytí zahrnuje:

- 18 z 22 veřejných strategií `ROUTING_STRATEGY_VALUES` (uspořádané, vážené, náklady, kontext, fúze, …); `quota-weighted`, `cache-optimized`, `pipeline` a `jev` nejsou vykonávány maticí a spoléhají na své vlastní jednotkové testy.
- `quota-share` (interní) end-to-end: DRR spravedlivost + deprioritizace saturace přes skutečný šev `selectQuotaShareTarget` (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` univerzální předání pokrytí v každém cílovém počtu.

Tato sada běží v CI (`test:integration` job) s `--test-concurrency=1` a `--test-force-exit`, takže je deterministická a nevyžaduje živé přihlašovací údaje.

### Gated live smoke (skuteční poskytovatelé NOT v CI — )

| Příkaz                                 | Co to dělá                                                                   |
| :------------------------------------- | :--------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Průběžné skutečné směrování s `RUN_COMBO_LIVE=1`; snímky živého OmniRoute DB |
| `npm run test:combo:live:vps`          | volání HTTP proti živému serveru OmniRoute (set `COMBO_LIVE_BASE_URL`)       |
| `npm run test:combo:live:vps:failover` | Totéž se scénáři záměrného převzetí služeb při selhání                       |

Tyto kouřové testy procvičují skutečnou drátovou cestu (kombo → provider → dokončení). Jsou záměrně vyloučeni ze CI, protože vyžadují aktivní přihlašovací údaje a přístup VPS.

---

## Soubory

| Soubor                                                    | Účel                                                                                                                   |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16faktorová skórovací funkce, `DEFAULT_WEIGHTS`, norm                                                                  |
| `open-sse/services/autoCombo/taskFitness.ts`              | Hledání kondice modelu ×                                                                                               |
| `open-sse/services/autoCombo/engine.ts`                   | Logika výběru, bandita, rozpočtový strop                                                                               |
| `open-sse/services/autoCombo/selfHealing.ts`              | Vyloučení, sondy, režim incidentu                                                                                      |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 hmotnostních profilů (rychlá přeprava, úspora nákladů, kvalita na prvním místě, offline, spolehlivost, režim chaosu) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefix parser + 6 variant                                                                                      |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Vytváří in-memory `AutoComboConfig` z živých připojení                                                                 |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testovací háček pro zesměšňování registru poskytovatelů                                                                |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategií)                                                                               |
| `src/sse/handlers/chat.ts`                                | Integrace: auto-prefix zkrat                                                                                           |

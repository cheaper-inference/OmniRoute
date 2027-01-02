# 🗜️ Prompt Compression Guide — OmniRoute (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Úspory závisia od nástroja a vhodného obsahu v každej žiadosti. Pozrite si [prehľad kompresie README](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Povoliť a overiť kompresiu

1. OTVORENÉ** Dashboard → Kontextové nastavenia →** . Okamžitá kompresia a motor sa vypne. Zapnite rýchlu kompresiu a potom vyberte požadované motory. Napríklad vyberte** Výstup nástroja Reakcie** pre podporované výsledky nástroja na Responses API, príp**RTK** pre hlučný výstup príkazu.
2. Skontrolujte** Efektívne potrubie** na čo použije bežná žiadosť. Bežné požiadavky štandardne používajú bezpečný plán, kým sa operátor neprihlási. Zapnúť** Povoliť stratovú kompresiu bez hlavičky klienta** keď chcete, aby sa nakonfigurované stratové kroky spúšťali bez zmeny každého klienta. Túto zásadu môžete nastaviť pred zapnutím kompresie. Keď sú povolené stratové kroky, Lite môže predvolene skrátiť predchádzajúce výsledky nástroja na 2 000 znakov. Ak chcete zakázať skrátenie Lite, otvorte stránku Lite a vypnite ju** Proaktívne skráťte výsledky dlhých nástrojov** .
3. Pošlite žiadosť s vhodným obsahom a skontrolujte** Dashboard → Analytics → kompresia** . Krátka výzva alebo výsledok nástroja, ktorý motor chráni, nemusí nič zachrániť, aj keď motor beží.** Efektívne potrubie** vám povie, ktoré motory sú vybrané; Analytics vám povie, čo ušetrili. V prípade požiadavky HTTP hlavička odpovede `X-OmniRoute-Compression`, ak je prítomná, identifikuje vybratý režim a zdroj.

**Inovácia z 3.8.56:** Toto vydanie vyžaduje [prepísanie stratených krokov klienta](#per-request-override), aj keď sú jeho prepínače zapnuté. Vo verzii 3.8.57 je prihlásenie na palubnú dosku predvolene vypnuté, takže existujúce inštalácie s už vybratými kompresnými a stratovými motormi budú po inovácii naďalej používať bezpečný plán pre bežné požiadavky, kým sa operátor neobráti** Povoliť stratovú kompresiu bez hlavičky klienta** na. Stránky, ktoré ponechávajú kompresiu vypnutú, nie sú ovplyvnené.

## Prehľad

OmniRoute použije vybratý kanál rýchlej kompresie** predtým** odosielanie žiadostí proti prúdu.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Kompresné režimy

### Vypnuté

Nie je použitá žiadna kompresia. Všetky správy prechádzajú nezmenené.

### Lite Mode (~ 15% úspora, < 1 ms latencia)

Lite vykonáva čistenie formátovania a môže skrátiť predchádzajúce výsledky nástroja, keď je povolené `compressToolResults`. Bezpečný plán beží Lite s `compressToolResults: false` a zachováva jedinečný výstup nástroja doslovne.

| Technika                 | Popis                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Zlúčte po sebe nasledujúce prázdne riadky a medzery na konci                        |
| `dedupSystemPrompt`      | Odstráňte duplicitné systémové správy                                               |
| `compressToolResults`    | Ak sú povolené stratové kroky, skrátiť predchádzajúce výsledky nástroja na Lite cap |
| `removeRedundantContent` | Odstráňte opakované pokyny                                                          |
| `replaceImageUrls`       | Skráťte obrazové dáta base64 URIs                                                   |

**Najlepšie pre:** Neustále používanie, pracovné postupy kritické z hľadiska bezpečnosti.

### Štandardný režim (~ 30% úspora)

Inspired by [Caveman](https://github.com/JuliusBrussee/caveman) — odstraňuje výplňové slová a verbálne frázy pri zachovaní významu:

- Odstráni výplňové slová („prosím“, „v zásade“, „vlastne“)
- Zhusťuje verbálne frázy („aby“ → „do“, „v dôsledku“ → „pretože“)
- Strips zdvorilé rámovanie ("Bol som zvedavý, či by si mohol...", "Bolo by možné...")
- Zachováva slová pochybností ("pravdepodobne", "myslím si to"), pretože ich prestrihnutie uvádza odhad ako fakt
- 30 pravidiel regulárneho výrazu + vyladených pre výzvy na kódovanie

**Najlepšie pre:** Denné pracovné postupy kódovania, tímy, ktoré si uvedomujú náklady.

### Agresívny režim (~ 50% úspora)

Inteligentná správa histórie pre dlhé relácie:

- **Starnutie správ** — staršie správy sa postupne komprimujú
- **Kompresia výsledku nástroja** — dlhé výstupy nástroja skrátené alebo elidované (čiary first/last, filtrovanie zhodných riadkov, zhutnenie kľúča JSON )
- **Ochrany štrukturálnej integrity** — zaisťuje, že páry `tool_use` + `tool_result` zostanú konzistentné
- **Povedomie o kontextovom okne** — rešpektuje limity tokenov pre jednotlivé modely

**Najlepšie pre:** Rozšírené relácie ladenia, veľké databázy kódov.

### Ultra režim (~ 75% úspora)

Maximálna kompresia pre token-kritické scenáre:

- **Heuristické prerezávanie** — skóre-based token prerezávanie prózy
- **Zachovanie štruktúry** ohradené bloky kódu —, vložený kód, URLs a identifikátory sú označené ako náhrobné kamene a doslovne prešité, nikdy sa neorezávajú
- **Voliteľná úroveň SLM** — malý lokálny model môže pri konfigurácii upraviť slivku
- Nezávislé od agresívneho režimu: nespúšťa starnutie správ, kompresiu výsledkov nástroja ani záložný sumár (iba zlyhanie vrstvy SLM môže smerovať záložný prechod cez agresívne)

**Najlepšie pre:** Keď opakovane narážate na kontextové limity.

### RTK režim (60-90% upstream rozsah)

Režim RTK je optimalizovaný pre podrobné výstupy nástrojov, ktoré sa objavujú v reláciách kódovacieho agenta:

- Zisťuje triedy command/output ako `git status`, `git diff`, `git log`, testovacie bežce, zostavy TypeScript/Vite/Webpack, ESLint/Biome/Prettier, npm audit/installs, protokoly Docker, infra výstup a generický shell výstup
- Aplikuje balíčky filtrov JSON od `open-sse/services/compression/engines/rtk/filters/`
- Importuje filtre schémy RTK TOML v1 z projektov alebo globálnych súborov `filters.toml` s overením vloženým testom a dôverou pre súbory projektu
- Dodáva 56 vstavaných filtrov s vloženými overovacími vzorkami
- Odstraňuje ovládacie sekvencie ANSI, indikátory priebehu, opakované riadky a neakčný šum
- Zachováva zlyhania, chyby, varovania, zmenené súbory, súhrny a koniec dlhého výstupu
- Podporuje filtre projektov s dôveryhodnou bránou, globálne filtre a voliteľnú obnovu surového výstupu

**Najlepšie pre:** Relácie agenta s prepismi shell, build, test, git, grep a výstup súborov.

### Skladaný režim (vhodný rozsah 78 – 95 %)

Skladaný režim spúšťa viacero motorov v poradí. Vstavaný** Štandardné sporenie** profil začína na `session-dedup → lite`. Príklad zásobníka pre hlučný výstup nástroja a podrobnú prózu je:

```txt
RTK -> Caveman
```

Toto poradie najprv zachováva kompaktný výstup terminal/tool a potom použije Cavemanovu sémantickú kondenzáciu na zostávajúcu výzvu v prirodzenom jazyku. Skladané potrubia je možné konfigurovať globálne alebo prostredníctvom kombá komprimácie priradených kombám smerovania.

**Najlepšie pre:** Zmiešaný kontext s veľkými protokolmi nástrojov a ľudskými pokynmi alebo súhrnmi asistentov.

---

## Upstream Savings Math

OmniRoute dokumentuje úspory kompresie z dvoch zdrojov: referenčné hodnoty projektu a vlastné zloženie motora OmniRoute.

| Zdroj     | Tu použité číslo README proti prúdu                                                                                             |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Jaskyniar | `~75%` menej výstupných tokenov, `65%` benchmark priemerné úspory výstupu, rozsah `22-87%` a nástroj na kompresiu vstupu `~46%` |
| RTK       | úspora príkazov `60-90%` ; vzorové tokeny `~118,000 -> ~23,900` relácie alebo uložené `79.7%` (`~80%`)                          |

Pre prekrývajúce sa užitočné zaťaženia tool/context príklady RTK a Caveman ukladajú motory:

```txt
RTK -> Caveman
```

Kombinované úspory sú multiplikatívne, nie aditívne:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Toto číslo `78-95%` platí, keď RTK aj Caveman môžu znížiť rovnaké užitočné zaťaženie input/context. Výstupný režim odozvy Cavemana je samostatný: ak je povolený, použite vlastné úspory výstupu Cavemana (priemer `65%`, nadpis `~75%`, rozsah `22-87%` ). Celková úspora fakturácie závisí od vášho mixu prompt/output.

### Čo vlastne znamená „oprávnené“.

Rozsah nadpisov 15 – 95 % je skutočný, ale vzťahuje sa len na** nadbytočné alebo verbózne** obsah — opakované chybové riadky, zostavovací protokol, ktorý spamuje rovnaké varovanie, nadmerný výpis `grep` /file-read. áno** nie** znamená, že každá žiadosť ušetrí toľko.

Empiricky overené (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): beh `stacked` (RTK + Caveman) proti bloku `tool_result` antropického tvaru obsahujúcemu 300 vytvorených rovnakých chybových riadkov** Úspora tokenov 95,93 % / úspora 96,26 % znakov** — priamo v inzerovanom rozsahu. Ale rovnaký kanál beží proti normálnemu, neredundantnému výstupu nástroja (čistý zoznam zhôd `grep`, krátky súbor na čítanie, obyčajný konverzačný text) správne vytvára** takmer nulové úspory** , pretože nie je potrebné nič opakovane odstraňovať a `validateCompression()` (`validation.ts`) odmieta odoslať prepis, ktorý by vypustil alebo zmenil bloky kódu, URLs, nadpisy, verzie alebo konštantné identifikátory VELKÝMI PÍSMENAMI.

Toto je očakávané, bezpečné správanie, nie chyba: relácia kódovania, ktorá väčšinou reads/greps čisté súbory, zaznamená skromné celkové úspory aj s plne povolenou kompresiou, zatiaľ čo relácia, ktorá zasiahne zlyhávajúcu slučku alebo chatrný linter, zaznamená celý rozsah 78-95% tejto prevádzky. Nepoužívajte nízke agregované percento úspor jednej relácie, pretože kompresia dôkazov je nesprávne nakonfigurovaná — najskôr skontrolujte, či bol výstup základného nástroja skutočne nadbytočný.

---

## Vizualizácia úspory tokenov

```
Bez kompresie:       47K tokenov odoslaných do LLM
S Lite:              40K odoslaných tokenov          (úspora 15% — bezpečné, vždy zapnuté)
So Standard:         33K odoslaných tokenov          (úspora 30% — pravidlá caveman-speak)
S Aggressive:        24K odoslaných tokenov          (úspora 50% — starnutie + sumarizácia)
S Ultra:             12K odoslaných tokenov          (úspora 75% — heuristické orezávanie)
S RTK:               19K-5K odoslaných tokenov       (úspora 60-90% na výstupe príkazov/nástrojov)
So Stacked:          10K-2.5K odoslaných tokenov     (rozsah 78-95% pre vhodné dáta RTK+Caveman)
```

---

## Konfigurácia

### Dashboard

OTVORENÉ** Kontext** na palubnej doske:

- **Jaskyniar** Výber režimu —, jazykové balíčky, náhľad a globálne predvolené hodnoty
- **RTK** Ukážka príkazového filtra —, bezpečnostné nastavenia RTK a katalóg filtrov
- **Kompresné kombá** — pomenoval motor pipelines priradený ku kombám smerovania
- **Nastavenia** hlavný prepínač —, výber motora, možnosť voľby stratovej kompresie a prah automatického spustenia

### Prepísanie podľa kombinácie

In** Prístrojová doska → Context → Compress Combos** , priraďte komprimačné kombo ku smerovaciemu kombu:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

To vám umožní používať skladovanú kompresiu u poskytovateľov free/coding a zároveň zachovať zjednodušený režim pri platených odberoch.

Toto priradenie "Per-Combo Override" sa líši od ovládacieho prvku** routing-combo kompresný režim** prepísať (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Odpovede — schéma poľa akceptuje aj `rtk`, `stacked` a `omniglyph`) — toto prepísanie nevyberá pomenované kompresné kombinované potrubie; len nastaví pole `compressionMode` konzultované `resolveCompressionPlan`. Dá sa nastaviť buď na kombinovanej karte (`Dashboard → Combos`), alebo, od #6760, na kombo smerovania v zozname "Priradiť k smerovaniu" na `Dashboard → Context & Cache → Compression Combos`, hneď vedľa začiarkavacieho políčka priradenia kanála zdokumentovaného vyššie. Oba povrchy pretrvávajú cez rovnaký koncový bod `PUT /api/combos/{id}`.

### Prepísanie podľa požiadavky

Ak chcete použiť nakonfigurovaný plán, vynechajte `x-omniroute-compression`, pričom stratové kroky sa preskočia, pokiaľ sa operátor neprihlásil. Odošlite hlavičku na prepísanie plánu pre požiadavku HTTP alebo pri Codex handshake Responses WebSocket nastavte prepísanie pre každé zapnutie tohto pripojenia. Globálne prepínače a prepínače pre jednotlivé klávesy stále platia; hlavička nemôže znova zapnúť kompresiu. Kľúč s explicitným zoznamom motorov obmedzuje motory, ktoré môže žiadosť použiť.

| Hodnota       | Effect                                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| `off`         | Žiadna kompresia pre túto požiadavku.                                                                      |
| `default`     | Predvolený profil odvodený z panela (ignoruje aktívny profil). Stratové motory sú ponechané.               |
| `safe`        | Použite nakonfigurovaný plán s odstránenými stratovými krokmi.                                             |
| `allow-lossy` | Ponechajte si plán operátora tejto požiadavky vrátane súhrnov, filtrov relevantnosti a prepisov štýlu.     |
| `engine:<id>` | Jediný motor, keď je povolený, napr. `engine:rtk`. Toto je prihlásenie na základe žiadosti pre daný motor. |
| `<combo>`     | Pomenovaná kombinácia, zhodná najprv podľa názvu (nerozlišujú sa malé a veľké písmená), potom podľa ID.    |

Napríklad `x-omniroute-compression: engine:codex-responses` vyberie povolené** Výstup nástroja Reakcie** motora. `x-omniroute-compression: allow-lossy` zachováva nakonfigurovaný plán. Názvy holého režimu, ako napríklad `standard` nie sú selektory, pokiaľ uložený kompresný profil nemá tento názov. Nerozpoznané hodnoty sa ignorujú, takže požiadavka sa riadi nakonfigurovanou politikou.

Keď sa stratové predvolené nastavenie, automatické spustenie alebo prepísanie smerovania zníži, OmniRoute zachová rozpoznané bezstratové kroky z nakonfigurovaného skladaného potrubia v poriadku. Späť na `session-dedup → lite` sa vráti iba vtedy, keď neprežije žiadny nakonfigurovaný bezstratový krok.

Panel Nastavenia** Efektívne potrubie** náhľad zobrazuje plán pre bežné požiadavky a ak je nakonfigurovaný, samostatný plán pre požiadavky, ktoré spĺňajú prah automatického spustenia.

Použitý plán sa odrazí späť v hlavičke odpovede `X-OmniRoute-Compression: <mode>; source=<source>`, kde `<source>` je jedno z `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` alebo `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Čo sa chráni

Kompresný mechanizmus **vždy zachováva:**

- ✅ Bloky kódu (ohraničené aj vložené)
- ✅ URL adresy a cesty k súborom
- ✅ Štruktúry JSON a štruktúrované údaje
- ✅ Identifikátory a chránené technické tokeny
- ✅ Matematické výrazy
- ✅ Definície volaní nástrojov/funkcií
- ✅ Systémové prompty (v režime lite)

Obnova surového výstupu RTK rediguje bežné API kľúče, bearer tokeny, tokeny Slacku, prístupové kľúče AWS,
heslá, tokeny a tajné údaje predtým, než sa čokoľvek trvalo uloží.

---

## Štatistiky kompresie

Každá komprimovaná požiadavka obsahuje štatistiky v serverových protokoloch:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Plán fáz

| Fáza    | Režimy                                                                                                                                                                 | Stav      |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Fáza 1  | Vypnuté, Lite                                                                                                                                                          | ✅ Vydané |
| Fáza 2  | Standard, Aggressive, Ultra                                                                                                                                            | ✅ Vydané |
| Fáza 3  | RTK, Stacked, kombinácie kompresie                                                                                                                                     | ✅ Vydané |
| Fáza 4  | Štýly výstupu, Ultra na úrovni SLM, evaluačná infraštruktúra                                                                                                           | ✅ Vydané |
| Fáza 4C | Adaptívny rozpočet kontextu („ovládač“) — výpočtový mechanizmus + API (`contextBudget` na `PUT /api/settings/compression`) + ovládacie prvky režimu/politiky na paneli | ✅ Vydané |

---

## Poďakovanie

Pravidlá kompresie režimu Standard sú inšpirované projektom **[Caveman](https://github.com/JuliusBrussee/caveman)** od autora **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — virálnym projektom „prečo používať veľa tokenov, keď stačí málo“. Caveman uvádza o `~75%` menej výstupných tokenov, priemernú úsporu výstupu v benchmarkoch na úrovni `65%`, rozsah výstupných úspor `22-87%` a nástroj na kompresiu vstupu s úsporou `~46%`.

Režim RTK je inšpirovaný projektom **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** od **[RTK AI](https://github.com/rtk-ai)** — vysokovýkonným projektom kompresie výstupu príkazov pre terminál, zostavovanie, testovanie, git a filtrovanie výstupu nástrojov. RTK uvádza úsporu `60-90%`, pričom ukážková relácia v jeho README dosahuje úsporu `~80%`.

---

## Pokročilé kompresné systémy

Okrem 7 režimov opísaných vyššie (zdroj akceptuje aj režimy `codex-responses` a `omniglyph`, ktoré táto príručka nepokrýva), nižšie uvedené časti pokrývajú funkcie, ktoré fungujú v rámci týchto režimov alebo popri nich: Kompresia výsledkov nástroja a progresívne starnutie sú kroky 1 a 2 agresívneho motora (agresívny režim a krok `aggressive` stohovaného potrubia), režim Cachegraded Pipeline je spustený `aggressive` a `ultra` až `standard` pre poskytovateľov ukladania do vyrovnávacej pamäte, keď je kompresia zapnutá, a režim výstupu a štýly výstupu Caveman sú voliteľné systémové pokyny, ktoré sú predvolene vypnuté a ktoré tvarujú výstup modelu namiesto kompresie požiadavky.

### Cache-Aware Compression

Niektorí poskytovatelia (napríklad Anthropic s rýchlym ukladaním do vyrovnávacej pamäte) podporujú** rýchle ukladanie do vyrovnávacej pamäte** , čo im umožňuje uložiť časti výzvy do vyrovnávacej pamäte, aby sa znížili náklady a oneskorenie. Keď je povolené ukladanie do vyrovnávacej pamäte, môže v skutočnosti agresívna kompresia** ublížiť** výkon, pretože zmení tokeny uložené vo vyrovnávacej pamäti, čím zruší platnosť vyrovnávacej pamäte.

Modul `cachingAware.ts` to rieši pomocou** zisťovanie kontextu ukladania do vyrovnávacej pamäte** a** úprava stratégie kompresie** podľa toho.

#### Ako to funguje

1. **Zistiť kontext ukladania do vyrovnávacej pamäte** — Skenuje telo požiadavky na značky `cache_control`
2. **Identifikujte poskytovateľov ukladania do vyrovnávacej pamäte** — Skontroluje, či cieľový poskytovateľ podporuje ukladanie do vyrovnávacej pamäte
3. **Upravte stratégiu** — Downgrade `aggressive`/`ultra` na `standard` pre poskytovateľov ukladania do vyrovnávacej pamäte
4. **Preskočiť výzvu systému** Systémové výzvy — sa zvyčajne ukladajú do vyrovnávacej pamäte, takže ich nekomprimujte

Pomocník stratégie tiež vráti príznak `deterministicOnly`, ale tvorca plánu spotrebuje iba stratégiu — nič po prúde nečíta príznak dnes.

#### Príklad kódu

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Kedy použiť

Cache-aware kompresia je** vždy zapnuté** — nie je potrebná žiadna konfigurácia. Spustí sa vždy, keď je zapnutá kompresia a cieľový poskytovateľ podporuje rýchle ukladanie do vyrovnávacej pamäte (Anthropic, OpenAI atď.); explicitné značky `cache_control` sa nevyžadujú — downgrade spúšťa samotný poskytovateľ vyrovnávacej pamäte a samotné značky to nikdy nerobia (detekcia značiek dodáva telemetriu vyrovnávacej pamäte, nie rozhodnutie o stratégii).

OpenRouter sa počíta ako poskytovateľ ukladania do vyrovnávacej pamäte iba pre modely `anthropic/*` : požiadavky zachovávajú body prerušenia `cache_control`, ktoré klient odoslal (najviac 4) a strážca chráni predponu, zatiaľ čo každá druhá rodina OpenRouter (`openai/`, `google/`, `qwen/`, ...) zostáva bez ochrany a nestrážená.

#### Stabilita predpony (rotačné body)

Poskytovateľ priraďuje predponu vo vyrovnávacej pamäti podľa obsahu, nie podľa miesta, kde sa nachádza bod prerušenia —, ale bod prerušenia rozhoduje o tom, ktorá predpona sa uloží do vyrovnávacej pamäte** vôbec** . Keď klient posúva svoj bod prerušenia každé kolo (Claude Code označuje predposlednú správu), transformácia, ktorá sa správa inak na označenom bloku, vytvorí telo, ktorého prvé správy sa menia s postupovaním značky. Poskytovateľ sa potom zhoduje iba do posledného bodu prerušenia, ktorý sa stále zhoduje — zvyčajne systém vyzve — a všetko preúčtuje po ňom.

Kompresia preto musí zostať a** čistá funkcia obsahu** : `cache_control` sú metadáta, ktoré sa prenášajú nedotknuté, nikdy nie sú dôvodom na preskočenie bloku. Toto pravidlo viaže motory pre jednotlivé správy; `session-dedup` (obsah už odoslaný v tejto relácii), `read-lifecycle` (iba potom, čo sa neskôr read/write dotkne rovnakej cesty) a progresívne starnutie (vzdialenosť odbočenia) nie sú funkciami samotnej správy, a preto sú tieto identifikátory mimo deterministického zoznamu povolených poznámok (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` z tohto dôvodu komprimuje označený `tool_result` presne ako neoznačený (regresia: `tests/unit/compression/rtk-cache-control-preserve.test.ts`) a živá zóna (`liveZone.ts`) presadí rovnaké pravidlo o úroveň vyššie opätovným použitím zmrazenej, bajtovo stabilnej predpony a prekrytím iba značiek aktuálnej požiadavky.

### Progresívne starnutie

Dlhé konverzácie hromadia veľa správ, ale staršie odbočky sú menej relevantné. Modul `progressiveAging.ts`** degraduje správy podľa vzdialenosti otočenia** (vzdialenosť meraná od konca rozhovoru). S dodanými predvolenými nastaveniami (`verbatim: 2, light: 2, moderate: 3`):

- **Posledné 2 otáčky (vzdialenosť ≤ 2)** : Doslovne
- **Vzdialenosť 3** : Stlačenie jaskynného muža (odstránenie výplne)
- **Vzdialenosť 4 +** : Súhrn správ asistenta; správy používateľov zredukované na ich prvý riadok, obmedzené na 120 znakov; ostatné role nedotknuté. Systémové výzvy, už zastarané správy a najnovšie správy používateľa sa vždy uchovávajú doslovne bez ohľadu na vzdialenosť. Nič nie je úplne vypustené a pásmo `light` je nedosiahnuteľné s dodanými predvolenými nastaveniami (`light` sa rovná `verbatim`).

#### Príklad kódu

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Kedy použiť

Progresívne starnutie je** vždy zapnuté** pre režim `aggressive` — je to krok 2 `compressAggressive()`. Ultra režim ho nespustí. Je obzvlášť účinný pri:

- Dlhotrvajúce relácie kódovania
- Viacdňové rozhovory
- Agentné pracovné postupy s mnohými volaniami nástrojov

### Výstupný režim jaskynného muža

Režim výstupu Caveman pridáva** systémové pokyny** ktoré žiadajú samotný model o stručný výstup — úroveň `lite` žiada stručné odpovede, ktoré zachovávajú celé vety, `full` ho žiada, aby „odpovedal stručne ako inteligentný jaskynný muž“ a `ultra` žiada telegrafický výstup; návod len pýta, nevedia to zaručiť. Požiadavky ich prijímajú cez `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` najskôr vyrieši výber pomocou back-compat shim (`resolveOutputStyleSelection()` v `open-sse/services/compression/outputStyles/backCompat.ts`), ktorý, keď je `outputStyles` prázdny, mapuje povolený `cavemanOutputMode` na štýl výstupu `terse-prose` na `cavemanOutputMode.intensity` (pozri Back-compat nižšie); neprázdny výber `outputStyles` sa použije tak, ako je, a `cavemanOutputMode.enabled` a `intensity` potom nemajú žiadny účinok, zatiaľ čo jeho prepínač `autoClarity` stále platí. `outputMode.ts` obsahuje texty inštrukcií (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), vynechanie obsahu a pomocníka umiestnenia, ktorý injekcia používa; jeho vlastný injektor `applyCavemanOutputMode()` nemá žiadne výrobné vyvolávanie.

#### Ako to funguje

Tento režim nekomprimuje vstup. Do systémovej výzvy pridá inštrukčný blok (pozri Ako funguje injekcia nižšie) a akýkoľvek režim kompresie vstupu vybraný pre požiadavku sa potom stále spúšťa v tele, ktoré teraz nesie blok. Pred klauzulou o zdieľaných hraniciach, ktorou sa končí každá úroveň, anglická úroveň `full` znie:

> "Odpovedajte stručne ako inteligentný jaskynný muž. Zahoďte články (a/an/the), výplň (just/really/basically/actually/simply), zdvorilosti, hedging. Fragmenty OK. Krátke synonymá (veľké nie rozsiahle, oprava nie implementácia). Udržujte všetku technickú podstatu, kód, chyby, URLs, identifikátory presné."

Toto funguje obzvlášť dobre pre:

- Generovanie kódu (terser výstup = menej tokenov)
- Rýchle otázky a odpovede (nie sú potrebné zložité vysvetlenia)
- Dávkové spracovanie (maximalizácia výkonu)

#### Kedy použiť

Výstupný režim Caveman je** prihlásiť sa** . Keď je kompresia zapnutá (`enabled: true`, hlavný prepínač na stránke Nastavenia kompresie), zapnite ju pomocou `cavemanOutputMode.enabled`; `intensity` vyberie `lite`, `full` alebo `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Kompresné kombinácie** Výstupný režim** toggle (`outputMode`, úroveň v `outputModeIntensity`) nastaví rovnaký prepínač pre požiadavky, na ktoré sa vzťahuje combo, a nástroj `omniroute_set_compression_engine` MCP ho zapíše cez svoj booleovský argument `outputMode`. Neprázdny výber `outputStyles` má prednosť pred týmto prepínačom. Na prístrojovej doske povoľte** Krátka próza** výstupný štýl vstrekuje rovnaký blok (pozri Štýly výstupu nižšie).

### Štýly výstupu (katalóg)

Výstupný režim Caveman uvedený vyššie je** starú jednoštýlovú cestu** . Fáza 4 to zovšeobecnila do katalógu skladateľných výstupných štýlov: `OUTPUT_STYLE_CATALOG` v `open-sse/services/compression/outputStyles/catalog.ts`. Každý štýl je systémová inštrukcia, ktorá od samotného modelu požaduje lacnejší výstup; štýly môžu byť povolené spolu a sú vstrekované v katalógovom poradí.

| štýl                             | `id`            | Čo to robí                                                                                                                                                                                                                                                        | Jazyky výučby                                 |
| -------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Krátka próza                     | `terse-prose`   | Drop filler/articles/hedging; dodržujte presnú technickú podstatu. Rovnaký text ako v starom režime výstupu jaskynného muža (odkazovaný, neprepisovaný).                                                                                                          | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Menej kódu                       | `less-code`     | YAGNI rebrík: najmenšia pracovná zmena, žiadne nevyžiadané abstrakcie.                                                                                                                                                                                            | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Ponytail (lenivý starší vývojár) | `ponytail`      | „Najlepší kód je kód, ktorý sa nikdy nenapísal“: opätovné použitie prepísania >, symptóm hlavnej príčiny >, najkratší pracovný rozdiel.                                                                                                                           | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Mám ADHD (prvá akcia)            | `i-have-adhd`   | Najprv akcia (command/path/snippet pred prózou), očíslované ohraničené kroky, ONE konkrétny ďalší krok, žiadne preamble/recap/closers. Upravené z [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                              | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop UI filter               | `antislop-ui`   | Každá vizuálna technika musí prejsť testom účelu (hierarchia, identita, čitateľnosť); žiadna predvolená gradients/glass/glow, obmedzená paleta, žiadne rozloženia šablón. Oba antislop štýly pridávajú hranicu bez mŕtveho ovládania / bez fabrikovaných nárokov. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop kópia a ľudský filter   | `antislop-copy` | Špecifická kópia (bez pomlčky, generické CTAs, módne slová, približovače chatbotov, vymyslené fakty) plus pravidlá pre ľudí: kontrast WCAG AA, viditeľné zameranie, dosah klávesnice, stavy empty/loading/error, preformátovanie mobilu.                          | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| stručné CJK (文言)               | `terse-cjk`     | `full`/`ultra` odpoveď v klasickej čínštine (文言); `lite` žiada iba stručné odpovede bez funkčných slov, zdvorilosti alebo zdobenia.                                                                                                                             | zh (miestne s bránou, pozri nižšie)           |

Každý štýl dodáva tri úrovne intenzity — `lite`, `full`, `ultra` — a každá úroveň končí klauzulou zdieľaných hraníc (`SHARED_BOUNDARIES` v `outputMode.ts`), ktorá udržuje presné bloky kódu, cesty k súborom, príkazy, chyby a URLs. Texty na úrovni `terse-prose` a `terse-cjk` pridávajú identifikátory do tohto zoznamu.

`terse-cjk` je lokálna brána na `zh` na dvoch miestach. Stránka Nastavenia kompresie uvádza svoj riadok iba vtedy, keď je jazyk UI ovládacieho panela čínština (`zh-CN` alebo `zh-TW`), a `applyOutputStyles()` ho vloží iba vtedy, keď je jazykom vyriešenia požiadavky (pozri Výber jazyka nižšie) `zh`. Skrytím riadka sa nevymaže uložený výber `terse-cjk` : nastavenia API akceptujú akékoľvek ID štýlu a uloženie iných štýlov na stránke ho zachová. V čase požiadavky je kontrola jazyka `applyOutputStyles()` jedinou bránou miestneho nastavenia.

#### Ako funguje injekcia

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) rieši výber podľa katalógu (neznáme identifikátory a štýly nezhodné s miestnym nastavením sú vypustené, nikdy nedôjde k chybe; výber, ktorý nevyrieši žiadny štýl, ponechá telo nezmenené, preskočí sa ako `no_styles`), zreťazí vybraté inštrukcie v poradí katalógu, pripojí klauzulu hraníc** raz** (plus bezpečnostná klauzula, `SAFETY_BOUNDARIES` alebo jej preklad, keď je vybraté `less-code` alebo `ponytail` ) a začína blok s jednou značkou idempotencie (`[OmniRoute Output Styles]`), takže opätovné podanie žiadosti nie je možné. Keď má rozlíšený jazyk (pozri Výber jazyka nižšie) preklad, namiesto angličtiny sa vloží lokalizovaná inštrukcia.

Kontrola idempotencie prebieha pred obchádzaním obsahu. Ak sa značka `[OmniRoute Output Styles]` už zobrazuje v poli `system` najvyššej úrovne, systémovej správe s obsahom reťazca alebo v poli Responses `instructions` pre príslušný formát požiadavky, telo zostane nezmenené ako `already_applied`. The** Auto-Clarity Bypass** toggle (`cavemanOutputMode.autoClarity`, predvolene zapnuté) kontroluje bezpečnosť, nevratnú akciu, objasnenie alebo kľúčové slová citlivé na objednávku. Preskakuje odpovede asistenta, výstup nástroja a spája segmenty `<system-reminder>` v texte používateľa. Pôvodný text pripomienky sa stále dostane k modelu. V predvolenom nastavení rozhoduje o každom kroku najnovší ľudský text. Keď je `cavemanOutputMode.cacheStableDecision` zapnuté (štandardne vypnuté; nastavte ho cez `PUT /api/settings/compression`), požiadavka, ktorej cieľ podporuje rýchle ukladanie do vyrovnávacej pamäte alebo ktorá nesie značku vyrovnávacej pamäte, umožňuje prvému ľudskému výzve nastaviť voľbu pre konverzáciu. Neskoršie textové výzvy si potom ponechajú rovnakú predponu systému a existujúce bezpečnostné hranice štýlu. Vypnutím funkcie Auto-Clarity sa preskočí kontrola kľúčových slov. Žiadosti prenášajúce médiá stále preskakujú vstrekovanie štýlu, aby sa zachovalo multimodálne uzemnenie.

Keď obtok umožňuje odbočenie so správami, `placeSystemInstruction()` použije prvé zodpovedajúce miesto:

1. Hlavná systémová správa s obsahom reťazca: blok je pripojený za jeho text.
2. Pole `system` najvyššej úrovne: blok sa pridá za text reťazca alebo sa pridá ako nový textový blok do poľa blokov obsahu.
3. Prvá neskoršia systémová správa s obsahom reťazca: blok sa pripojí za jeho text.
4. Požiadavka Claude Messages uložená do vyrovnávacej pamäte bez systémovej výzvy, s povoleným `cacheStableDecision` : nové pole `system` najvyššej úrovne ponecháva blok v predpone.
5. Žiadosť o dokončenie rozhovoru uložená do vyrovnávacej pamäte bez systémovej výzvy so zapnutým `cacheStableDecision` : hlavná systémová správa udržuje blok na rovnakej pozícii.
6. V opačnom prípade pripojte koncovú systémovú správu. Claude translation to spracuje podľa systémovej politiky odbočenia trasy.

Pre telo odpovedí funkcia Auto-Clarity skontroluje reťazec `input` alebo ľudský používateľ zadá pole `input`. Blok sa pripojí k reťazcu `instructions` alebo sa zmení `instructions`, ak telo nesie `input` a nemá reťazec `instructions`. Telo bez poľa reťazca `instructions` ani reťazca alebo poľa `input` zostane nezmenené a preskočí sa ako `no_messages`.

#### Ako povoliť

Na palubnej doske:** Kontext kompresie → Nastavenia kompresie** (`/dashboard/context/settings`), časť Výstupné štýly: jeden riadok na štýl s prepínačom on/off a voličom úrovne. Štýly sa vkladajú, keď je samotná kompresia zapnutá (hlavný prepínač stránky, `enabled`). The** Auto-Clarity Bypass** prepínač je zapnutý** Jaskyniar** strana (`/dashboard/context/caveman`), vo svojom** Výstupný režim** kartu. Programovo konfigurácia kompresie zachová výber ako:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: zatiaľ čo `outputStyles` je prázdne, staré nastavenie `cavemanOutputMode.enabled` sa mapuje na `terse-prose` na `cavemanOutputMode.intensity`. Blok potom začína značkou `[OmniRoute Output Styles]`, kde starý injektor `applyCavemanOutputMode()` napísal `[OmniRoute Caveman Output Mode]`. Pod značkou sa text zhoduje so staršou injekciou v en, pt-BR, es, de, fr, it, ru, id a vi; v ja a zh obsahuje jednu medzeru navyše pred klauzulou hraníc. `terse-prose` sa prekladá do pt-BR, es, de, fr, it, ru, zh, ja, id a vi, takže žiadosť, ktorej vyriešený jazyk je `hu` dostane anglický text, kde starý injektor použil svoj maďarský.

Výber jazyka v štýle výstupu (`resolveOutputStyleLanguage()` v `outputStyles/apply.ts`): so zapnutým `languageConfig.enabled` `autoDetect` vzorkuje ľudský užívateľský text z `messages` alebo odpovedí `input` a spúšťa detektor jazyka motora Caveman (`detectCompressionLanguage()`). Keď je zapnuté `cavemanOutputMode.cacheStableDecision`, prečíta najnovšiu používateľskú výzvu s textom alebo prvú pri požiadavke uloženej do vyrovnávacej pamäte. Detektor vráti `zh` pre text so znakmi Han a bez kana; v opačnom prípade vráti čokoľvek z `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` a `id` ktoré má najviac zhodných tipov, a `en` keď sa žiadna nezhoduje s textom —, ktorý nemôže klasifikovať, dostane angličtinu, nikdy `defaultLanguage` a `vi` sa nikdy nezistí, hoci štýly dodávajú text `vi`. Ak žiadosť neobsahuje žiadny text ľudského používateľa alebo ak je `autoDetect` vypnuté, použije sa `defaultLanguage`, potom angličtina. Keď `languageConfig.enabled` vypnuté, jazykom je angličtina — pokiaľ sa na požiadavku nevzťahuje kombo pre kompresiu (kombo priradené k smerovaciemu kombu požiadavky alebo predvolené kombo pre kompresiu chatCore pre vstavaný skladaný kanál): použitím komba sa pre danú požiadavku zapne `languageConfig.enabled` a nastaví sa `defaultLanguage` z jazykových balíkov komba (uložená hodnota combo pack, inak je to predvolená hodnota combo pack, ktorá je predvolená). na `en`), zatiaľ čo uložené `autoDetect` (štandardne zapnuté) stále platí. Vstupný modul Caveman vyberá svoj jazyk balíka pravidiel odlišne — na textovú časť a pri vypnutej automatickej detekcii je hradlovaný na `enabledPacks`.

Jazyková matica štýlu × je pripnutá pomocou `tests/unit/compression/output-styles-i18n-matrix.test.ts`: každý štýl katalógu potrebuje záznam v `BASELINE_LANGUAGES` testu; štýl, ktorý nie je chránený miestnym nastavením, musí dodať preklad pt-BR ( `terse-cjk` s miestnym nastavením je vyňatý z tohto pravidla), pokiaľ nie je uvedený v `KNOWN_ENGLISH_ONLY`, ktorý môže obsahovať iba štýly bez akýchkoľvek prekladov — uvedený štýl, ktorý má akýkoľvek preklad, neprejde testom; a štýl zlyhá v teste, keď stratí jazyk, ktorý obsahuje jeho položka `BASELINE_LANGUAGES`. Ak chcete pridať štýl, pozrite si [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Kompresia výsledku nástroja

`compressToolResult()` v `open-sse/services/compression/toolResultCompressor.ts` komprimuje text výsledku nástroja pomocou** 5 stratégií** . Skúša ich v tomto poradí a prvá povolená stratégia, ktorej kontrola sa zhoduje s obsahom, rozhodne o výsledku:

1. **`fileContent`** : obsah 3 alebo viacerých riadkov, v ktorých aspoň jeden riadok, bez ohľadu na zarážku na začiatku, začína znakom `import`, `export`, `function`, `class`, `const`, `let`, `var` alebo `return` (kľúčové slovo plus medzera), alebo `if`, `for` alebo `while` za ktorým nasleduje `(` alebo medzera, po ktorej nasleduje 0 a prvé z 5 za prvým znakom `(` označené.
2. **`grepSearch`** : obsah s aspoň jedným riadkom vo forme `<path>:<digits>:`, kde text pred prvou dvojbodkou neobsahuje medzery, ponecháva len tieto riadky, maximálne 30, za ktorými nasleduje počet prípadných ďalších zhôd a zoznam zhodných súborov; každý druhý riadok je vypustený. Jeden takýto riadok stačí na spustenie stratégie, takže sa počíta aj riadok denníka začínajúci časovou pečiatkou, ako je `12:30:45`.
3. **`shellOutput`** : výstup, ktorý obsahuje sekvenciu ANSI CSI (`ESC[` potom číslice alebo bodkočiarky a potom písmeno, ako vo farebných kódoch) alebo `$` za ktorým nasleduje medzera kdekoľvek v texte, tieto sekvencie stratia (ostatné únikové znaky, ako napríklad `ESC[?25l` alebo OSC sekvencia názvu okna, sa zachovajú) a zachová si posledných 50 riadkov so zbalenými po sebe idúcimi opakovanými riadkami. Pretože táto kontrola prebieha pred `json` a `errorMessage`, JSON alebo chybový výstup, ktorý obsahuje takéto `$` ich nikdy nedosiahne, keď je `shellOutput` zapnuté.
4. **`json`** : užitočné zaťaženie JSON viac ako 2 000 znakov, ktoré sa začína `{` alebo `[` (po voliteľnej medzere) a analyzuje je zhrnuté: pole s viac ako 7 položkami si uchováva prvých 5 a posledné 2 položky a svoj celkový počet a objekt si uchováva svojich prvých 20 kľúčov, pričom každý vnorený objekt alebo hodnota poľa je nahradený znakom `{…N keys}`, prvý zástupný znak `_remaining_<N>_keys` je vynechaný za pole a jeho dĺžka je vynechaná 20. Skalárne hodnoty sa skopírujú celé, takže objekt s 20 kľúčmi alebo menej bez vnorených hodnôt sa iba presunie — a minimovaný získa znaky a zostane nezmenený.
5. **`errorMessage`** : výstup, ktorý obsahuje kdekoľvek a v akomkoľvek veľkom písmene `error:`, `error` (slovo, za ktorým nasleduje medzera, ako v prípade `no error found`), `[error]`, `exception:`, `exception` za ktorým nasleduje medzera, `[exception]` alebo `traceback` si ponechá svoj prvý riadok, ďalších 10 riadkov a posledné 3 so značkou `… [N frames elided] …` na mieste riadkov medzi nimi. Značka sa zobrazí iba vtedy, keď za prvým riadkom nasleduje viac ako 13 riadkov, takže chybový výstup 14 alebo menej riadkov sa neskráti (pri 12 alebo 13 riadkoch už zostávajú zachované posledné 3 opakujúce sa riadky).

After a strategy matches, even one that saves nothing, the later strategies are not tried. When the matching strategy saves no estimated tokens (length ÷ 4, rounded up) — for example a code-like file of 25 lines or fewer, or a JSON array over 2,000 characters with 7 items or fewer — the aggressive engine keeps the original tool result: both callers (`compressAggressive()` and `compressAnthropicToolResultBlock()`) keep the original when `saved` is 0 or below, while `compressToolResult()` itself still returns that strategy's output. The tool-result step is not the last word: the engine's fallback summarizer can still shorten a `tool` or `function` message longer than 8,192 characters (`maxTokensPerMessage`, 2,048, times 4).

#### Kedy použiť

Kompresia výsledku nástroja je krokom 1 agresívneho motora (`compressAggressive()` v `open-sse/services/compression/aggressive.ts`), takže beží v agresívnom režime a v kroku `aggressive` naskladaného potrubia. Komprimuje správy `tool` a `function` v tvare OpenAI a text vo vnútri blokov Anthropic `tool_result`. Každá stratégia má svoj vlastný prepínač pod `aggressive.toolStrategies`, všetky sú predvolene zapnuté. Na prístrojovej doske sú prepínače na stránke Caveman** Pokročilé** zobraziť, keď je kompresia zapnutá a predvolený režim je Agresívny.

### Skladané potrubie

Spustí sa skladaný režim** viacero motorov za sebou** — zvyčajne najprv RTK (60-90% úspora na výstupe nástroja), potom Caveman na zvyšný text (~ 46% úspora na vstupe). Zložené, to je** 78 – 95 % prípustný rozsah** (pozrite si vyššie uvedenú matematickú matematiku úspor na začiatku): priemer `1 - (1 - 0.60..0.90) × (1 - 0.46)` ≈ 89 %.

#### Ako to funguje

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Kedy použiť

Použite skladaný režim pre:

- Pracovné postupy náročné na nástroje (agentné kódovanie, výskum)
- Nákladovo citlivé dávkové spracovanie
- Keď potrebujete maximálnu úsporu tokenov

Skladané potrubia sa konfigurujú prostredníctvom globálneho nastavenia kompresie `stackedPipeline` alebo pomocou pomenovaného komba kompresie priradeného k smerovaciemu kombu (pozri Prepísanie jednotlivých kombinácií vyššie) — nie prostredníctvom automatického komba `modePack` (toto pole prehodnocuje iba výber modelu automatického komba a `stacked` nie je platný názov balíka).

---

## Prepísanie kombinácií kompresie

Globálny režim kompresie môžete prepísať **pre každú kombináciu samostatne**, aby ste doladili správanie
pre rôzne prípady použitia:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Je to užitočné pre:

- **Kombinácie na programovanie**: Pri dlhých reláciách použite režim `aggressive`
- **Kombinácie na rýchle otázky a odpovede**: Na rýchle odpovede použite režim `lite`
- **Kombinácie s intenzívnym používaním nástrojov**: Na dosiahnutie maximálnej úspory použite režim `stacked`
- **Produkčné kombinácie**: Pre poskytovateľov s ukladaním do vyrovnávacej pamäte ponechajte prepísanie vypnuté — neustále aktívna
  úprava zohľadňujúca vyrovnávaciu pamäť automaticky zníži `aggressive`/`ultra` na `standard`
  (režim `cache-aware` nie je možné vybrať)

---

## Pozrite tiež

- [Konfigurácia prostredia](../reference/ENVIRONMENT.md) — Premenné prostredia kompresie
- [Sprievodca architektúrou](../architecture/ARCHITECTURE.md) — Vnútorné fungovanie kompresného kanála
- [Používateľská príručka](../guides/USER_GUIDE.md) — Začíname s kompresiou
- [Kompresia RTK](./RTK_COMPRESSION.md) — Filtre RTK, model dôveryhodnosti, overovacia brána, obnovenie nespracovaného výstupu
- [Kompresné mechanizmy](./COMPRESSION_ENGINES.md) — Caveman, RTK, stacked, API, MCP, ovládací panel
- [Formát pravidiel kompresie](./COMPRESSION_RULES_FORMAT.md) — Formát balíka pravidiel JSON
- [Jazykové balíky kompresie](./COMPRESSION_LANGUAGE_PACKS.md) — Pravidlá Caveman špecifické pre jednotlivé jazyky

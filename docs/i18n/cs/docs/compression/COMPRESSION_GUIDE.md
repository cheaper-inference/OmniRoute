# 🗜️ Prompt Compression Guide — OmniRoute (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Úspory závisí na motoru a vhodném obsahu v každé žádosti. Podívejte se [na přehled komprese README](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Povolte a ověřte kompresi

1. OTEVŘENO** Ovládací panel → Kontextové nastavení →** . Okamžitá komprese a motor se vypne. Zapněte rychlou kompresi a poté vyberte požadované motory. Například vyberte** Odezvy Výstup nástroje** pro podporované výsledky nástroje na Responses API, popř**RTK** pro hlučný příkazový výstup.
2. Kontrola** Efektivní potrubí** k čemu obyčejná žádost použije. Ve výchozím nastavení běžné požadavky používají bezpečný plán, dokud se operátor nepřihlásí. Zapnout** Povolit ztrátovou kompresi bez hlavičky klienta** když chcete, aby nakonfigurované ztrátové kroky běžely bez změny každého klienta. Tuto zásadu můžete nastavit před zapnutím komprese. Když jsou povoleny ztrátové kroky, může Lite ve výchozím nastavení zkrátit dřívější výsledky nástroje na 2 000 znaků. Chcete-li zakázat zkrácení Lite, otevřete stránku Lite a vypněte ji** Proaktivně zkracujte výsledky dlouhých nástrojů** .
3. Pošlete poptávku s vhodným obsahem a zkontrolujte** Dashboard → Analytics → komprese** . Krátká výzva nebo výsledek nástroje, který motor chrání, nemusí nic zachránit, i když motor běží.** Efektivní potrubí** vám řekne, které motory jsou vybrány; Analytics vám řekne, co ušetřili. U požadavku HTTP hlavička odpovědi `X-OmniRoute-Compression`, pokud je přítomna, identifikuje vybraný režim a zdroj.

**Upgrade z 3.8.56:** Toto vydání vyžaduje [přepsání klienta](#per-request-override) pro ztrátové kroky, i když jsou jejich přepínače zapnuté. Ve verzi 3.8.57 je opt-in na palubní desce ve výchozím nastavení vypnutý, takže stávající instalace s již vybranými kompresními a ztrátovými motory po upgradu nadále používají bezpečný plán pro běžné požadavky, dokud se operátor neobrátí** Povolit ztrátovou kompresi bez hlavičky klienta** na. Stránky, které nechávají kompresi vypnutou, nejsou ovlivněny.

## Přehled

OmniRoute použije vybraný kanál rychlé komprimace** před** odesílání požadavků proti proudu.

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

## Kompresní režimy

### Vypnuto

Není použita žádná komprese. Všechny zprávy procházejí beze změny.

### Lite Mode (~ 15% úspora, < 1ms latence)

Lite provádí čištění formátování a může zkrátit dřívější výsledky nástroje, když je povoleno `compressToolResults`. Bezpečný plán běží Lite s `compressToolResults: false` a zachovává jedinečný výstup nástroje doslovně.

| Technika                 | Popis                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Sloučit po sobě jdoucí prázdné řádky a koncové mezery                               |
| `dedupSystemPrompt`      | Odstraňte duplicitní systémové zprávy                                               |
| `compressToolResults`    | Pokud jsou povoleny ztrátové kroky, ořízněte dřívější výsledky nástroje na Lite cap |
| `removeRedundantContent` | Odstraňte opakované pokyny                                                          |
| `replaceImageUrls`       | Zkraťte data obrázku base64 URIs                                                    |

**Nejlepší pro:** Trvalé použití, pracovní postupy kritické pro bezpečnost.

### Standardní režim (~ 30% úspora)

Inspired by [Caveman](https://github.com/JuliusBrussee/caveman) — odstraňuje výplňová slova a verbózní fráze při zachování významu:

- Odstraní výplňová slova („prosím“, „v zásadě“, „ve skutečnosti“)
- Zhušťuje upovídané fráze („aby“ → „do“, „v důsledku“ → „protože“)
- Strips zdvořilé rámování ("Zajímalo by mě, jestli bys mohl...", "Bylo by možné...")
- Udržuje slova pochybností ("pravděpodobně", "myslím, že"), protože jejich vyříznutí uvádí odhad jako fakt
- 30 pravidel regulárního výrazu + vyladěných pro výzvy ke kódování

**Nejlepší pro:** Denní pracovní postupy při kódování, týmy s ohledem na náklady.

### Agresivní režim (~ 50% úspora)

Inteligentní správa historie pro dlouhé relace:

- **Stárnutí zpráv** — starší zprávy jsou postupně komprimovány
- **Komprese výsledku nástroje** — dlouhé výstupy nástroje zkrácené nebo elidované (řádky first/last, filtrování odpovídajících řádků, zhutnění klíče JSON )
- **Ochrany strukturální integrity** — zajišťuje, že páry `tool_use` + `tool_result` zůstanou konzistentní
- **Povědomí o kontextovém okně** — respektuje limity tokenů na model

**Nejlepší pro:** Rozšířené relace ladění, rozsáhlé kódové báze.

### Ultra režim (~ 75% úspora)

Maximální komprese pro scénáře kritické pro token:

- **Heuristické prořezávání** — prořezávání prózy založené na skóre
- **Zachování struktury** — oplocené kódové bloky, vložený kód, URLs a identifikátory jsou označeny jako neplatné a znovu sešity doslovně, nikdy se neořezávají
- **Volitelná úroveň SLM** — malý lokální model může při konfiguraci upřesnit prune
- Nezávisle na Agresivním režimu: neprobíhá stárnutí zpráv, komprimace výsledků nástroje ani záložní sumarizátor (pouze selhání vrstvy SLM může vést záložní průchod přes agresivní)

**Nejlepší pro:** Když opakovaně narážíte na kontextové limity.

### RTK Mode (60-90% upstream rozsah)

Režim RTK je optimalizován pro podrobné výstupy nástrojů, které se objevují v relacích kódovacího agenta:

- Detekuje třídy command/output, jako je `git status`, `git diff`, `git log`, testovací běhy, sestavení TypeScript/Vite/Webpack, ESLint/Biome/Prettier, npm audit/installs, protokoly Docker, infra výstup a generický výstup shellu
- Aplikuje balíčky filtrů JSON od `open-sse/services/compression/engines/rtk/filters/`
- Importuje filtry schématu RTK TOML v1 z projektu nebo globálních souborů `filters.toml` s ověřením inline testem a ověřováním důvěryhodnosti pro soubory projektu
- Dodává 56 vestavěných filtrů s inline ověřovacími vzorky
- Odstraňuje ovládací sekvence ANSI, indikátory průběhu, opakované řádky a nefunkční šum
- Zachovává selhání, chyby, varování, změněné soubory, souhrny a konec dlouhého výstupu
- Podporuje důvěryhodné projektové filtry, globální filtry a volitelnou obnovu nezpracovaného výstupu

**Nejlepší pro:** Relace agenta s přepisy shell, build, test, git, grep a výstup souborů.

### Stacked Mode (vhodný rozsah 78–95 %)

Skládaný režim spouští několik motorů za sebou. Vestavěný** Standardní spoření** profil začíná na `session-dedup → lite`. Příklad zásobníku pro hlučný výstup nástroje a podrobnou prózu je:

```txt
RTK -> Caveman
```

Toto pořadí nejprve udržuje kompaktní výstup terminal/tool a poté aplikuje Cavemanovu sémantickou kondenzaci na zbývající výzvu v přirozeném jazyce. Složená potrubí lze konfigurovat globálně nebo pomocí komba komprese přiřazené k kombu směrování.

**Nejlepší pro:** Smíšený kontext s velkými protokoly nástrojů plus lidské pokyny nebo shrnutí asistentů.

---

## Upstream Savings Math

OmniRoute dokumentuje úspory komprese ze dvou zdrojů: upstream projektové benchmarky a OmniRoute vlastní složení motoru.

| Zdroj  | Zde použité číslo README proti proudu                                                                                        |
| ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Barbar | `~75%` méně výstupních tokenů, `65%` benchmark průměrné úspory výstupu, rozsah `22-87%` a nástroj pro kompresi vstupu `~46%` |
| RTK    | úspora příkazu `60-90%` ; ukázkové tokeny `~118,000 -> ~23,900` relace nebo uložené `79.7%` (`~80%`)                         |

Pro překrývající se užitečné zatížení tool/context příklad RTK a Caveman skládá motory:

```txt
RTK -> Caveman
```

Kombinované úspory jsou multiplikativní, nikoli aditivní:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Toto číslo `78-95%` platí, když RTK i Caveman mohou snížit stejné užitečné zatížení input/context. Výstupní režim odezvy Caveman je samostatný: je-li povolen, použijte vlastní úsporu výstupu Caveman (průměr `65%`, nadpis `~75%`, rozsah `22-87%` ). Celková úspora fakturace závisí na vašem mixu prompt/output.

### Co vlastně znamená „způsobilé“.

Rozsah nadpisu 15–95 % je skutečný, ale týká se pouze** nadbytečné nebo mnohomluvné** obsah — opakované chybové řádky, protokol sestavení, který spamuje stejné varování, příliš velký výpis `grep` /file-read. To ano** ne** znamená, že každá žádost ušetří tolik.

Empiricky ověřeno (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): běh `stacked` (RTK + Caveman) proti bloku `tool_result` antropického tvaru obsahujícímu 300 vytvořených identických chybových čar** Úspora 95,93 % tokenu / 96,26 % úspory postavy** — přímo v inzerovaném rozsahu. Ale stejný kanál běží proti normálnímu, neredundantnímu výstupu nástroje (čistý seznam shod `grep`, čtení krátkého souboru, běžný konverzační text) správně** téměř nulové úspory** , protože zde není nic opakujícího se odstraňovat a `validateCompression()` (`validation.ts`) odmítá odeslat přepis, který by vypustil nebo pozměnil bloky kódu, URLs, nadpisy, verze nebo konstantní identifikátory ALL-CAPS.

Toto je očekávané, bezpečné chování, nikoli chyba: relace kódování, která většinou reads/greps čisté soubory, zaznamená skromné celkové úspory i s plně povolenou kompresí, zatímco relace, která zasáhne chybnou smyčku nebo chatrný linter, zaznamená celý rozsah 78–95 % tohoto provozu. Nepoužívejte nízké procento souhrnných úspor jedné relace, protože komprese důkazů je špatně nakonfigurovaná — nejprve zkontrolujte, zda byl výstup základního nástroje skutečně nadbytečný.

---

## Vizualizace úspor tokenů

```
Bez komprese:       47K tokenů odeslaných do LLM
S Lite:             40K tokenů odeslaných          (úspora 15% — bezpečné, vždy zapnuté)
Se Standard:        33K tokenů odeslaných          (úspora 30% — pravidla caveman-speak)
S Aggressive:       24K tokenů odeslaných          (úspora 50% — stárnutí + sumarizace)
S Ultra:            12K tokenů odeslaných          (úspora 75% — heuristické prořezávání)
S RTK:              19K-5K tokenů odeslaných       (úspora 60-90% na výstupu příkazů/nástrojů)
Se Stacked:         10K-2.5K tokenů odeslaných     (způsobilý rozsah RTK+Caveman 78-95%)
```

---

## Konfigurace

### Dashboard

OTEVŘENO** Kontext** na palubní desce:

- **Barbar** Výběr režimu —, jazykové balíčky, náhled a globální výchozí hodnoty
- **RTK** Náhled příkazu-filtru —, bezpečnostní nastavení RTK a katalog filtrů
- **Kompresní kombinace** — pojmenované engin pipelines přiřazené ke kombám směrování
- **Nastavení** Hlavní spínač —, výběr motoru, opt-in se ztrátovou kompresí a práh automatického spouštění

### Přepsání podle kombinace

V** Dashboard → Context → Compress Combos** , přiřaďte kombinaci komprese kombu směrování:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

To vám umožní používat skládanou kompresi u poskytovatelů free/coding a zároveň zachovat zjednodušený režim u placených předplatných.

Toto přiřazení "Per-Combo Override" je jiný ovládací prvek než** routing-combo kompresní režim** override (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Odpovídá — schéma pole také akceptuje `rtk`, `stacked` a `omniglyph`) — to override nevybírá pojmenované kompresní kombinované potrubí; pouze nastaví pole `compressionMode` konzultované `resolveCompressionPlan`. Lze jej nastavit buď na kartě se seznamem (`Dashboard → Combos`), nebo, od #6760, na kombo směrování v seznamu "Přiřadit směrování" na `Dashboard → Context & Cache → Compression Combos`, hned vedle zaškrtávacího políčka přiřazení potrubí zdokumentovaného výše. Oba povrchy přetrvávají přes stejný koncový bod `PUT /api/combos/{id}`.

### Přepsání podle požadavku

Vynechejte `x-omniroute-compression` chcete-li použít nakonfigurovaný plán, ztrátové kroky budou přeskočeny, pokud se operátor nepřihlásil. Odešlete hlavičku, abyste přepsali plán pro požadavek HTTP, nebo při handshake Codex Responses WebSocket nastavte přepsání pro každé zapnutí tohoto připojení. Globální přepínače a vypínače pro jednotlivé klávesy stále platí; záhlaví nemůže znovu zapnout kompresi. Klíč s explicitním seznamem motorů omezuje motory, které může požadavek použít.

| Hodnota       | Účinek                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------ |
| `off`         | Žádná komprese pro tento požadavek.                                                              |
| `default`     | Výchozí profil odvozený z panelu (ignoruje aktivní profil). Ztrátové motory jsou vyřazeny.       |
| `safe`        | Použijte nakonfigurovaný plán s odstraněnými ztrátovými kroky.                                   |
| `allow-lossy` | Zachovejte plán operátora této žádosti, včetně souhrnů, filtrů relevance a přepisů stylů.        |
| `engine:<id>` | Jediný engine, když je povolen, např. `engine:rtk`. Toto je přihlášení na žádost pro daný motor. |
| `<combo>`     | Pojmenované kombo, shodné nejprve podle názvu (nerozlišují se malá a velká písmena) a poté id.   |

Například `x-omniroute-compression: engine:codex-responses` vybere povoleno** Odezvy Výstup nástroje** motor. `x-omniroute-compression: allow-lossy` zachovává nakonfigurovaný plán. Názvy holého režimu, jako je `standard` nejsou selektory, pokud uložený kompresní profil nemá tento název. Nerozpoznané hodnoty jsou ignorovány, takže požadavek se řídí nakonfigurovanými zásadami.

Když je ztrátové výchozí nastavení, automatické spouštění nebo přepsání směrování sníženo, OmniRoute udržuje rozpoznané bezeztrátové kroky z nakonfigurovaného složeného potrubí v pořádku. K `session-dedup → lite` se vrátí pouze tehdy, když nepřežije žádný nakonfigurovaný bezztrátový krok.

Panel Nastavení** Efektivní potrubí** Náhled zobrazuje plán pro běžné požadavky a je-li nakonfigurován, samostatný plán pro požadavky, které splňují práh automatického spouštění.

Použitý plán se odráží zpět v hlavičce odpovědi `X-OmniRoute-Compression: <mode>; source=<source>`, kde `<source>` je jedno z `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` nebo `off`.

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

## Co je chráněno

Kompresní engine **vždy zachovává:**

- ✅ Bloky kódu (ohraničené i vložené)
- ✅ Adresy URL a cesty k souborům
- ✅ Struktury JSON a strukturovaná data
- ✅ Identifikátory a chráněné technické tokeny
- ✅ Matematické výrazy
- ✅ Definice volání nástrojů/funkcí
- ✅ Systémové prompty (v režimu lite)

Obnova nezpracovaného výstupu RTK před jakýmkoli uložením rediguje běžné klíče API, bearer tokeny, tokeny Slacku, přístupové klíče AWS,
hesla, tokeny a tajné údaje.

---

## Statistiky komprese

Každý komprimovaný požadavek zahrnuje statistiky v protokolech serveru:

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

## Plán fází

| Fáze    | Režimy                                                                                                                                                                | Stav      |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Fáze 1  | Off, Lite                                                                                                                                                             | ✅ Vydáno |
| Fáze 2  | Standard, Aggressive, Ultra                                                                                                                                           | ✅ Vydáno |
| Fáze 3  | RTK, Stacked, kombinace komprese                                                                                                                                      | ✅ Vydáno |
| Fáze 4  | Styly výstupu, Ultra na úrovni SLM, evaluační nástroj                                                                                                                 | ✅ Vydáno |
| Fáze 4C | Adaptivní rozpočet kontextu („číselník“) — výpočetní engine + API (`contextBudget` v `PUT /api/settings/compression`) + ovládací prvky režimu/zásad na řídicím panelu | ✅ Vydáno |

---

## Poděkování

Pravidla komprese režimu Standard jsou inspirována projektem **[Caveman](https://github.com/JuliusBrussee/caveman)** od **[Juliuse Brusseeho](https://github.com/JuliusBrussee)** (⭐ 51K+) — virálním projektem „proč používat mnoho tokenů, když málo tokenů stačí“. Caveman uvádí o `~75%` méně výstupních tokenů, průměrnou úsporu výstupu v benchmarku `65%`, rozsah úspory výstupu `22-87%` a nástroj pro kompresi vstupu s úsporou `~46%`.

Režim RTK je inspirován projektem **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** od **[RTK AI](https://github.com/rtk-ai)** — vysoce výkonným projektem pro kompresi výstupu příkazů pro terminál, sestavení, testování, git a filtrování výstupu nástrojů. RTK uvádí úsporu `60-90%`, přičemž ukázková relace v jeho souboru README vykazuje úsporu `~80%`.

---

## Pokročilé kompresní systémy

Kromě 7 režimů popsaných výše (zdroj také akceptuje režimy `codex-responses` a `omniglyph`, které tato příručka nepokrývá), níže uvedené části pokrývají funkce, které fungují uvnitř nebo vedle těchto režimů: Komprese výsledku nástroje a Progresivní stárnutí jsou kroky 1 a 2 agresivního motoru (režim Aggressive a krok `aggressive` složeného potrubí), režim Stackgraded Pipeline je režim Cachegraded-Aging `aggressive` a `ultra` až `standard` pro poskytovatele ukládání do mezipaměti, když je komprese zapnutá, a režim výstupu Caveman a styly výstupu jsou systémové pokyny, které jsou ve výchozím nastavení vypnuty a které tvarují výstup modelu namísto komprimace požadavku.

### Komprese s vědomím mezipaměti

Někteří poskytovatelé (jako Anthropic s rychlým ukládáním do mezipaměti) podporují** rychlé ukládání do mezipaměti** , což jim umožňuje ukládat části výzvy do mezipaměti, aby se snížily náklady a latence. Když je povoleno ukládání do mezipaměti, agresivní komprese skutečně může** ublížit** výkon, protože mění tokeny uložené v mezipaměti a znehodnocuje mezipaměť.

Modul `cachingAware.ts` to řeší pomocí** detekce kontextu mezipaměti** a** úprava strategie komprese** podle toho.

#### Jak to funguje

1. **Zjistit kontext ukládání do mezipaměti** — Prohledá v těle požadavku značky `cache_control`
2. **Identifikujte poskytovatele mezipaměti** — Zkontroluje, zda cílový poskytovatel podporuje ukládání do mezipaměti
3. **Upravte strategii** — Downgrade `aggressive`/`ultra` na `standard` pro poskytovatele ukládání do mezipaměti
4. **Přeskočit systémovou výzvu** Systémové výzvy — se obvykle ukládají do mezipaměti, takže je nekomprimujte

Pomocník strategie také vrací příznak `deterministicOnly`, ale tvůrce plánu spotřebovává pouze strategii — nic po proudu dnes příznak nečte.

#### Příklad kódu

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

#### Kdy použít

Komprese s vědomím mezipaměti je** vždy zapnuto** — není potřeba žádná konfigurace. Spustí se vždy, když je zapnutá komprese a cílový poskytovatel podporuje rychlé ukládání do mezipaměti (Anthropic, OpenAI atd.); explicitní značky `cache_control` nejsou vyžadovány — downgrade spouští sám poskytovatel mezipaměti a samotné značky nikdy ne (detekce značek dodává telemetrii mezipaměti, nikoli rozhodnutí o strategii).

OpenRouter se počítá jako poskytovatel mezipaměti pouze pro modely `anthropic/*` : požadavky zachovávají zarážky `cache_control`, které klient odeslal (maximálně 4) a strážce chrání předponu, zatímco každá druhá rodina OpenRouter (`openai/`, `google/`, `qwen/`, …) zůstává zbavena a nestřežena.

#### Stabilita předpony (rotační body)

Poskytovatel porovnává předponu uloženou v mezipaměti podle obsahu, nikoli podle toho, kde je bod přerušení —, ale bod přerušení rozhoduje o tom, která předpona se uloží do mezipaměti** vůbec** . Když klient posouvá svůj bod přerušení každé kolo (Claude Code označuje předposlední zprávu), transformace, která se na označeném bloku chová odlišně, vytvoří tělo, jehož první zprávy se mění s postupem značky. Poskytovatel pak odpovídá pouze do posledního bodu přerušení, který stále odpovídá — obvykle systém vyzve — a přeúčtuje vše po něm.

Komprese proto musí zůstat a** čistá funkce obsahu** : `cache_control` jsou metadata, která jsou přenášena nedotčená, nikdy není důvodem k přeskočení bloku. Toto pravidlo váže moduly pro jednotlivé zprávy; `session-dedup` (obsah již odeslaný touto relací), `read-lifecycle` (pouze poté, co se pozdější read/write dotkne stejné cesty) a progresivní stárnutí (vzdálenost otočení) nejsou funkcemi samotné zprávy, proto jsou tato id mimo deterministický seznam povolených poznámek (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` z tohoto důvodu komprimuje označený `tool_result` přesně jako neoznačený (regrese: `tests/unit/compression/rtk-cache-control-preserve.test.ts`) a živá zóna (`liveZone.ts`) vynucuje stejné pravidlo o úroveň výše opětovným použitím zmrazené, bajtově stabilní předpony a překrytím pouze značek aktuálního požadavku.

### Progresivní stárnutí

Dlouhé konverzace hromadí mnoho zpráv, ale starší odbočky jsou méně relevantní. Modul `progressiveAging.ts`** degraduje zprávy podle vzdálenosti otočení** (vzdálenost měřená od konce rozhovoru). S dodanými výchozími nastaveními (`verbatim: 2, light: 2, moderate: 3`):

- **Poslední 2 otáčky (vzdálenost ≤ 2)** : Zachováno doslovně
- **vzdálenost 3** : komprese Caveman (odstranění výplně)
- **Vzdálenost 4 +** : Shrnutí zpráv asistenta; uživatelské zprávy redukované na jejich první řádek, omezený na 120 znaků; ostatní role nedotčené. Systémové výzvy, již staré zprávy a nejnovější uživatelské zprávy jsou vždy uchovávány doslovně bez ohledu na vzdálenost. Nic není vypuštěno přímo a pásmo `light` je nedosažitelné s dodanými výchozími nastaveními (`light` se rovná `verbatim`).

#### Příklad kódu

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

#### Kdy použít

Progresivní stárnutí je** vždy zapnuto** pro režim `aggressive` — je to krok 2 `compressAggressive()`. Ultra režim to nespustí. Je zvláště účinný pro:

- Dlouhotrvající relace kódování
- Vícedenní rozhovory
- Agentní pracovní postupy s mnoha voláními nástrojů

### Výstupní režim Caveman

Režim výstupu Caveman přidává** systémové pokyny** které se zeptají samotného modelu na stručný výstup — úroveň `lite` požaduje stručné odpovědi, které zachovávají celé věty, `full` jej žádá, aby „odpověděl stručně jako chytrý jeskynní muž“ a `ultra` požaduje telegrafický výstup; návod se pouze ptá, nemůže to zaručit. Požadavky je obdrží prostřednictvím `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` nejprve vyřeší výběr pomocí back-compat shim (`resolveOutputStyleSelection()` v `open-sse/services/compression/outputStyles/backCompat.ts`), který, když je `outputStyles` prázdný, mapuje povolený `cavemanOutputMode` na výstupní styl `terse-prose` na `cavemanOutputMode.intensity` (viz Back-compat níže); neprázdný výběr `outputStyles` se použije tak, jak je, a `cavemanOutputMode.enabled` a `intensity` pak nemají žádný účinek, zatímco jeho přepínač `autoClarity` stále platí. `outputMode.ts` obsahuje texty instrukcí (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), vynechání obsahu a pomocníka umístění, který používá injekce; jeho vlastní vstřikovač `applyCavemanOutputMode()` nemá žádné produkční volání.

#### Jak to funguje

Tento režim nekomprimuje vstup. Do systémové výzvy přidá blok instrukce (viz Jak funguje injekce níže) a jakýkoli režim komprese vstupu vybraný pro požadavek poté stále běží na těle, které nyní nese blok. Před klauzulí o sdílených hranicích, kterou končí každá úroveň, anglická úroveň `full` zní:

> "Odpovídejte stručně jako chytrý jeskynní muž. Pusťte články (a/an/the), výplň (just/really/basically/actually/simply), zdvořilosti, hedging. Fragmenty OK. Krátká synonyma (velká ne rozsáhlá, oprava neimplementovaná). Udržujte veškerou technickou podstatu, kód, chyby, URLs, identifikátory přesné."

To funguje zvláště dobře pro:

- Generování kódu (terser výstup = méně tokenů)
- Rychlé otázky a odpovědi (není třeba složitých vysvětlení)
- Dávkové zpracování (maximalizace propustnosti)

#### Kdy použít

Režim výstupu Caveman je** přihlásit se** . Se zapnutou kompresí (`enabled: true`, hlavní přepínač na stránce Nastavení komprese) ji zapněte pomocí `cavemanOutputMode.enabled`; `intensity` vybere `lite`, `full` nebo `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Kompresní kombinace** Výstupní režim** toggle (`outputMode`, úroveň v `outputModeIntensity`) nastaví stejný přepínač pro požadavky, na které se combo vztahuje, a nástroj `omniroute_set_compression_engine` MCP jej zapíše prostřednictvím svého booleovského argumentu `outputMode`. Neprázdný výběr `outputStyles` má přednost před tímto přepínačem. Na palubní desce povolte** Laskavá próza** výstupní styl injektuje stejný blok (viz výstupní styly níže).

### Styly výstupu (katalog)

Výše uvedený výstupní režim Caveman je** starší cesta v jednom stylu** . Fáze 4 to zobecnila do katalogu sestavitelných výstupních stylů: `OUTPUT_STYLE_CATALOG` v `open-sse/services/compression/outputStyles/catalog.ts`. Každý styl je systémová instrukce, která žádá samotný model o levnější výstup; styly mohou být povoleny společně a jsou vkládány v katalogové objednávce.

| Styl                          | `id`            | Co to dělá                                                                                                                                                                                                                                       | Výukové jazyky                                |
| ----------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| Laskavá próza                 | `terse-prose`   | Drop filler/articles/hedging; dodržujte přesnou technickou podstatu. Stejný text jako u staršího výstupního režimu jeskynního muže (referenční, nepřepisovaný).                                                                                  | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Méně kódu                     | `less-code`     | žebřík YAGNI : nejmenší pracovní změna, žádné nevyžádané abstrakce.                                                                                                                                                                              | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| culík (líný starší vývojář)   | `ponytail`      | "Nejlepší kód je kód, který nebyl nikdy napsán": opětovné použití přepsání >, hlavní příčina příznaku >, nejkratší pracovní rozdíl.                                                                                                              | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Mám ADHD (nejprve akce)       | `i-have-adhd`   | Nejprve akce (command/path/snippet před prózou), číslované ohraničené kroky, ONE konkrétní další krok, žádné preamble/recap/closers. Převzato z [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                               | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop UI filtr             | `antislop-ui`   | Každá vizuální technika musí projít účelovým testem (hierarchie, identita, čitelnost); žádné výchozí gradients/glass/glow, omezená paleta, žádné rozvržení šablon. Oba antislop styly přidávají hranici ne-dead-controls / no-fabricated-claims. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop kopie a lidský filtr | `antislop-copy` | Konkrétní kopie (bez em pomlčky, generické CTAs, buzzwords, zavírače chatbotů, vymyšlená fakta) plus pravidla lidí: kontrast WCAG AA, viditelné zaměření, dosah klávesnice, stavy empty/loading/error, přeformátování mobilních zařízení.        | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| stručné CJK (文言)            | `terse-cjk`     | `full`/`ultra` odpověď v klasické čínštině (文言); `lite` žádá pouze stručné odpovědi bez funkčních slov, zdvořilostí nebo ozdob.                                                                                                                | zh (místně chráněné, viz níže)                |

Každý styl dodává tři úrovně intenzity — `lite`, `full`, `ultra` — a každá úroveň končí klauzulí sdílených hranic (`SHARED_BOUNDARIES` v `outputMode.ts`), která udržuje přesné bloky kódu, cesty k souborům, příkazy, chyby a URLs. Texty úrovně `terse-prose` a `terse-cjk` přidávají do tohoto seznamu identifikátory.

`terse-cjk` je na dvou místech nastaveno na `zh`. Stránka Nastavení komprese uvádí svůj řádek pouze v případě, že jazykem UI řídicího panelu je čínština (`zh-CN` nebo `zh-TW`), a `applyOutputStyles()` jej vloží pouze v případě, že jazyk vyřešeného požadavku (viz Výběr jazyka níže) je `zh`. Skrytím řádku se nevymaže uložený výběr `terse-cjk` : nastavení API přijme jakékoli ID stylu a uložením ostatních stylů na stránce se zachová. V době požadavku je kontrola jazyka `applyOutputStyles()` jedinou bránou národního prostředí.

#### Jak funguje injekce

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) řeší výběr podle katalogu (neznámá id a styly neshodující se s národním prostředím jsou vynechány, nikdy se nejedná o chybu; výběr, který nevyřeší žádný styl, ponechá tělo beze změny, přeskočeno jako `no_styles`), zřetězí vybrané instrukce v pořadí katalogu, připojí klauzuli hranic** jednou** (plus bezpečnostní klauzuli, `SAFETY_BOUNDARIES` nebo její překlad, když je vybráno `less-code` nebo `ponytail` ), a zahájí blok s jedinou značkou idempotence (`[OmniRoute Output Styles]`), takže opětovné použití je ne-op. Když má vyřešený jazyk (viz Výběr jazyka níže) překlad, místo angličtiny se vloží lokalizovaná instrukce.

Kontrola idempotence probíhá před vynecháním obsahu. Pokud se značka `[OmniRoute Output Styles]` již objevuje v poli `system` nejvyšší úrovně, systémové zprávě s obsahem řetězce nebo v poli Responses `instructions` pro odpovídající formát požadavku, tělo zůstane nezměněno jako `already_applied`. The** Auto-Clarity Bypass** toggle (`cavemanOutputMode.autoClarity`, ve výchozím nastavení zapnuto) kontroluje bezpečnost, nevratnou akci, objasnění nebo klíčová slova citlivá na pořadí. Přeskočí odpovědi asistenta, výstup nástroje a spojí `<system-reminder>` segmenty uvnitř uživatelského textu. Původní text připomenutí se stále dostane k modelu. Ve výchozím nastavení rozhoduje o každém tahu nejnovější lidský text. Je-li `cavemanOutputMode.cacheStableDecision` zapnuto (ve výchozím nastavení vypnuto; nastavte jej pomocí `PUT /api/settings/compression`), požadavek, jehož cíl podporuje rychlé ukládání do mezipaměti nebo který nese značku mezipaměti, umožňuje prvnímu lidskému výzvě nastavit volbu pro konverzaci. Pozdější textové výzvy si pak ponechají stejnou systémovou předponu a stávající bezpečnostní hranice stylu. Vypnutím funkce Auto-Clarity přeskočíte kontrolu klíčových slov. Požadavky nesoucí média stále přeskakují vkládání stylu, aby se zachovalo multimodální uzemnění.

Když obchvat umožňuje odbočit se zprávami, `placeSystemInstruction()` použije první odpovídající místo:

1. Úvodní systémová zpráva s obsahem řetězce: blok je připojen za jeho text.
2. Pole `system` nejvyšší úrovně: blok se připojí za text řetězce nebo se přidá jako nový textový blok do pole bloků obsahu.
3. První pozdější systémová zpráva s obsahem řetězce: blok je připojen za jeho text.
4. Požadavek Claude Messages který lze uložit do mezipaměti bez systémové výzvy, s povoleným `cacheStableDecision` : nové pole `system` nejvyšší úrovně zachovává blok v prefixu.
5. Požadavek na dokončení chatu, který lze uložit do mezipaměti, bez systémové výzvy, s povoleným `cacheStableDecision` : úvodní systémová zpráva udržuje blok na stejné pozici.
6. V opačném případě připojte koncovou systémovou zprávu. Překlad Claude to zpracuje v souladu se zásadami odbočení systému na trase.

U těla odpovědí Auto-Clarity zkontroluje řetězec `input` nebo lidský uživatel zadá pole `input`. Blok je připojen k řetězci `instructions` nebo se stane `instructions` pokud tělo nese `input` a nemá žádný řetězec `instructions`. Tělo bez pole řetězce `instructions` ani řetězce nebo pole `input` zůstane nezměněno a přeskočeno jako `no_messages`.

#### Jak povolit

Na palubní desce:** Kontext komprese → Nastavení komprese** (`/dashboard/context/settings`), sekce Výstupní styly: jeden řádek na styl s přepínačem on/off a voličem úrovně. Styly se vkládají, když je samotná komprese zapnutá (hlavní přepínač stránky, `enabled`). The** Auto-Clarity Bypass** přepínač je zapnutý** Barbar** stránce (`/dashboard/context/caveman`), v jeho** Výstupní režim** karta. Programově konfigurace komprese zachová výběr jako:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: zatímco `outputStyles` je prázdné, původní nastavení `cavemanOutputMode.enabled` se mapuje na `terse-prose` na `cavemanOutputMode.intensity`. Blok pak začíná značkou `[OmniRoute Output Styles]`, kde starší injektor `applyCavemanOutputMode()` napsal `[OmniRoute Caveman Output Mode]`. Pod značkou se text shoduje se starší injekcí v en, pt-BR, es, de, fr, it, ru, id a vi; v ja a zh nese jednu mezeru navíc před klauzulí hranic. `terse-prose` se překládá do pt-BR, es, de, fr, it, ru, zh, ja, id a vi, takže požadavek, jehož vyřešený jazyk je `hu` získá anglický text, kde původní vstřikovač použil svůj maďarský.

Výběr jazyka ve stylu výstupu (`resolveOutputStyleLanguage()` v `outputStyles/apply.ts`): se zapnutým `languageConfig.enabled` `autoDetect` vzorkuje text lidského uživatele z `messages` nebo odpovědí `input` a spustí detektor jazyka enginu Caveman (`detectCompressionLanguage()`). Přečte nejnovější uživatelskou výzvu nesoucí text nebo první výzvu k uložení do mezipaměti, když je zapnuto `cavemanOutputMode.cacheStableDecision`. Detektor vrací `zh` pro text se znaky Han a bez kana; v opačném případě vrátí to, které ze `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` a `id` má nejvíce shod nápověd, a `en` pokud se žádný neshoduje s textem — který nelze klasifikovat, získá angličtinu, nikdy `defaultLanguage` a `vi` není nikdy detekován, ačkoli styly dodávají text `vi`. Pokud požadavek neobsahuje žádný lidský uživatelský text nebo je-li `autoDetect` vypnuto, použije se `defaultLanguage` a poté angličtina. Při vypnutém `languageConfig.enabled` je jazykem angličtina —, pokud se na požadavek nevztahuje kompresní kombo (kombo přiřazené k směrovacímu kombu požadavku nebo výchozí kompresní kombo chatCore spadá zpět na vestavěný skládaný kanál): použití komba zapne `languageConfig.enabled` pro tento požadavek a nastaví `defaultLanguage` z jazykových balíčků komba, jinak uložená hodnota, pokud je to combo pack, výchozí kombo je jeden z balíčků na `en`), zatímco uložené `autoDetect` (ve výchozím nastavení zapnuto) stále platí. Vstupní modul Caveman vybírá svůj jazyk sady pravidel odlišně — na textovou část a s vypnutou automatickou detekcí je nastaven na `enabledPacks`.

Jazyková matice stylu × je připojena pomocí `tests/unit/compression/output-styles-i18n-matrix.test.ts`: každý styl katalogu potřebuje záznam v `BASELINE_LANGUAGES` testu; styl, který není locale-gated, musí dodávat překlad pt-BR (locale-gated `terse-cjk` je z tohoto pravidla vyjmuto), pokud není uveden v `KNOWN_ENGLISH_ONLY`, který může obsahovat pouze styly bez jakýchkoli překladů — uvedený styl, který má jakýkoli překlad, v testu neprojde; a styl v testu neprojde, když ztratí jazyk, který obsahuje jeho položka `BASELINE_LANGUAGES`. Chcete-li přidat styl, viz [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Komprese výsledku nástroje

`compressToolResult()` v `open-sse/services/compression/toolResultCompressor.ts` komprimuje text výsledku nástroje pomocí** 5 strategií** . Zkouší je v tomto pořadí a první povolená strategie, jejíž kontrola odpovídá obsahu, rozhodne o výsledku:

1. **`fileContent`** : obsah 3 nebo více řádků, ve kterých alespoň jeden řádek, bez ohledu na odsazení na začátku, začíná na `import`, `export`, `function`, `class`, `const`, `let`, `var` nebo `return` (klíčové slovo plus mezera), nebo na `if`, `for` nebo `while` následuje `(` nebo mezera, po `(` následuje poslední 2 a 5 čárek. označeno.
2. **`grepSearch`** : obsah s alespoň jedním řádkem ve tvaru `<path>:<digits>:`, kde text před první dvojtečkou neobsahuje mezery, ponechá pouze tyto řádky, maximálně 30, za nimiž následuje počet případných dalších shod a seznam odpovídajících souborů; každý druhý řádek je vypuštěn. Jeden takový řádek stačí ke spuštění strategie, takže se počítá i řádek protokolu začínající časovým razítkem, jako je `12:30:45`.
3. **`shellOutput`** : výstup, který obsahuje sekvenci ANSI CSI (`ESC[` pak číslice nebo středníky a potom písmeno, jako v barevných kódech) nebo `$` následované mezerami kdekoli v textu, tyto sekvence ztratí (jiné únikové cesty, jako je `ESC[?25l` nebo sekvence názvu okna OSC, jsou zachovány) a ponechá si posledních 50 řádků se sbalenými po sobě jdoucími opakovanými řádky. Protože tato kontrola probíhá před `json` a `errorMessage`, JSON nebo chybový výstup, který takové `$` obsahuje, je nikdy nedosáhne, když je `shellOutput` zapnuté.
4. **`json`** : je shrnuta užitečná zátěž JSON větší než 2 000 znaků, která začíná `{` nebo `[` (po volitelných mezerách) a analyzuje: pole více než 7 položek si uchovává prvních 5 a poslední 2 položky a svůj celkový počet a objekt si uchovává svých prvních 20 klíčů, přičemž každý vnořený objekt nebo hodnota pole je nahrazena značkou `{…N keys}`, první zástupný znak `_remaining_<N>_keys` je jeho délka za polem (za pole) 20. Skalární hodnoty jsou zkopírovány celé, takže objekt s 20 nebo méně klíči bez vnořených hodnot je pouze přesazen — minifikovaný získá znaky a zůstane nezměněn.
5. **`errorMessage`** : výstup, který obsahuje kdekoli a v libovolné velikosti písmen, `error:`, `error` (slovo následované mezerou, jako v `no error found`), `[error]`, `exception:`, `exception` následované mezerou, `[exception]` nebo `traceback` zachovává svůj první řádek, dalších 10 řádků a poslední 3 se značkou `… [N frames elided] …` na místě řádků mezi nimi. Značka se objeví pouze tehdy, když za prvním řádkem následuje více než 13 řádků, takže chybový výstup 14 řádků nebo méně není zkrácen (při 12 nebo 13 řádcích jsou již zachovány poslední 3 opakující se řádky).

After a strategy matches, even one that saves nothing, the later strategies are not tried. When the matching strategy saves no estimated tokens (length ÷ 4, rounded up) — for example a code-like file of 25 lines or fewer, or a JSON array over 2,000 characters with 7 items or fewer — the aggressive engine keeps the original tool result: both callers (`compressAggressive()` and `compressAnthropicToolResultBlock()`) keep the original when `saved` is 0 or below, while `compressToolResult()` itself still returns that strategy's output. The tool-result step is not the last word: the engine's fallback summarizer can still shorten a `tool` or `function` message longer than 8,192 characters (`maxTokensPerMessage`, 2,048, times 4).

#### Kdy použít

Komprese výsledku nástroje je krokem 1 agresivního motoru (`compressAggressive()` v `open-sse/services/compression/aggressive.ts`), takže běží v agresivním režimu a v kroku `aggressive` složeného potrubí. Komprimuje zprávy `tool` a `function` ve tvaru OpenAI a text uvnitř bloků Anthropic `tool_result`. Každá strategie má svůj vlastní přepínač pod `aggressive.toolStrategies`, všechny jsou ve výchozím nastavení zapnuté. Na řídicím panelu jsou přepínače na stránce Caveman** Moderní** zobrazení při zapnuté kompresi a výchozí režim je Agresivní.

### Skládaný potrubí

Spustí se skládaný režim** více motorů za sebou** — obvykle nejprve RTK (60-90% úspora na výstupu nástroje), poté Caveman na zbývajícím textu (~ 46% úspora vstupu). Složené, to je** 78–95 % způsobilý rozsah** (viz výše matematická matematika pro upstream úspory): `1 - (1 - 0.60..0.90) × (1 - 0.46)` průměry ≈ 89 %.

#### Jak to funguje

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Kdy použít

Skládaný režim použijte pro:

- Pracovní postupy náročné na nástroje (agentní kódování, výzkum)
- Nákladově citlivé dávkové zpracování
- Když potřebujete maximální úspory tokenů

Skládaná potrubí se konfigurují prostřednictvím globálního nastavení komprese `stackedPipeline` nebo pomocí pojmenovaného komba komprese přiřazeného k kombu směrování (viz Přepsání jednotlivých kombo výše) — nikoli prostřednictvím automatického komba `modePack` (toto pole pouze převáží výběr modelu autokomba a `stacked` není platný název balíčku).

---

## Přepsání komprese pro jednotlivé kombinace

Globální režim komprese můžete přepsat **pro každou kombinaci zvlášť** a doladit tak chování
pro různé případy použití:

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

To je užitečné pro:

- **Kombinace pro programování**: Pro dlouhé relace použijte režim `aggressive`
- **Kombinace pro rychlé otázky a odpovědi**: Pro rychlé odpovědi použijte režim `lite`
- **Kombinace intenzivně využívající nástroje**: Pro maximální úsporu použijte režim `stacked`
- **Produkční kombinace**: U poskytovatelů s ukládáním do mezipaměti ponechte přepsání vypnuté — trvale aktivní
  úprava zohledňující mezipaměť automaticky sníží režim `aggressive`/`ultra` na `standard`
  (režim `cache-aware` nelze vybrat)

---

## Viz také

- [Konfigurace prostředí](../reference/ENVIRONMENT.md) — Proměnné prostředí pro kompresi
- [Průvodce architekturou](../architecture/ARCHITECTURE.md) — Vnitřní fungování kompresního kanálu
- [Uživatelská příručka](../guides/USER_GUIDE.md) — Začínáme s kompresí
- [Komprese RTK](./RTK_COMPRESSION.md) — Filtry RTK, model důvěryhodnosti, ověřovací brána a obnovení nezpracovaného výstupu
- [Kompresní moduly](./COMPRESSION_ENGINES.md) — Caveman, RTK, vrstvení, API, MCP a řídicí panel
- [Formát pravidel komprese](./COMPRESSION_RULES_FORMAT.md) — Formát balíčku pravidel JSON
- [Jazykové balíčky komprese](./COMPRESSION_LANGUAGE_PACKS.md) — Pravidla Caveman specifická pro jednotlivé jazyky

# OmniRoute Auto-Combo Engine (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Felhasználóknak**: Gyors kezdést keres? Egyszerű magyarázatokért és példákért tekintse meg az [Auto-Combo felhasználói útmutatót](../getting-started/AUTO-COMBO-GUIDE.md).

> Önkezelő modell-láncok adaptív pontozással és konfigurációmentes automatikus útválasztással

## Zéró konfigurációs automatikus útválasztás (`auto/` előtag)

Nincs szükség kombináció létrehozására. Használja közvetlenül az `auto` értéket vagy annak valamelyik `auto/` változatát a kliensében.

### Gyors példák

| Modellazonosító     | Viselkedés                                                                                                                                                                         |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Jogosult szolgáltatói modellek, LKGP-stratégia és kiegyensúlyozott súlyozás                                                                                                        |
| `auto/coding`       | A minőséget előnyben részesítő súlyozás kódolási feladatokhoz                                                                                                                      |
| `auto/fast`         | Az alacsonyabb késleltetést és az egészséges szolgáltatókat részesíti előnyben                                                                                                     |
| `auto/cheap`        | Költségcsökkentő súlyozás: az alacsonyabb katalógusárakat részesíti előnyben; megtartja az LKGP-ragaszkodást, nem szigorúan a legolcsóbbat választja                               |
| `auto/subscription` | Csak a csomagban foglalt kvóta, élőben ellenőrizve; az üres készlet HTTP 503-at ad vissza, és soha nem használ számlázott tartalékot                                               |
| `auto/thrifty`      | subscription → keyless → free → cheap → premium, egyszerre egy szinttel; számlázást eredményezhet                                                                                  |
| `auto/offline`      | A kvóta elérhetőségét és a szolgáltató állapotát részesíti előnyben (`offline-friendly` csomag); nem offline következtetés — a kérések továbbra is távoli szolgáltatókhoz kerülnek |
| `auto/smart`        | A minőséget előnyben részesítő súlyozás 10%-os feltárási aránnyal                                                                                                                  |
| `auto/lkgp`         | Explicit LKGP, az alapértelmezett `auto` értékkel azonos súlyozással                                                                                                               |
| `auto/chaos`        | Párhuzamos panel szolgáltatónként egy modellel, alapértelmezés szerint legfeljebb öttel, amely egy választ ad vissza                                                               |

A súlyozási változatok megtartják az LKGP-ragaszkodást, így a `fast` és a `cheap` preferenciákat fejeznek ki, nem garantálják minden kérésnél a legalacsonyabb késleltetést vagy árat. Az `auto/chaos` több upstream-hívást indít. Az `auto/thrifty` fizetős kapacitást is használhat; a csomagkvótára való visszatérés a megújult jogosultságtól és a kapcsolati várakozási időtől függ, nem csupán a visszaállítási időtől. Lásd: [Előfizetés-első útválasztás](./SUBSCRIPTION_LADDER.md).

### Kategória × szint összeállítása (`auto/<category>:<tier>`)

Az OpenRouter-stílusú utótagok elválasztják egymástól, hogy **milyen típusú útvonalról** (kategória) van szó, illetve **hogyan kell optimalizálni** azt (szint), így szabadon kombinálhatja őket (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategóriák**: `coding` · `reasoning` · `vision` · `chat` · `multimodal`. A `vision`/`multimodal` megtartja a látásfeldolgozásra képes modelleket; a `reasoning` megtartja a következtetésre/gondolkodásra képes modelleket. A `coding` és a `chat` nem ad hozzá képességszűrőt. A nem csevegési kategóriák a minőséget előnyben részesítő súlyozást választják ki minden szintfelülírás előtt.
- **Szintek** (a pontozási súlyozás / készletszűrő kiválasztása): `fast` (gyors szállítás) · `cheap` (alias: `floor`, költségcsökkentő) · `reliable` (megszakítót alkalmazó állapot- és késleltetés-stabilitás) · `free` / `pro` (a készlet modell szint szerinti szűrése a `classifyTier` használatával — ingyenes szint és prémium). A `subscription` és a `thrifty` a kapcsolatalapú [előfizetési létrát](./SUBSCRIPTION_LADDER.md) alkalmazza.

| Példa                  | Feloldás                                                                    |
| ---------------------- | --------------------------------------------------------------------------- |
| `auto/coding:fast`     | jogosult készlet, alacsony késleltetésre optimalizált súlyozás              |
| `auto/coding:cheap`    | jogosult készlet, költségcsökkentő súlyozás (alias: `auto/coding:floor`)    |
| `auto/reasoning:pro`   | csak következtetésre/gondolkodásra képes modellek, prémium szint            |
| `auto/vision`          | látásfeldolgozásra képes modellek, minőséget előnyben részesítő súlyozással |
| `auto/multimodal:free` | multimodális képességű modellek, csak ingyenes szint                        |

Bármely érvényes `auto/<category>[:<tier>]` igény szerint feloldható; a válogatott részhalmaz a `/v1/models` végponton és az irányítópulton jelenik meg (`AUTO_SUFFIX_VARIANTS` az `open-sse/services/autoCombo/builtinCatalog.ts` fájlban). A kategória-/szintszerinti szűrés alapértelmezés szerint **hibabiztosan lezáró**: ha egyetlen jogosult modell sem felel meg, a virtuális kombináció készlete üres lesz, és a csevegésfeloldó HTTP 503-at ad vissza (`src/sse/handlers/chatHelpers.ts`). A szűrést az `open-sse/services/autoCombo/virtualFactory.ts` fájlban található `narrowPoolByCategoryTier` végzi.

Az `OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` visszaállítja az örökölt kategória-/szinttartalékot a teljes készletre, amikor a szűrés nem talál egyezést; ez elvetheti a kért szint- vagy képességkorlátozást. A modellcsalád-szűrők soha nem használják ezt a tartalékot, az előfizetés-alapú útválasztáshoz pedig továbbra is ellenőrzött, csomagban foglalt kapacitás szükséges.

> **Élő modellintelligencia:** az automatikus útválasztás alkalmasságát az élő **Arena ELO**-ranglisták és a **models.dev** szintadatai határozzák meg, ha az `ARENA_ELO_SYNC_ENABLED` jelző be van kapcsolva (ellenkező esetben a statikus alkalmassági térképre áll vissza).

**Használat:**

```bash
# Bármely OpenAI-formátumot támogató IDE- vagy CLI-eszköz
Alap URL: http://localhost:20128/v1
API-kulcs:  <your-endpoint-key>

# A kódban/konfigurációban állítsa be a modellt:
model: "auto"                 # kiegyensúlyozott alapértelmezés
model: "auto/coding"          # a kódolási feladatokhoz való illeszkedést részesíti előnyben
model: "auto/fast"            # az alacsonyabb késleltetést részesíti előnyben
model: "auto/cheap"           # az alacsonyabb katalógusköltséget részesíti előnyben
```

**Mi történik:**

1. Az OmniRoute felismeri az `auto/` előtagot a `src/sse/handlers/chat.ts` fájlban
2. Lekérdezi az adatbázisból az összes **aktív szolgáltatói kapcsolatot**
3. Alkalmazza a hitelesítési adatokat, a modell láthatóságát és a jogosultsági szűrőket
4. Az elérhető modellekből logikai szolgáltató-/modelljelölteket épít fel, és megtartja a jogosult fiókok engedélyezési listáit a továbbításhoz
5. Memóriabeli **virtuális kombinációt** épít fel (nem tárolja az adatbázisban)
6. A kiválasztott változat súlyozási profiljával és LKGP-stratégiájával útválaszt

**Főbb tulajdonságok:**

- ✅ **Mindig bekapcsolva:** Nincs kapcsoló, nincs kombináció-létrehozás, nincs szükség konfigurációra
- ✅ **Dinamikus:** Automatikusan tükrözi az aktuálisan csatlakoztatott szolgáltatókat
- ✅ **Munkamenet-ragaszkodás:** Az LKGP biztosítja, hogy az utoljára sikeres szolgáltató elsőbbséget élvezzen
- ✅ **Több fiókot is kezel:** A logikai szolgáltató/modelljelöltek megőrzik a jogosult fiókok engedélyezési listáit
- ✅ **Nincs szükség mentett kombinációra:** A virtuális konfiguráció memóriában marad; a normál útválasztási metrikák és futásidejű állapot továbbra is megőrizhetők

### Kulcsonkénti jelöltvezérlés (#7819, 1.+2. szint)

A `GET /v1/auto-combo/{channel}/candidates` (`{channel}` = az `auto/` utáni utótag, vagy
az alapcsatorna esetén a literális `auto`) egy **csak olvasható** végpont, amely felsorolja egy
`auto/*` csatorna aktuális jelöltkészletét élő elérhetőségi adatokkal kiegészítve, a meglévő
ellenállóképességi lekérdezéseket újra felhasználva (soha nem a nyers megszakító `state` értékét):

- szolgáltatói áramkörmegszakító — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- kapcsolati lehűlési idő — `rateLimitedUntil` / `testStatus` a feloldott
  `provider_connections` sorban
- modellzárolás — `isModelLocked(provider, connectionId, model)`

Minden jelölt tartalmazza továbbá ennek az API-kulcsnak a `excluded` jelzőjét. A kizárások
API-kulcsonként vannak tárolva (az `auto_candidate_overrides` táblában, a `128` migrációban) — az OmniRoute
egybérlős, és nincs `users` táblája, ezért az `apiKeyId` a legközelebbi valódi hívónkénti
azonosító —, és a jelöltkészlet szűk keresztmetszeténél vannak érvényesítve az
`open-sse/services/autoCombo/virtualFactory.ts` fájlban, a tiszta, egységtesztekkel tesztelt
`filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`) segítségével.
A szűrő **engedékeny hibakezelésű**: a be nem állított apiKeyId/channel, illetve az adatbázis-lekérdezés
hibája egyaránt szűretlenül hagyja a készletet, így egy konfigurált felülbírálásokkal nem rendelkező
üzemeltető útválasztása bájtról bájtra megegyezik a funkció előtti állapottal.

**Egy későbbi feladatra halasztva:** jelöltenkénti súlyok + explicit sorrend (3. szint
— a meglévő súlyozott/prioritási stratégiaútvonalakba kerülnek) és egy adott
`combo.ts` stratégia rögzítése csatornánkénti `auto/*` értékre (4. szint). Lásd a #7819 tervét
annak a nyitott kérdésnek a részleteiért, hogy a felülbírálások maradjanak-e API-kulcsonkéntiek,
vagy az egybérlős modell miatt globálissá váljanak.

**A háttérben:**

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

**Implementációs fájlok:**

| Fájl                                                      | Cél                                                 |
| --------------------------------------------------------- | --------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Prefixelemző (`parseAutoPrefix`)                    |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Virtuális `AutoComboConfig` objektumokat hoz létre  |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Tesztelési hook a szolgáltatói registry utánzásához |
| `src/sse/handlers/chat.ts`                                | Integráció: az auto-prefix rövidre zárása           |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` rendszerbejegyzés           |

## Fiókbeállítások a mentett automatikus kombinációkhoz

Az Intelligens Auto szerkesztő opcionális lehetőséget kínál** Fiókbeállítások** szakasz. Mindegyik kapcsolat lehet Preferált, Normál (alapértelmezett), Fenntartott vagy Kizárt. Több kapcsolat is megoszthat egy szintet. Az automatikus az első jogosult rétegen belül választ, megtartva ott scoring/router viselkedését; a sikertelen kísérletek a fennmaradó konkrét számlákra esnek át, előnyösebb a normál előtt a tartalékolás előtt. Ez a kombináció soha nem használja a kizárt kapcsolatokat.

A beállítás `config.accountPreferences` néven tárolódik, ID csatlakozással kulcsolható:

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

A kihagyott vagy üres térkép megtartja a meglévő útvonaltervet. A beállítások nem engedélyezik a letiltott kapcsolatokat, nem adnak hozzáférést API-kulcshoz, nem állítják vissza a kvóta által blokkolt jelölteket, és nem kerülik ki a költségvetés ellenőrzését. Minden kísérlet a konkrét kapcsolatra korlátozódik, így a fiók visszaállítása nem ugorhat a kombinált útválasztó mögé. A meglévő munkamenet-affinitás megtarthat egy jogosult fiókot; a natív fordulóhoz kötött fiók kizárása megáll, amely a fiókok csendes váltása helyett fordul.

A konfigurált beállítások a fióktudatos automatikus elérési utat használják: a nem kötött kontextus-gyorsítótár, az intelligens csővezeték, a káosz és az árnyék-parancsikonok nem kerülnek kiküldésre. A spekulatív fedezeti ügylet le van tiltva ezeknél a kéréseknél, így a tartalékszámlák nem versenyezhetnek a preferált fiókokkal. Más kombinált stratégiák nem értelmezik ezt a beállítást. Ha a kombót leváltja az Automatikusról, akkor a mentett beállítások megmaradnak a későbbi visszakapcsoláshoz.

## Valós modellazonosítóval egyező combo-nevek

Az olyan combo, amelynek `name` értéke megegyezik egy csupasz modellazonosítóval (például egy `gpt-5.5` nevű combo), **szándékos, támogatott minta**, nem hiba: ez a modellenkénti azonosító szerinti szolgáltatói tartalékmechanizmus megvalósítása, amelyet a
[#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940) dokumentál. Mivel a combo feloldása megelőzi a csupasz modellazonosító feloldását
(`getComboForModel()` a `src/sse/services/model.ts` fájlban), a csupasz
`gpt-5.5` azonosítóra irányuló kérés a combo célpontjain keresztül lesz
irányítva (például `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`), nem pedig közvetlenül egyetlen szolgáltatóhoz — ez újra felhasználja a
[#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) számára kialakított combo-a-átírás-előtti elsőbbséget, és ezt a
`tests/unit/responses-combo-resolution-3227.test.ts` és a
`tests/unit/combo-name-codex-responses-rewrite.test.ts` regressziós tesztek
ellenőrzik.

Egy combo létrehozását vagy átnevezését olyan névre, amely árnyékol egy valós modellazonosítót, **soha nem utasítja el a rendszer** — ez megtörné ezt a dokumentált munkafolyamatot. Ehelyett (#8530) a `POST /api/combos` és a `PUT /api/combos/[id]` egy nem blokkoló
`warning` mezőt csatol a válaszhoz, amikor az (új) név ütközik egy valós
modellazonosítóval:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Indításkor a `scanComboModelNameCollisionsAtBoot()`
(`src/instrumentation-node.ts`) szintén naplóz egy egysoros `[STARTUP]` figyelmeztetést, amely felsorolja minden olyan meglévő combo nevét, amely árnyékol egy modellazonosítót, így azok az üzemeltetők is értesülnek róla, akik véletlenül, nem pedig szándékosan (a #6940 szerint) kerültek ebbe a helyzetbe. Az észlelést végző segéd a `src/lib/combos/modelNameCollision.ts` fájlban található.

## Egyéni kombináció meghívása kliensből

A mentett kombinációk (Beállítások → Kombinációk) csak akkor használatosak, ha a kliens a kombináció **pontos nevét** küldi a `model` mezőben — a kombináció nevére nincs fuzzy vagy részleges egyezés, és nincs `auto/` előtag sem. A feloldás sorrendje (`getComboForModel()` itt: `src/sse/services/model.ts`):

1. pontos kombinációnév-egyezés (`model: "my-combo"`),
2. `combo/<name>` előtag (`model: "combo/my-combo"`),
3. modell→kombináció globális mintaleképezések (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Két gyakori buktató:

- **Az `auto` nem használja a saját kombinációit.** Az `auto`/`auto/*` létrehozza a saját, nulla konfigurációt igénylő jelöltkészletét, és csak akkor veszi figyelembe a mentett kombinációkat, ha egy kombináció szó szerint `auto` néven szerepel (ez nem ajánlott). Ha egy kombináción keresztül szeretnél irányítani, küldd annak pontos nevét — ne az `auto` értéket.
- **Az `openrouter/auto` egy valódi, fizetős OpenRouter-termék** („Auto Best Available”), nem pedig OmniRoute-alias. Ez az OpenRouter-regisztráció egyetlen statikus modellbejegyzése (`open-sse/config/providers/registry/openrouter/index.ts`), és külön kerül számlázásra. Használd a Beállítások → Útválasztás → Fizetős modellek elrejtése lehetőséget, hogy kizárd az `auto` készleteiből.

Az eredeti félreértés dokumentációját lásd a [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) és [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) hivatkozásokban.

## Működés (perzisztált Auto-Combo-k)

Az Auto-Combo Engine dinamikusan pontozza a szolgáltató-/modelljelölteket **16 deklarált
tényező** alapján (ezek meghatározása itt található: `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Az alapértelmezett
súlyok összege `1.0`; az egyéni súlyokat a `normalizeScoringWeights()` újranormalizálja. Három
tényező alapértelmezett súlya nulla: `cacheAffinity`, `resetWindowAffinity` és `reliability`.
A módcsomagok a `reliability` tényezőhöz `0.03` súlyt rendelnek, a `reliability-first` csomagban pedig
`0.04`-et; a `quality` alapértelmezés szerint és a `quality-first` csomagban `0.03` súlyt kap,
a többi csomagban pedig `0.02`-t.
A `cacheAffinity` a súlyozott pontszámon kívül a prompt-gyorsítótár deduplikációját is vezérli.

![Auto-Combo 16 tényezős pontozása](../diagrams/exported/auto-combo-scoring.svg)

> Forrás: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (újragenerálás a következővel: `npm run docs:render-diagrams`). A fájlnév történelmi okokból maradt meg; a forrás és a renderelt diagram a `DEFAULT_WEIGHTS` értékben deklarált mind a 16 tényezőt megjeleníti.

| Tényező               | Alapértelmezett súly | Leírás                                                                                                                                                                                                                                      |
| :-------------------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `quota`               | 0.1429               | Fennmaradó kvóta / rátakorlátozási tartalék [0..1]                                                                                                                                                                                          |
| `health`              | 0.1605               | Állapotpontszám az áramkörmegszakítótól (CLOSED=1.0, HALF_OPEN=0.5, OPEN=0.0)                                                                                                                                                               |
| `costInv`             | 0.1429               | A **kevert** költség inverze (60% bemeneti + 40% kimeneti tokenár, normalizálva) — az olcsóbb magasabb pontszámot kap                                                                                                                       |
| `latencyInv`          | 0.1143               | A p95 késleltetés inverze, a készlethez normalizálva — a gyorsabb magasabb pontszámot kap                                                                                                                                                   |
| `taskFit`             | 0.0762               | A feladattípushoz való illeszkedés (kódolás, felülvizsgálat, tervezés, elemzés, hibakeresés, dokumentáció)                                                                                                                                  |
| `stability`           | 0.0476               | Varianciaalapú stabilitás a késleltetés szórása alapján — az a jelölt, amelynek válaszideje jobban ingadozik, alacsonyabb pontszámot kap                                                                                                    |
| `tierPriority`        | 0.0476               | Fiókszint-prioritás — Ultra=1.0, Pro=0.67, Standard=0.33, Free=0.0                                                                                                                                                                          |
| `tierAffinity`        | 0.0476               | A jelölt szintje és a manifest által ajánlott szint közötti affinitás                                                                                                                                                                       |
| `specificityMatch`    | 0.0476               | A kérés specifikussága (manifest-tipp) és a modell szintje közötti egyezés                                                                                                                                                                  |
| `contextAffinity`     | 0.0476               | A kérés kontextusablak-igénye és a modell kontextusablaka közötti affinitás                                                                                                                                                                 |
| `sessionAvailability` | 0.0476               | A jelölt kapcsolatának OAuth-munkamenet-elérhetősége az adott munkamenethez (`getOAuthSessionAvailability()`; a nem OAuth-kapcsolatok pontszáma 1.0)                                                                                        |
| `connectionDensity`   | 0.0476               | A terhelést azonos szolgáltatóhoz tartozó kapcsolatok között osztja el (koncentrációellenes tényező)                                                                                                                                        |
| `cacheAffinity`       | 0.00                 | Rendezvous-hash-alapú affinitás ahhoz a kapcsolathoz, amely a legnagyobb valószínűséggel már tárolja a kérés prompt-gyorsítótár-előtagját (`open-sse/services/combo/promptCacheAffinity.ts`); alapértelmezés szerint letiltva (#8008)       |
| `resetWindowAffinity` | 0.00                 | Azokhoz a kapcsolatokhoz való igazítás, amelyek kvóta-visszaállítási ablaka kedvező (alapértelmezés szerint letiltva)                                                                                                                       |
| `quality`             | 0.03                 | A routing-események minőségkövetője által biztosított, visszajelzésen alapuló kimenetiminőség-jelzés; a megfigyelések nélküli jelöltek semleges 0.5 értéket kapnak                                                                          |
| `reliability`         | 0.00                 | A megfigyelt sikeres műveletek aránya, `1 - failureRate`, 24 órányi használati előzményből, tízmintás alsó korláttal (egyébként valós idejű metrikák alapján); a megfigyelések nélküli jelöltek értéke 1.0. Alapértelmezés szerint letiltva |

A memóriában lévő `quality` követő (`open-sse/services/routing/quality.ts`) hideg újraindítás után
üres, ezért minden jelölt semleges `0.5` értéket kap, amíg meg nem érkeznek az
első megfigyelések.

> **Olvashatatlan kvóta (#15347).** Ha egy szolgáltatónak van kvótalekérdezője, de az nem ad vissza
> olvasható eredményt (sikertelen lekérés, hiányzó hitelesítő adatok, csak üzenetet tartalmazó
> használati adatok vagy hibás pillanatkép, amelyben nincs értelmezhető `windows`, és nincs véges
> `percentUsed`, beleértve a `percentUsed: null` értéket is), a jelölt `0` pontot kap a `quota`
> tengelyen, végső pontszámát pedig megszorozzuk a
> `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` értékével (0.5, `autoStrategy.ts`), ugyanazzal a
> lágy büntetési mintával, mint a kapcsolatállapot miatti büntetés esetén. Egy sikertelen használati
> adatokra vonatkozó lekérés a telemetriáról, nem pedig a szolgáltatóról szolgáltat bizonyítékot,
> ezért szigorúan minden valódi leolvasás mögé kerül rangsoroláskor, beleértve a megerősített,
> 100%-ban kihasznált értéket is, de soha nem kerül keményen letiltásra vagy eltávolításra. A
> korlátozás nélküli szolgáltató `unlimited: true` értéket jelent, és teljes kvótapontszámot kap; az
> olyan szolgáltatónak, amelyhez nincs regisztrált kvótalekérdező, egyáltalán nincs telemetriaforrása,
> ezért megőrzi az alapértelmezett `100` értéket.

**Összeg:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0`, ahogy az a `DEFAULT_WEIGHTS` értékben deklarálva van; a felhasználó által konfigurált súlyokat a pontozás előtt a `normalizeScoringWeights()` egy eloszlássá normalizálja.

## Módcsomagok

6 előre definiált súlyprofil az `open-sse/services/autoCombo/modePacks.ts` fájlban. Minden csomag teljes egészében lecseréli az alapértelmezett súlyokat, hogy a kiválasztást egy adott cél felé terelje. Mindegyik csomag súlyainak összege eleve `1.0` (négy tizedesjeggyel kiírva `0.9999`), így a `normalizeScoringWeights()` függvénynek nincs mit érdemben korrigálnia, amikor egy csomag aktív — az alábbi értékeket alkalmazza a pontozó, a kerekítéstől eltekintve.

| Tényező               | ship-fast  | cost-saver | quality-first | offline-friendly | reliability-first | chaos-mode |
| :-------------------- | :--------- | :--------- | :------------ | :--------------- | :---------------- | :--------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752        | **0.3324**       | 0.1133            | 0.0376     |
| `health`              | 0.2667     | 0.1810     | 0.1714        | 0.2667           | **0.3524**        | **0.4000** |
| `costInv`             | 0.0276     | **0.3324** | 0.0276        | 0.0752           | 0.0181            | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524**    | 0.0000           | 0.0952            | 0.1905     |
| `stability`           | 0.0000     | 0.0476     | 0.1429        | 0.0952           | 0.1905            | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276        | 0.0376           | 0.0276            | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `quality`             | 0.02       | 0.02       | **0.03**      | 0.02             | 0.02              | 0.02       |
| `reliability`         | 0.03       | 0.03       | 0.03          | 0.03             | **0.04**          | 0.03       |

Megjegyzések:

- **A csomagok tartalmazzák a `quality` és a `reliability` értékét** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`), és teljes egészében lecserélik a súlytérképet (`weights = pack`, nem összevonás történik). A `DEFAULT_WEIGHTS` értékei `quality 0.03 / reliability 0`; a `balanced`/`default` kiválasztása megtartja ezeket az alapértelmezéseket, míg egy csomag kiválasztásakor a csomag fenti értékei lépnek érvénybe. Üres készlet esetén (még nincsenek megfigyelések, ezért `quality 0.5` és `reliability 1`) ez a két tényező egy általános csomagnál `+0.04` értéket ad hozzá (`0.03 + 0.01`), a `quality-first` esetén `+0.045`, a `reliability-first` esetén pedig `+0.05` értéket.
- A `tierAffinity`, a `specificityMatch` és a `resetWindowAffinity` értéke minden csomagban kifejezetten `0`.
- Az egyes csomagok hangsúlyai röviden:
  - **ship-fast** → latencyInv 0.3048 + health 0.2667 (alacsony késleltetésű, egészséges kapcsolatok)
  - **cost-saver** → costInv 0.3324 (a legolcsóbb tokenek nyernek)
  - **quality-first** → taskFit 0.3524 + stability 0.1429 + quality 0.03, az összes csomag közül a legmagasabb (a feladathoz legjobb, következetesen működő modell)
  - **offline-friendly** → quota 0.3324 + health 0.2667 (maximális tartalék, a sebességtől/költségtől függetlenül)
  - **reliability-first** → health 0.3524 + stability 0.1905 + reliability 0.04, az összes csomag közül a legmagasabb (a legkevesebb meglepetés)
  - **chaos-mode** → health 0.4000 + taskFit 0.1905 (az `auto/chaos` súlycsomag ezeket rendeli a panel tagjaihoz; a párhuzamos szétosztás nem olvassa ezeket a súlyokat, és ez nem hibabefecskendezési profil, lásd: [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out))

### Kérésenkénti vezérlők (fejlécek) — #6023 / #6024 / #6025 / #3470

Egy `auto` kombináció **kérésenként** vezérelhető három fejléc segítségével, a
kombináció tárolt konfigurációjának módosítása nélkül. Ezek csak az `auto` stratégiára és csak az őket
tartalmazó kérésre érvényesek; ha a fejléc hiányzik, a kombináció mentett `modePack`/`budgetCap`/`budgetFallback`
értékei lesznek használva.

| Fejléc                        | Elfogadott értékek                                                                                                                                                                                        | Hatás                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | egy előre beállított alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) vagy egy nyers csomagnév (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Felülírja a pontozási súlyokat ennél a kérésnél. A `balanced`/`default` az alapértelmezett súlyokat kényszeríti ki (csomag nélkül). Az ismeretlen értékeket a rendszer figyelmen kívül hagyja (a konfiguráció megmarad).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `X-OmniRoute-Budget`          | egy pozitív szám (kérésenkénti maximális összeg USD-ben)                                                                                                                                                  | Szigorú költségplafon: a rendszer a kiválasztás előtt kiszűri azokat a jelölteket, amelyek becsült költsége meghaladja ezt. Azt, hogy mi történjen, amikor **minden** jelölt meghaladja, az alábbi `X-OmniRoute-Budget-Fallback` szabályozza.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (alapértelmezett, aliasok: `cheapest-viable`, `soft`) vagy `strict` (aliasok: `block`, `hard`)                                                                                                 | `cheapest`: tartalékmegoldásként a globálisan legolcsóbb jelöltet választja, még akkor is, ha az továbbra is meghaladja a korlátot (örökölt működés). `strict`: megtagadja a kiválasztást — a kérés azonnal meghiúsul `HTTP 402` válasszal a keret észrevétlen túllépése helyett. Az ismeretlen értékeket a rendszer figyelmen kívül hagyja.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `X-OmniRoute-Effort`          | `auto` (a többi érték fenntartva)                                                                                                                                                                         | Adaptív gondolkodási keret: ha a kérés **semmilyen** formában nem tartalmaz következtetési mezőt (`reasoning_effort`, `reasoning`, `thinking`), az átjáró determinisztikus, a kérés szerkezetéből származó jelek (az utolsó felhasználói üzenet hossza, a kontextus mérete az utolsó felhasználói üzenetig, korábbi eszközeredmények, az eszközhurok mélysége) alapján oldja fel az `auto` értéket `low`/`medium`/`high` értékre. A jelek az aktuális fordulóra korlátozódnak — az utolsó felhasználói üzenet után minden figyelmen kívül marad —, így egy eszközhurokban minden kérés ugyanarra a szintre oldódik fel (állapotmentes, fordulónkénti rögzítés, munkamenet-állapot nélkül, a hurkon belüli olyan szintemelés nélkül, amely megtörné a felsőbb réteg promptgyorsítótárának előtagjait). A kliens által explicit módon megadott következtetési mező mindig elsőbbséget élvez. Azokra a kérésekre korlátozódik, amelyek felsőbb rétegbeli továbbítása az OpenAI Chat Completions formára oldódik fel (`targetFormat === FORMATS.OPENAI`) — a `reasoning_effort` OpenAI-formájú mező, ezért a fejlécnek nincs hatása Claude- vagy Gemini-célú kérés esetén (lásd: `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). |

```bash
# A leggyorsabb profil kikényszerítése, a kérés költségének korlátozása 0,05 USD-ra, és a túlköltés helyett szigorú blokkolás
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

A feloldás tiszta függvény (`open-sse/services/autoCombo/requestControls.ts`); a
feloldott értékek a motor meglévő `config.modePack` / `config.budgetCap` /
`config.budgetFallback` bemeneteibe kerülnek. Egy kombináció eltárolt `config.budgetFallback` ("strict" |
"cheapest") értéke határozza meg az állandó szabályzatot; a fejléc ezt egyetlen kérés erejéig felülírja.

## Összes útválasztási stratégia

Az OmniRoute kombinációs motorja **22 útválasztási stratégiát** támogat (a `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES` fájlban deklarálva). Maga az Auto Combo motor az `auto` stratégia alatt érhető el; a többi a mentett kombinációkhoz használható.

| Stratégia           | Leírás                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Első célponttal kezdődő, explicit prioritást használó rendezett lista                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `weighted`          | Kérésenkénti arányos véletlenszerű választás a célpont súlya alapján; a többi célpont tartalék lehetőségként szolgál (lásd alább)                                                                                                                                                                                                                                                                                                                                                                          |
| `round-robin`       | A célpontok sorrend szerinti ciklikus használata, rögzített kötegekben (alapértelmezés szerint célpontonként 3 siker; lásd alább)                                                                                                                                                                                                                                                                                                                                                                          |
| `context-relay`     | Prioritási sorrend és egy átadási összefoglaló, amikor a beszélgetés egy másik fiókhoz kerül                                                                                                                                                                                                                                                                                                                                                                                                               |
| `fill-first`        | Az egyes célpontok kvótájának teljes kitöltése, mielőtt a következőre lépne                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `p2c`               | Két célpont mintavételezése, majd az egészségesebb és gyorsabb előnyben részesítése                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `random`            | Minden kérésnél új Fisher–Yates-keverés; egymást követő kérések ugyanazon a célponton is kezdődhetnek                                                                                                                                                                                                                                                                                                                                                                                                      |
| `least-used`        | A kombinációban a legkevesebb rögzített kéréssel rendelkező célpont kiválasztása (modellenként + fiókonként)                                                                                                                                                                                                                                                                                                                                                                                               |
| `cost-optimized`    | Először a katalógus szerinti legalacsonyabb bemeneti tokenenkénti árat használó célpont kipróbálása; az ismeretlen árú célpontok kerülnek a végére (nem a végső kérés költsége alapján)                                                                                                                                                                                                                                                                                                                    |
| `reset-aware` ⭐    | A fennmaradó munkamenet- és heti kvóta, valamint a visszaállítás sürgősségének pontozása; közeli eredmények esetén váltogat                                                                                                                                                                                                                                                                                                                                                                                |
| `reset-window`      | Azon célpontok előnyben részesítése, amelyek kvótaablaka a leghamarabb áll vissza                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `expiry-first`      | Annak a fióknak a kvótájának felhasználása először, amely egyébként kihasználatlanul járna le — elsőként a legnagyobb fennmaradó kvótával és a legközelebbi visszaállítási határidővel rendelkező fiók kerül sorra                                                                                                                                                                                                                                                                                         |
| `headroom`          | A legnagyobb fennmaradó kvótaí kapacitással rendelkező célpont kiválasztása                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `quota-weighted`    | A kérések elosztása a kvóta rendelkezésre állása és a folyamatban lévő terhelés alapján; a munkamenet-affinitás megőrzése                                                                                                                                                                                                                                                                                                                                                                                  |
| `strict-random`     | Kevered pakli kombinációnként: minden célpont egyszer használatba kerül az újrakeverés előtt; az egyik ciklus utolsó eleme soha nem kezdi a következőt                                                                                                                                                                                                                                                                                                                                                     |
| `auto`              | Az Auto Combo pontozásának használata (16 tényező alapján) — **ajánlott**                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `lkgp`              | Utolsó ismert jó útvonal (az utolsó sikeres szolgáltatóhoz rögzít, majd szabályokra vált vissza)                                                                                                                                                                                                                                                                                                                                                                                                           |
| `context-optimized` | Először a legnagyobb ismert kontextusablak kipróbálása (feloldott modellképesség-korlátok alapján)                                                                                                                                                                                                                                                                                                                                                                                                         |
| `cache-optimized`   | Annak a használható kapcsolatnak az előnyben részesítése, amely várhatóan gyorsítótárban tartja a prompt előtagját (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                                                                               |
| `fusion` 🧬         | Modellekből álló panel párhuzamos meghívása, majd egyetlen válasz összeállítása egy bíró segítségével (lásd alább)                                                                                                                                                                                                                                                                                                                                                                                         |
| `pipeline`          | A célpontok egymás utáni futtatása úgy, hogy minden lépés kimenete a következő lépés bemenetébe kerül; csak a végső válasz lesz visszaadva (#6396)                                                                                                                                                                                                                                                                                                                                                         |
| `jev`               | Felhasználó által rangsorolt preferencialista; a TypeSafe Jev dönti el, hogy a bejegyzések közül melyek fussanak ehhez a kéréshez. Először a győztes, a többi engedélyezett célpont pedig megtartja a sorrendedet. Opcionális és fizetős: csak akkor hívódik meg, ha a `COMBO_JEV_STRATEGY_ENABLED` be van kapcsolva (alapértelmezés szerint ki van kapcsolva); minden hívás egy korlátozott méretű kivonatot küld az api.typesafe.ai címre. Ha nem érhető el, visszaáll a sorrended használatára (#15276) |

⭐ = Újdonság a v3.8.0 verzióban · 🧬 = Újdonság a v3.8.36 verzióban

A `jev` stratégia csak akkor indít fizetős TypeSafe-hívásokat, ha a `COMBO_JEV_STRATEGY_ENABLED` engedélyezve van.
Önmagában egy tárolt TypeSafe-kulcs nem engedélyezi ezt. Kikapcsolt jelző mellett a kombináció
megtartja az operátor sorrendjét anélkül, hogy ezt a hívást végrehajtaná (`open-sse/services/combo/jevAsk.ts`).

### A `weighted` szemantikája

A `weighted` **kérésenkénti, arányos véletlenszerű választást** jelent
(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), nem kiegyenlítést:

- Minden kérés egyetlen lépést választ a `weight / totalWeight` valószínűséggel; a fennmaradó lépések
  csökkenő súly szerint rendezve szolgálnak tartalékláncként az adott kéréshez.
- A `0` súlyú (vagy súly nélküli) lépés **soha nem kerül kiválasztásra**, amíg bármely másik lépés
  súlya nagyobb `0`-nál — csak tartalékként szolgálhat, ha a kiválasztott lépés sikertelen. Csak akkor
  válik a kiválasztás egyenletessé, ha **minden** súly `0`.
- Azok a lépések, amelyeknek minden célpontja elérhetetlen — a szolgáltató áramköri megszakítója `OPEN`,
  a kapcsolat várakozási ideje vagy a modell zárolása miatt — a kiválasztás előtt eltávolításra kerülnek
  (`open-sse/services/combo/targetResolution.ts`), ezért egyetlen egészséges lépés ideiglenesen minden
  kérést megnyerhet.
- A `stickyWeightedLimit` (kombinációs konfiguráció, alapértelmezés szerint `1` = kikapcsolva) a kiválasztott
  lépést a megadott számú egymást követő sikerig rögzíti, mielőtt újra kiválasztás történne.

Szigorú rotációhoz használd a `round-robin` stratégiát; a `weighted` azonos súlyai statisztikai — nem
szigorú — egyensúlyt biztosítanak.

### Ügynökalapú pipeline mód

Egy legalább két modellt tartalmazó `pipeline` kombináció engedélyezheti a tervező-/végrehajtó-alapú
útválasztást a `config.agenticOrchestration.enabled` beállítással. Az első célpont kezeli a tervezést
és a végső válaszokat; a második célpont kliensnatív eszközhívásokat bocsát ki. Az OmniRoute felismeri
a kérési protokollból az eszközeredmények folytatásait, megkérdezi a tervezőt, hogy szükség van-e újabb
eszközkörre, majd dinamikusan a végrehajtót vagy a tervezőt teszi a kliens felé néző végső lépéssé.

Az opcionális `config.agenticOrchestration.contextCompaction` külön payloadkeretet alkalmaz minden
tervezői vagy végrehajtói küldés előtt. Kifejezetten engedélyezni kell:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Ezek az operátor által kiválasztott, szerializált JSON-karakterkeretek, nem pedig tokenalapú
kontextusablakok vagy garantált upstream-korlátok. A pontos modellazonosítók felülírják az
alapértelmezést. A küszöbérték felett a tömörítés eltávolítja az azonos eszközdefiníciókat, kivonattal
rövidíti a túlméretezett eszközbizonyítékokat, és a régi, teljes előzménycsoportokat a célarány felé
haladva eltávolítja. Megőrzi a rendszer-/fejlesztői utasításokat, a legutóbbi felhasználói kérést,
az utolsó eszközkört — beleértve a párhuzamos hívásokat és eredményeket —, valamint a Gemini kezdő
útválasztási utasítását. A legfelső szintű utasítások és az eszközbeállítások megmaradnak. Egy
kihagyásjelző rögzíti az eltávolított előzményeket; ez determinisztikus csonkolás, nem szemantikai
összefoglalás. Ha a rögzített kontextus a tömörítés után is meghaladja a keretet, a kérés 413-as
hibával tér vissza, mielőtt kapcsolatba lépne a modellel. Kikapcsolt tömörítés esetén, illetve a
küszöbérték alatt a kérés változtatás nélkül halad tovább.

Az eszközeredmény-folytatások esetén az OmniRoute akkor is leállítja a végrehajtást, ha két egymást követő, befejezett körben változatlan eredményekkel ugyanazok az eszközhívások ismétlődnek, vagy ha két egymást követő körben minden explicit módon megjelölt eredmény sikertelen volt. A megváltozott eredmények engedélyezik az ismételt hívásokat (például lekérdezés esetén). A védelem új felhasználói kéréskor alaphelyzetbe áll, a párhuzamos hívásokat egyetlen körbe csoportosítja, és támogatja az Anthropic, a Chat Completions, a Responses és a Gemini előzményeit. A tervező megkapja az okot, és övé a végső válasz akkor is, ha újabb eszközkört kér.

A második célpont utáni további modellek sorrendben végrehajtási tartalékok. A sikertelen HTTP-válasz vagy átviteli kivétel továbbléptet a következő végrehajtóra, miközben ugyanaz a tervezői döntés és a natív eszközök maradnak érvényben, de az adott végrehajtó saját lépésre vonatkozó promptja és feloldott kapcsolata kerül használatra. Az első sikeres válasz változatlanul kerül visszaadásra, az SSE-streamelést is beleértve; a sikeres streamelés megkezdése utáni hibák itt nem próbálhatók újra. Ha minden végrehajtó hibázik, az utolsó hiba kerül visszaadásra. Az ügyfél általi megszakítás leállítja a küldést.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

A végrehajtó egy válaszban több, egymástól független hívást is kibocsáthat. A függő hívásokat az ügyfél későbbi eszközeredmény-fordulói kezelik, miközben a tervező minden eredményt felülvizsgál.
A `maxToolRounds` alapértelmezett értéke `8`, és `1`–`32` közötti értéket fogad el; az érték elérésekor a tervezőnek a lehető legjobb elérhető végső választ kell előállítania. A belső tervezői döntések pufferelve vannak, miközben a kiválasztott, ügyfél felé küldött válasz megőrzi az eredeti streamelési beállítást.

### `round-robin` tapadó köteg és fiókbővítés

A round-robin kötegelt, nem lépésenként egy kérést küld:

- A `stickyRoundRobinLimit` (először a combo konfigurációja, majd a `comboStickyRoundRobinLimit`, végül a `settings.stickyRoundRobinLimit`, alapértelmezés szerint **3**) ugyanazt a célpontot ennyi egymást követő sikerig tartja meg, mielőtt rotálna. Az egyszeri kérésenkénti rotációhoz állítsd a combo felülbírálását `1` értékre. A combo szerkesztője megjeleníti a tényleges értéket és azt is, hogy melyik rétegből származik.
- A `connectionAwareExpansion` (először a combo konfigurációja, majd a settings, alapértelmezés szerint **false**) minden szolgáltatói szintű lépést fiókonkénti célpontokra bont a rotáció előtt. A B csoport stratégiái (priority, weighted, round-robin, random, p2c, least-used, cost-optimized, lkgp, fill-first, strict-random, context-optimized, cache-optimized, context-relay, fusion, pipeline, jev) mindaddig szolgáltatói szintű nézetet tartanak fenn, amíg ez nincs bekapcsolva. A combo szerkesztője az öröklés / be / ki lehetőségeket jeleníti meg; az öröklés a globális alapértelmezést használja (ki).
- A prompt-gyorsítótár lokalitásán alapuló útválasztás (`promptCacheAffinityEnabled`, alapértelmezés szerint **true**) átrendezi a rögzített kapcsolatokat, hogy az egyező gyorsítótárkulcsok ugyanazon a fiókon maradjanak. Elsőbbséget élvez a round-robin és a súlyozott rotációval szemben a rögzített, fiókonkénti lépések között. Ha szigorú rotációra van szükséged, kapcsold ki a Settings → Combo defaults alatt. Combo-szintű felülbírálás nincs.

Egy modell több fiók közötti rotációjához inkább **egy dinamikusfiók-lépést** használj (üres
`connectionId`, a teljes készlet), `1` értékű tapadási korláttal, ne pedig három rögzített `connectionId` értéket.
A rögzített lépések és az affinitás ugyanarra a fiókra szűkíti a választást akkor is, amikor az RR-számláló továbblép.

### Gondolkodás visszatartása (opt-in)

Alapértelmezés szerint a combo abban a pillanatban rögzíti a streamelési célpontot, amikor annak első eseménye gondolkodást tartalmaz.
Az a célpont, amely egy ideig gondolkodik, majd megszakad, már rögzítette a streamet, így a combo nem tud szabályosan tartalékra váltani. A visszatartás megszünteti ezt a hiányosságot azoknál a combóknál, amelyek ezt kérik:

- Ehhez szükség van a `COMBO_REASONING_HOLDBACK_ENABLED` funkciójelzőre (alapértelmezés szerint **off**) és a combo **saját** konfigurációjában a `retainReasoningBeforeAnswer: true` beállításra. A Settings → Combo defaults soha nem engedélyezi ezt.
- Hatókör: streamelt, egyetlen választást tartalmazó Chat Completions-kérés egyszerű szöveges előzményekkel (eszközök, eszközeredmények és média nélkül), hozzárendelt munkamenet vagy rögzített modell nélkül, valamint szekvenciális küldéssel (nincs hedging és nincs védett prioritási célpont). Minden más esetben a jelenlegi működés marad érvényben. Ez célpontonként az első kimeneti kapun belül fut, ezért célpontonkénti, `0`-nál nagyobb időtúllépésre is szükség van: letiltott időtúllépés esetén a visszatartás nem kerül alkalmazásra (a gondolkodás a szokásos módon streamelődik), és a futtató figyelmeztetést naplóz, amely megnevezi a célpontot.
- Amíg a célpont csak gondolkodást, szerepeseményeket vagy megjegyzéseket küld, a stream vissza van tartva. Az első válasz-token, eszközhívás, visszautasítás, befejezési ok vagy fel nem ismert keret rögzíti a streamet, és minden visszatartott bájt egyszer, sorrendben eljut az ügyfélhez. Legfeljebb **64 KiB** tartható vissza, és továbbra is érvényes a célpont fennmaradó első kimeneti kerete.
- Ha a célpont megszakad, túllépi az időkorlátot, vagy gondolkodás közben túllépi a korlátot, a combo a következő célpontra lép. Csak a megszakítás vagy az időtúllépés hagy hátra vázlatot; a túlcsordulás soha nem továbbít ilyet. A vázlat csak olyan célponthoz kerül továbbításra, amelynek szolgáltatója szerepel a combo `reasoningCheckpointProviders` listáján; nem megbízható JSON-adatként, egy bevezető system message-ben, a hitelesítő adatokra emlékeztető karakterláncok kitakarásával. A listán nem szereplő célpont, illetve az eszközhívásra képes kérés az eredeti törzset kapja. Az aláírt, titkosított vagy rejtett gondolkodás soha nem része a vázlatnak.
- A vázlat csak a kérés idejére él a memóriában. Soha nem kerül naplózásra, és az azt továbbító küldés úgy van kezelve, mint egy naplózás nélküli kérés: sem hívásnapló, pipeline-rögzítés, sem megőrzött kérés-adattartalom nem őrzi meg az ezt tartalmazó törzset (a használati számlálók és az eredmények továbbra is rögzítésre kerülnek).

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

### Megszakadt stream folytatása (opt-in)

A fenti visszatartás a gondolkodás közben bekövetkező megszakítást kezeli. Más eset, amikor a válasz egy része már eljutott az
ügyfélhez: a combo ezt a következő célpontnál folytathatja.

- Ehhez szükséges a `COMBO_STREAM_CHECKPOINT_ENABLED` funkciójelző (alapértelmezés szerint **kikapcsolva**),
  a combo **saját** konfigurációjában a `resumeStreamFromCheckpoint: true`, valamint egy nem üres
  `reasoningCheckpointProviders`; csak egy felsorolt szolgáltató későbbi célpontja veheti át. Ehhez nincs szükség a
  `retainReasoningBeforeAnswer` beállításra.
- A hatókör megegyezik a visszatartáséval (streaming, egyetlen választású Chat Completions, egyszerű szöveges
  előzmények, nincs hozzárendelt munkamenet vagy rögzített modell, szekvenciális küldés).
- Vágásonként egy csere engedélyezett, a szokásos kapuk alapján, a `maxGlobalAttempts` egy helyét felhasználva. Pontosan egy, a kézbesített szövegből származó horgonyt kell visszaküldenie; az ügyfél ezután csak a horgonyt követő részt kapja meg. Egyező horgony hiányában vagy bármilyen hiba esetén az ügyfél megtartja az előtagját, és az eredeti hibát kapja.

Részletek, korlátozások és az azonos célpontú folytatással szembeni elsőbbség:
[`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

## Fúziós stratégia

A `fusion` az egyetlen olyan stratégia, amely **nem** választ ki egyetlen célmodellt. A promptot
**párhuzamosan elküldi a panel összes modelljének**, majd egy konfigurálható **bíráló modell**
egyetlen végleges választ szintetizál a panel összes válaszából. Az upstream `decolua/9router`
projektből átvéve (az OpenRouter Fusion kialakítása); implementáció: `open-sse/services/fusion.ts`.

Működése:

0. **Eszközöket tartalmazó kérések megkerülő útvonala** — ha egy kérés nem üres `tools` tömböt tartalmaz,
   és a `tool_choice` nincs explicit módon `"none"` értékre állítva, akkor teljesen kihagyja a panelt:
   közvetlenül egyetlen modellhez (a konfigurált bírálóhoz vagy a `panel[0]` modellhez) irányítja,
   miközben a `tools`/`tool_choice` változatlanul továbbításra kerül. A panel tagjai nem férnek hozzá
   eszközökhöz, a bíráló szintézisutasítása pedig ellenzi az eszközhívások kibocsátását, így az
   ügynökalapú/eszközhívást használó kliensek szintetizált próza helyett valódi döntést kapnak
   az eszközhívásról (#6771).
1. **Párhuzamos szétküldés** (csak eszközöket nem tartalmazó kérések esetén) — a prompt egyszerre kerül
   elküldésre a panel összes modelljének, kikényszerített nem streamelő módban, eltávolított
   eszközökkel (a bírálónak teljes szöveges válaszokra van szüksége a szintézishez).
2. **Kvórum utáni türelmi idővel történő gyűjtés** — amint beérkezik `minPanel` válasz, elindul egy rövid
   türelmi időzítő a lemaradó modellek számára, majd a fúzió az addig összegyűjtött válaszokkal
   folytatódik. Ez korlátozza a leglassabb modell által okozott késleltetést, egy szigorú
   időkorláton belül.
3. **Bírálói szintézis** — a panel válaszai anonimizálva lesznek (`Source 1`, `Source 2`, … — így
   a bíráló a tartalmat mérlegeli, nem a modell márkáját), majd átadásra kerülnek a bírálónak,
   amely elemzi a konszenzust / ellentmondásokat / részleges lefedettséget / egyedi felismeréseket /
   vakfoltokat, ezután pedig **egyetlen** mérvadó választ ír. A bíráló hívása megtartja a kliens
   eredeti `stream` jelzőjét és eszközeit, így a streamelés és a későbbi eszközhasználat továbbra
   is működik.
4. **Fokozatos visszaesés** — 0 panelválasz → `503`; pontosan 1 megmaradt válasz → közvetlenül az
   a válasz kerül visszaadásra (nincs mit egyesíteni); az egyetlen modellből álló panel
   közvetlenül válaszol.

A panel egy tagja lehet egy másik kombinációra hivatkozó `combo-ref` lépés
(`{kind: "combo-ref", comboName: "..."}`) is — ez **egyetlen feketedobozként kezelt panelhangként**
oldódik fel (teljes rekurzív továbbítással a hivatkozott kombinációba, nem pedig az adott kombináció
saját céljaira történő párhuzamos szétküldéssel), ugyanazzal a mélység- és ciklusvédelemmel, amelyet
minden más, combo-ref hivatkozást használó stratégia is alkalmaz (#6764).

### Konfiguráció

A kombináció `config` objektumában konfigurálható (nincs szükség sémamigrációra — a meglévő
`combos` táblát használja):

| Mező                                     | Típus    | Alapértelmezés   | Rendeltetés                                                                                                |
| :--------------------------------------- | :------- | :--------------- | :--------------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | első panelmodell | A végleges választ szintetizáló modell                                                                     |
| `config.fusionTuning.minPanel`           | `number` | `2`              | A türelmi időzítő elindításához szükséges sikeres válaszok száma (`[2, panelSize]` tartományra korlátozva) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`           | Mennyi ideig várjon a lemaradókra a kvórum elérése után                                                    |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`          | Abszolút korlát, hogy egy beragadt modell ne tudja megakasztani a kérést                                   |

Az alapértelmezések a `FUSION_DEFAULTS` konstansban találhatók (`open-sse/services/fusion.ts`).

### Példa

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

Ezután ugyanúgy hívható, mint bármely más kombináció: `{"model":"fusion-panel","messages":[...]}`.

## Virtuális Auto-Combo-gyár

Az Auto Combo-motor nem igényel előre definiált kombókat. Ehelyett az `open-sse/services/autoCombo/virtualFactory.ts` menet közben állítja elő a jelölteket:

1. Lekéri a `getProviderConnections({ isActive: true })` eredményét (az összes engedélyezett kapcsolatot)
2. Kiszűri az érvényes hitelesítő adatokkal rendelkezőket (API-kulcs vagy le nem járt OAuth-token a `hasUsableOAuthToken()` segítségével)
3. Összeveti őket a `getProviderRegistry()` adataival a modellek elérhetősége és árazása érdekében
4. Minden `(provider, model, connection)` rendezett hármashoz létrehoz egy `VirtualAutoComboCandidate` példányt
5. A `connection.defaultModel` értékét (vagy a nyilvántartás első modelljét) választja ki továbbítási célként
6. Minden jelöltet a 16 tényezős `scorePool()` és a változat súlycsomagja alapján pontoz
7. Visszaadja az így létrejött, memóriában tárolt `AutoComboConfig` értéket a `handleComboChat()` számára — az soha nem kerül perzisztálásra az adatbázisban

Ez azt jelenti, hogy **egy új, engedélyezett `auto/*` beállítással rendelkező szolgáltató hozzáadása automatikusan kibővíti a jelöltek körét** — nincs szükség a kombó kézi szerkesztésére. A virtuális kombó minden kérésnél újjáépül, így az újonnan hozzáadott vagy újra megfelelően működő kapcsolatok azonnal bekerülnek.

## Öngyógyítás

- **Ideiglenes kizárás**: Pontszám < 0,2 → kizárás 5 percre (fokozatos várakozási idő, legfeljebb 30 perc)
- **Áramkör-megszakító figyelembevétele**: OPEN → automatikusan kizárva; HALF_OPEN → próbakérések
- **Incidensmód**: >50% OPEN → a feltérképezés letiltása, a stabilitás maximalizálása
- **Helyreállítás a várakozási idő után**: A kizárást követő első kérés egy csökkentett időtúllépésű „próba”

## Bandit-feltérképezés

A kérések 5%-a (konfigurálható) véletlenszerű szolgáltatókhoz kerül feltérképezési céllal. Incidensmódban le van tiltva.

## API

**Nincs dedikált `POST /api/combos/auto` végpont** — az Auto-Combo kétféleképpen használható:

1. **Nulla konfiguráció (ajánlott):** Küldj bármilyen chat completion kérést `model: "auto"` vagy `model: "auto/<variant>"` értékkel. A virtuális factory kérésenként létrehozza a kombinációt — nincs szükség perzisztenciára vagy API-hívásokra.

2. **Perzisztens kombináció `strategy: "auto"` beállítással:** Hozz létre egy hagyományos kombinációt a `POST /api/combos` végponton, és állítsd be a `strategy: "auto"` értéket, valamint a `config.auto.weights` / `config.auto.candidatePool` beállításokat. Ugyanazt a pontozómotort használja; a kombináció a `combos` táblában kerül tárolásra, és azonosító alapján újra felhasználható.

Felderítéshez a `GET /api/combos/auto` minden variánst felsorol a feloldott jelöltkészletével, valamint a `context_length` / `max_output_tokens` értékekkel — ezek a jelöltkészlet ablakainak MAX értékei. Az ügyfeleknek (például az opencode pluginnek) ezeket az értékeket kell hirdetniük `0` helyett: a nulla kontextus teljesen letiltja az opencode automatikus tömörítését, így a munkamenetek addig növekednek, amíg az átjáró előzményürítése meg nem semmisíti a kontextust. A MAX érték biztonságosan hirdethető, mert az auto-combo kontextus-előszűrője a túlméretezett kéréseket nagy ablakú jelöltekhez irányítja.

```bash
# Nulla konfigurációs használat (kombináció létrehozása nélkül)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Perzisztens automatikus kombináció a hagyományos combos végponton keresztül
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

### Automatikus routerstratégiák

A perzisztens `strategy: "auto"` kombinációk a `config.routerStrategy` (vagy a korábbi
`config.auto.routerStrategy`) beállítással az alábbiak egyikét adhatják meg:

- `rules` — alapértelmezett súlyozott pontozás
- `score` — a legmagasabb konfigurált súlyozott pontszámot választja. A pontos egyezések megőrzik a konfigurált
  jelöltsorrendet; a meglévő `explorationRate` a teljes rangsorolt készletből mintavételez.
- `cost` / `eco` — legolcsóbb egészséges szolgáltató
- `latency` / `fast` — legalacsonyabb p95 késleltetés megbízhatósági büntetéssel
- `sla-aware` / `sla` — előnyben részesíti azokat a jelölteket, amelyek megfelelnek a p95 késleltetési, hibaarány- és opcionális
  költség-SLO-knak
- `lkgp` — először a legutóbb ismert, jól működő szolgáltató
- `nadir` — megkérdezi a [Nadir](https://getnadir.com) döntési API-ját, hogy a készlet melyik modelljére van szüksége a
  promptnak; engedélyezéshez kötött, hiba esetén a `rules` stratégiára esik vissza
- `decision` — megkérdez egy konfigurált döntéshozót (TypeSafe System One, saját döntési URL vagy a kombináció egyik saját
  modellje), hogy a készlet melyik modellje illik a kéréshez; az alapértelmezés szerint kikapcsolt
  `COMBO_DECISION_ROUTER_ENABLED` kapcsoló mögött működik, hiba esetén a `rules` stratégiára esik vissza

### A routerstratégiák részletesen

Az auto-combo motor 7 cserélhető **RouterStrategy**-implementációt tesz elérhetővé, amelyeket a
`config.routerStrategy` (vagy a korábbi `config.auto.routerStrategy`) beállítással válthatsz.
Mindegyik stratégia egy szolgáltatót választ ki a jelöltkészletből egy `RoutingContext`
alapján (feladattípus, eszköz-/vízióhintek, becsült tokenmennyiség, opcionális SLA-szabályzat, opcionális
legutóbb ismert, jól működő szolgáltató).

#### 1. `rules` (alapértelmezett) — 16 tényezős súlyozott pontozás

A meglévő pontozómotort burkolja. Kiszűri az `OPEN` áramkörmegszakító-állapotú
jelölteket, majd a `scorePool()` függvényt futtatja az aktuális feladattípussal és a `getTaskFitness()` függvénnyel,
és a legmagasabb pontszámú szolgáltatót választja.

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

**Mikor használd**: Alapértelmezettként. Akkor használd, ha kiegyensúlyozott kompromisszumot szeretnél az összes jelzés között.

**Alias**: `rules` (nincs alias)

---

#### 2. `cost` / `eco` — legolcsóbb egészséges szolgáltató

A jelöltkészletet `costPer1MTokens` szerint növekvő sorrendbe rendezi, és a legolcsóbbat választja.
Először kiszűri az `OPEN` állapotú jelölteket.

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

**Mikor használd**: Költségérzékeny terhelésekhez, kötegelt feldolgozáshoz vagy háttérfeladatokhoz.

**Aliasok**: `cost`, `eco`

---

#### 3. `latency` / `fast` — legalacsonyabb p95 késleltetés megbízhatósági büntetéssel

A rendezést a `p95LatencyMs + (errorRate * 1000)` érték alapján végzi. A hibaarányhoz tartozó büntetés
biztosítja, hogy a megbízhatatlan szolgáltatók hátrébb kerüljenek, még akkor is, ha a névleges késleltetésük alacsony.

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

**Mikor használd**: Késleltetésérzékeny terhelésekhez, például valós idejű csevegéshez, automatikus kiegészítéshez vagy
interaktív kódolási asszisztensekhez.

**Aliasok**: `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — késleltetési/hiba-/költség-SLO-megfelelés

Minden jelöltet az alapján pontoz, hogy mennyire jól felel meg a konfigurált SLO-szabályzatnak:

| Tényező               | Súly | Képlet                                                 |
| --------------------- | ---- | ------------------------------------------------------ |
| Késleltetési pontszám | 35%  | `threshold / max(value, ε)`                            |
| Hibapontszám          | 35%  | `threshold / max(value, ε)`                            |
| Állapotpontszám       | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)      |
| Költségpontszám       | 10%  | `threshold / max(value, ε)` vagy inverzen normalizálva |
| Stabilitási pontszám  | 5%   | a késleltetés szórásának inverzen normalizált értéke   |

Ha a `hardConstraints: true`, a jelöltek elsődlegesen **sértési pontszám**
szerint vannak rendezve (az alapján, hogy mennyivel lépik túl valamelyik SLO-t),
majd az összetett pontszám szerint. Egyébként csak az összetett pontszám számít.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... minden jelöltet kiértékel a következő házirend alapján: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA-mezők** (a combo konfigurációján beállítva):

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

**Mikor használd**: szigorú késleltetési, hibaarány- vagy költségkeretekkel rendelkező éles munkaterhelésekhez.

**Aliasok**: `sla-aware`, `sla`

---

#### 5. `lkgp` — az utolsó ismert jó szolgáltató előnyben részesítése

Először az **utolsó ismert jó szolgáltatót** próbálja ki (ha be van állítva), majd
visszaesik a `rules` stratégiára. Hasznos a munkamenet-ragaszkodás esetén — ugyanaz
a szolgáltató kezeli a beszélgetés további kéréseit.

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
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Visszaesés a rules stratégiára
    return getStrategy("rules").select(pool, context);
  }
}
```

**Mikor használd**: többlépéses beszélgetésekben, amikor azt szeretnéd, hogy ugyanaz
a szolgáltató kezelje a további kéréseket (például gyorsítótárazás, kontextusfolytonosság
vagy egységes árazás miatt).

**Alias**: `lkgp` (nincs alias)

---

#### 6. `nadir` — prompttudatos modellválasztás a Nadir segítségével

A fenti stratégiák mindegyike a saját telemetriája alapján rangsorolja a jelölteket; egyikük sem olvassa
a kérést. A `nadir` elküldi az utolsó felhasználói üzenetet és a készlet modellazonosítóit
a [Nadir](https://getnadir.com) döntési API-jának (`POST /v1/bucket`), majd arra a modellre
irányítja a kérést, amelyet a Nadir kiválaszt a listából (`simple` → a legolcsóbb megfelelő modell,
`complex` → a legkorszerűbb modell). Az adott modellt kiszolgáló kapcsolatot továbbra is a `rules`
választja ki, így továbbra is a kvóta, az állapot és a költség dönti el, melyik fiókot használja.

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

Az `OMNIROUTE_NADIR_API_KEY` és az `OMNIROUTE_NADIR_BASE_URL` környezeti változóként szolgál
a két karakterlánc tartalékértékeként. A `baseUrl` csak saját üzemeltetésű Nadir esetén szükséges
(a záró `/v1` elfogadott). A kulcs nélküli hívások a Nadir névtelen, IP-címenként korlátozott
sebességű rétegére kerülnek. Kulccsal ([itt hozhatsz létre egyet](https://app.getnadir.com/dashboard/api-keys))
minden döntés naplózódik a Nadir-irányítópultodon. A teljes beállítás és ellenőrzés:
[getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Mi hagyja el a rendszert: az utolsó felhasználói üzenet szövege (az első 16 ezer karakter),
a jelölt modellek azonosítói és egy `source: "omniroute"` csatorna-címke. Sem rendszerüzenet,
sem előzmények, sem eszközök, sem fejlécek.

A hibakezelés fail-open: időtúllépés (alapértelmezés szerint 2000 ms), nem 2xx-es válasz, elérhetetlen
állomás, hibás formátumú válasz vagy a készleten kívüli kiválasztás esetén a `rules` döntése érvényesül,
az ok pedig a `NadirStrategy: fallback (…)` előtagot kapja. Sikertelen hívás után a stratégia 30
másodpercig kihagyja a hálózati kérést, így egy kiesés 30 másodpercenként egy időtúllépésbe kerül,
nem pedig minden kérésnél egybe. A routingesemények csak akkor jelentenek `strategy: "nadir"` értéket,
ha ténylegesen a Nadir hozta meg a döntést.

**Mikor használd**: vegyes nehézségű forgalomhoz olyan készleten, amely több modellréteget fog át
(egy kicsi, egy középkategóriás és egy csúcskategóriás modell), amikor az a cél, hogy csökkentsd
a mindig csúcskategóriás modell használatának költségét.

**Alias**: `nadir` (nincs alias)

---

#### 7. `decision` — a csatlakoztatható döntéshozó választja ki a modellt

A `decision` megkérdez egy **döntéshozót**, hogy a készlet melyik modellje illik a kéréshez, majd
a készletet erre a modellre szűkíti, és a `rules` segítségével választja ki a kapcsolatot (így továbbra is
a kvóta, az állapot és a költség választja ki a fiókot). A döntéshozó a combo döntési blokkjában van
beállítva — `config.decision` esetén, amikor a routerbeállítások a `config` legfelső szintjén vannak
(így írja a dashboard), vagy `config.auto.decision` esetén, a `config.auto.routerStrategy` mellett:

| `decider`     | Ki válaszol                                                                                                                | Szükséges                                            |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), alapértelmezett modell: `jev-latest`                    | egy `typesafe` kapcsolat vagy a környezeti kulcs     |
| `http`        | saját döntéshozó a `baseUrl` címen: `wire: "systemone"` (`{baseUrl}/v1/systemone`) vagy `"openai-chat"` (chat completions) | `baseUrl` + `model`; a kulcs opcionális              |
| `combo-model` | a szolgáltatók egyik modellje, folyamaton belül meghívva, mint a fúziós bíró                                               | `model`, `provider/model` formátumban (combo nélkül) |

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
      "descriptions": { "gpt-4o-mini": "Gyors piszkozatok és rövid válaszok" }
    }
  }
}
```

Mezők (mentéskor, majd kéréskor ismét szigorú séma ellenőrzi őket):

- `decider` — `systemone`, `http` vagy `combo-model`.
- `model` — TypeSafe-modell, az URL-en elérhető döntési modell vagy egy
  combo-model-hívás `provider/model` értéke (legfeljebb 200 karakter).
- `baseUrl` — csak `http`: legfeljebb 500 karakteres `http(s)` URL, hitelesítő adatok,
  lekérdezés vagy töredék nélkül. Az erre az OmniRoute-ra mutató URL-t
  (loopback + `PORT`) a rendszer elutasítja.
- `wire` — csak `http`: `systemone` (alapértelmezett) vagy `openai-chat`.
- `connectionId` — a tárolt kapcsolat, amelynek kulcsát a rendszer használja (csak a hívó API
  kulcsához engedélyezett kapcsolatokon belül). Enélkül a `systemone` egy `typesafe` kapcsolatot
  olvas be, és minden hálózati döntéshozó az `OMNIROUTE_DECISION_API_KEY` értékére vált át. Nincs
  `apiKey` mező: kulcsot a rendszer soha nem tárol combo-ban.
- `timeoutMs` — egész szám, 100–5000, alapértelmezés szerint 2000.
- `minConfidence` — 0–1; az ennél alacsonyabb megbízhatóságú válasz visszavált a `rules` értékre
  (az a döntéshozó, amely nem ad meg megbízhatóságot, 0 értékűnek számít).
- `descriptions` — legfeljebb 50 bejegyzés (a kulcs legfeljebb 300, a szöveg legfeljebb 1000 karakteres),
  modellazonosító vagy `provider/model` szerint indexelve; a meg nem adott bejegyzések költségsorrend
  alapján generált leírást kapnak.

**Jelző.** A `COMBO_DECISION_ROUTER_ENABLED` (alapértelmezés szerint `false`) minden döntéshozót
engedélyez vagy tilt le. Amíg ki van kapcsolva, egy `decision` combo nem olvas be hitelesítő adatot,
nem indít hívást, és `rules` használatával irányít; a naplóban ez jelenik meg: `fallback (disabled)`.
Egy tárolt kulcs önmagában soha nem kapcsolja be. A döntési blokk nélküli combo-kat ez egyáltalán
nem érinti.

**Mi hagyja el a rendszert?** Csak a legutóbbi felhasználói üzenet szövege (legfeljebb 8000 karakter;
chat/Claude esetén `messages`, illetve Responses esetén `input`) és a modellazonosítók menüje a
leírásaikkal együtt. Soha nem kerül ki a rendszerprompt, a Responses `instructions` értéke, az
eszközök, az előzmények, a fejlécek vagy a fiókadatok. A hálózati hívások a szolgáltatói kimenő
forgalomvédelmen keresztül mennek, újrapróbálkozás és átirányítás nélkül, 64 KB-os válaszlimittel.
A `combo-model` hívás nem streamelt, eszközök nélküli, `temperature: 0` értékű, 256 tokenes
kerettel történik; a döntési híváson belül indított döntést a rendszer elutasítja.

**Hibakezelés**: a rendszer engedékenyen nyitott (_fail-open_) módon működik: minden hiba a
`rules` döntésre oldódik fel, az indok pedig `decision(<decider>): fallback (<reason>)` formátumú,
ahol a `<reason>` értéke a következők egyike:
`disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`,
`invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`,
`low_confidence`, `single_option` vagy `no_user_text`. Időtúllépés, HTTP-hiba vagy hálózati hiba
után a rendszer 30 másodpercre kihagyja a végpontot. Sikeres kiválasztás esetén ez jelenik meg:
`decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. URL, kulcs,
prompt vagy upstream-törzs nem kerül a naplóba.

A combo-készítő ezeket a mezőket akkor jeleníti meg, ha az útválasztó stratégiája `decision`, a
generált leírásokat helyőrzőként használja, és egy **Döntés tesztelése** gombot biztosít, amely
egyszer meghívja a `POST /api/combos/decision-preview` végpontot a nem mentett beállításokkal
(ugyanazt a jelzőt használva).

**Mikor érdemes használni**: vegyes nehézségű forgalom esetén, amikor azt szeretnéd, hogy a
szintet kérésenként az általad választott osztályozó határozza meg, ne kifejezetten a Nadir.

**Alias**: `decision` (nincs alias)

---

### Egyéni útválasztó-stratégiák

Saját `RouterStrategy`-implementációdat a nyilvános API-n keresztül regisztrálhatod:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "Saját egyéni útválasztási stratégia";

  select(pool, context) {
    // A saját útválasztási logikád itt található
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

Ezután használd:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Útmutató az útválasztó-stratégia kiválasztásához

| Használati eset                | Stratégia   | Indok                                             |
| ------------------------------ | ----------- | ------------------------------------------------- |
| Kiegyensúlyozott munkaterhelés | `rules`     | Alapértelmezett — minden tényezőt figyelembe vesz |
| Költség minimalizálása         | `cost`      | Mindig a legolcsóbbat választja                   |
| Késleltetés minimalizálása     | `latency`   | A leggyorsabb megbízható szolgáltatót választja   |
| Szigorú SLO-k                  | `sla-aware` | p95-/hibaarány-/költségküszöbök alapján szűr      |
| Többfordulós csevegés          | `lkgp`      | Munkamenet-ragaszkodás                            |
| Vegyes nehézség                | `nadir`     | Kérésenként kiválasztja a modell szintjét         |
| Saját osztályozó               | `decision`  | A saját döntéshozód választja ki a modellt        |

SLA-aware mezők:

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

## Feladatalkalmasság

Több mint 30 modell pontozása 6 feladattípusban (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Támogatja a helyettesítő karakteres mintákat (pl. `*-coder` → magas kódolási pontszám).

## Az Auto variánsainak összefoglalása

Az `AutoVariant` az `autoPrefix.ts` fájlban **7 értéket** deklarál (`coding`, `fast`, `cheap`, `offline`,
`smart`, `lkgp`, `chaos`). A csupasz `auto` értékkel együtt (amelyet a `parseAutoPrefix()` kezel
`variant: undefined` értékkel), valamint a két lapos szintű átfedéssel: `auto/subscription` és `auto/thrifty`
(a `builtinCatalog.ts` fájlban található `FLAT_TIER_OVERLAY_IDS`), összesen **10 lapos modellazonosító** van:

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`,
`auto/chaos`, `auto/subscription`, `auto/thrifty`

Ezeken túl az `auto/<category>[:<tier>]` kompozíciók, a modellcsalád-azonosítók (például
`auto/claude-opus`), valamint a `builtinCatalog.ts` fájlban található `auto/best-*` / `auto/pro-*` aliasok is
feloldódnak.

## Hogyan illeszkednek a szintek az Auto-Combo működésébe

A 16 tényezős pontozási függvény (`open-sse/services/autoCombo/scoring.ts`) a szinthez
tartozást két jelként kezeli: `tierPriority` (0.0476) és `tierAffinity` (0.0476). A teljes
`DEFAULT_WEIGHTS` készletet lásd fent, a kanonikus [pontozási tényezők táblázatában](#how-it-works-persisted-auto-combos) — a csomagonkénti felülbírálások (ship-fast/cost-saver/quality-first/
offline-friendly) a „Súlyprofilok csomagonként” táblázatban találhatók.

Önmagában a szint **nem** kényszeríti ki, hogy az 1. szint legyen az első — ha az 1. szint késleltetése kedvezőtlen, vagy
a költség és minőség aránya nem optimális, a 2. szint nyer. A szintek szerinti sorrend kikényszerítéséhez használja a
`priority` kombinációs stratégiát, és rendezze a szolgáltatókat szint szerint.

Az 1. szint (előfizetés) erőteljes előnyben részesítéséhez növelje a `tierPriority` súlyát:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

A szintek definícióit és a szolgáltatók besorolását lásd a [`docs/guides/TIERS.md`](../guides/TIERS.md) dokumentumban.

## Tesztelés és lefedettség

### Determinisztikus útválasztási döntési mátrix (`npm run test:combo:matrix`)

A `tests/integration/combo-matrix/*.test.ts` végponttól végpontig, a valódi combo-folyamaton,
mockolt upstream használatával bizonyítja az általa lefedett nyilvános stratégiák útválasztási
**döntését**.

A lefedettség a következőket tartalmazza:

- A 22 nyilvános `ROUTING_STRATEGY_VALUES` stratégia közül 18 (rendezett, súlyozott, költség-, kontextus-,
  fúziós és egyéb stratégiák); a `quota-weighted`, `cache-optimized`, `pipeline` és `jev` stratégiákat a
  mátrix nem futtatja, ezek saját egységtesztjeikre támaszkodnak.
- A `quota-share` (belső) végponttól végpontig: DRR-méltányosság + telítődés miatti hátrasorolás a
  valódi `selectQuotaShareTarget` illesztési ponton keresztül (`registerQuotaFetcher` / `setLKGP` /
  `__setHeadroomSaturationFetcherForTests`).
- A `context-relay` univerzális átadásának lefedettsége minden célpontszám esetén.

Ez a csomag a CI-ben (`test:integration` job) fut `--test-concurrency=1` és
`--test-force-exit` beállításokkal, ezért determinisztikus, és nem igényel élő hitelesítő adatokat.

### Vezérelt élő smoke-teszt (NEM fut a CI-ben — valódi szolgáltatók)

| Parancs                                | Mit végez                                                                                                                  |
| :------------------------------------- | :------------------------------------------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Folyamaton belüli valódi útválasztás `RUN_COMBO_LIVE=1` használatával; pillanatképet készít egy élő OmniRoute-adatbázisról |
| `npm run test:combo:live:vps`          | HTTP-hívások egy élő OmniRoute-kiszolgáló ellen (állítsd be a `COMBO_LIVE_BASE_URL` értékét)                               |
| `npm run test:combo:live:vps:failover` | Ugyanez, szándékosan előidézett átadási helyzetekkel                                                                       |

Ezek a smoke-tesztek a valódi hálózati útvonalat tesztelik (combo → szolgáltató → befejezés). Szándékosan
ki vannak zárva a CI-ből, mert élő hitelesítő adatokat és VPS-hozzáférést igényelnek.

---

## Fájlok

| Fájl                                                      | Cél                                                                                                   |
| :-------------------------------------------------------- | :---------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16 faktoros pontozási funkció, `DEFAULT_WEIGHTS`, medence norma                                       |
| `open-sse/services/autoCombo/taskFitness.ts`              | Modell × feladat fitnesz keresés                                                                      |
| `open-sse/services/autoCombo/engine.ts`                   | Kiválasztási logika, bandita, költségvetési sapka                                                     |
| `open-sse/services/autoCombo/selfHealing.ts`              | Kizárás, szondák, incidens mód                                                                        |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 súlyprofil (hajógyors, költségkímélő, minőség-első, offline-barát, első a megbízhatóság, káosz mód) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` előtag értelmező + 6 változat                                                                 |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Memórián belüli `AutoComboConfig` épít az élő kapcsolatokból                                          |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Tesztkampó a szolgáltatói nyilvántartás gúnyolásához                                                  |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 stratégia)                                                              |
| `src/sse/handlers/chat.ts`                                | Integráció: automatikus előtag rövidzárlat                                                            |

# OmniRoute Auto-Combo Engine (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Felhasználóknak**: Gyors kezdést keres? Egyszerű magyarázatokért és példákért tekintse meg az [Auto-Combo felhasználói útmutatót](../getting-started/AUTO-COMBO-GUIDE.md).

> Önkezelő modell-láncok adaptív pontozással és konfigurációmentes automatikus útválasztással

## Zero-Config automatikus útválasztás (`auto/` előtag)

Nincs szükség kombináció létrehozására. Használja `auto` vagy egy `auto/` változatot közvetlenül az ügyfélben.

### Gyors példák

| ID modell           | Viselkedés                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Jogosult szolgáltatói modellek, LKGP stratégia és kiegyensúlyozott súlyok                                                                                                       |
| `auto/coding`       | Minőség-első súlyok kódolási feladatokhoz                                                                                                                                       |
| `auto/fast`         | Előnyben részesíti az alacsonyabb késleltetést és az egészséges szolgáltatókat                                                                                                  |
| `auto/cheap`        | Költségtakarékossági súlyok: az alacsonyabb katalógusárakat részesíti előnyben; megtartja LKGP ragadósságát, nem szigorú a legolcsóbb-első fajta                                |
| `auto/subscription` | Csak a csomagban szereplő kvóta, élőben igazolva; egy üres medence HTTP 503-at ad vissza, soha nem számlázott tartalék                                                          |
| `auto/thrifty`      | előfizetés → kulcs nélküli → ingyenes → olcsó → prémium, egy-egy lépcsőfok; számlázhat                                                                                          |
| `auto/offline`      | Előnyben részesíti a kvóta elérhetőségét és a szolgáltató egészségét (`offline-friendly` csomag); nem offline következtetés — kérések továbbra is távoli szolgáltatókhoz mennek |
| `auto/smart`        | Minőség-első súlyok 10%-os feltárási aránnyal                                                                                                                                   |
| `auto/lkgp`         | Explicit LKGP, ugyanolyan súllyal, mint az alapértelmezett `auto`                                                                                                               |
| `auto/chaos`        | Párhuzamos panel szolgáltatónként egy modellel, alapértelmezés szerint legfeljebb öt, egy választ ad vissza                                                                     |

A súlyváltozatok megtartják LKGP tapadást, így `fast` és `cheap` inkább preferenciákat fejez ki, mintsem minden kérésnél garantálja a legalacsonyabb késleltetést vagy árat. `auto/chaos` több upstream hívást kezdeményez. `auto/thrifty` fizetett kapacitást használhat; A tervkvótához való visszatérés a megújított jogosultságtól és a kapcsolat leállásától függ, nem csak a visszaállítási időtől. Lásd [: Előfizetés az első útválasztás](./SUBSCRIPTION_LADDER.md).

### × kategória szint összetétele (`auto/<category>:<tier>`)

Az OpenRouter-stílusú utótagok elkülönülnek** milyen útvonalon** (kategória) tól** hogyan lehet optimalizálni** (tier), így szabadon összeállíthatja őket (#4235 B fázis, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategóriák** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` látásképes modellek megtartása; `reasoning` megtartja reasoning/thinking modelleket. `coding` és `chat` nem ad hozzá képességszűrőt. A nem csevegési kategóriák minden réteg felülbírálása előtt a minőséget választják.
- **Szintek** (válassza ki a pontozási súlyokat / medenceszűrő): `fast` (gyors hajó) · `cheap` (alias `floor`, költségtakarékos) · `reliable` (megszakító állapota + késleltetési stabilitás) · `free` / `pro` (a medence szűrése modellszint szerint `classifyTier` — prémium-tier segítségével). `subscription` és `thrifty` a kapcsolatalapú [előfizetési létrát](./SUBSCRIPTION_LADDER.md) alkalmazza.

| Példa                  | Megoldja                                                                 |
| ---------------------- | ------------------------------------------------------------------------ |
| `auto/coding:fast`     | jogosult pool, alacsony késleltetésű súlyok                              |
| `auto/coding:cheap`    | támogatható medence, költségtakarékos súlyok (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Csak reasoning/thinking modellek, prémium szint                          |
| `auto/vision`          | látást biztosító modellek minőség-első súlyokkal                         |
| `auto/multimodal:free` | multimodális képes modellek, csak ingyenes szint                         |

Bármely érvényes `auto/<category>[:<tier>]` igény szerint megoldódik; egy kurált részhalmazt hirdetnek `/v1/models` -ben és a műszerfalon (`AUTO_SUFFIX_VARIANTS` `open-sse/services/autoCombo/builtinCatalog.ts`-ben). Category/tier szűrés az** alapértelmezés szerint hibazárás** : ha egyetlen alkalmas modell sem egyezik, az útvonalat a rendszer [elutasítja HTTP 503-mal](#when-an-auto-route-is-refused-http-503). A szűrő `narrowPoolByCategoryTier` `open-sse/services/autoCombo/virtualFactory.ts` ban.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` visszaállítja az örökölt category/tier tartalékot a teljes készletre, ha a szűrő nem egyezik semmivel; ez elvetheti a kért szintet vagy képességkorlátot. A modellcsalád szűrői soha nem használják ezt a tartalékot, a csak előfizetéses útválasztás továbbra is igazolt, tervbe foglalt kapacitást igényel, és a kezelői beállítás vagy a API kulcs fiókkizárása által lezárt útvonal zárva marad.

> **Élő modell intelligencia:** auto-routing fitness tájékoztatja élőben** Aréna ELO** rangsor +** modellek.dev** rétegadatokat, ha a `ARENA_ELO_SYNC_ENABLED` jelző be van kapcsolva (egyébként visszaesik a statikus fitnesztérképre).

**Hogyan kell használni:**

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

**Mi történik:**

1. OmniRoute érzékeli `auto/` előtagot a `src/sse/handlers/chat.ts` ben
2. Mindent lekérdez** aktív szolgáltatói kapcsolatok** az adatbázisból
3. Hitelesítési adatok, modell láthatósági és alkalmassági szűrőket alkalmaz
4. Logikus provider/model jelölteket hoz létre a rendelkezésre álló modellekből, és a jogosult fiókok engedélyezési listáit tartja elküldésre
5. Épít a** virtuális kombó** a memóriában (nincs DB-ban tárolva)
6. Útvonalak a kiválasztott változat súlyprofilját használva + LKGP stratégiát

**Főbb tulajdonságok:**

- ✅** Mindig bekapcsolva:** Nincs kapcsoló, nincs kombináció létrehozása, nincs szükség konfigurációra
- ✅** Dinamikus:** Automatikusan tükrözi a jelenlegi csatlakoztatott szolgáltatókat
- ✅** A munkamenet ragadóssága:** LKGP biztosítja, hogy az utolsó sikeres szolgáltató kerüljön előnybe
- ✅** Több fiókkal rendelkező:** A logikai provider/model jelöltek megtartják a jogosult fiókok engedélyezési listáját
- ✅** Nincs szükség mentett kombinációra:** A virtuális konfiguráció a memóriában marad; a normál útválasztási metrikák és a futásidejű állapot továbbra is fennmaradhat

### Ha egy `auto` útvonalat elutasítanak (HTTP 503)

Néhány `auto` útvonal van** zárt** : amikor senki sem tudja kiszolgálni őket, OmniRoute HTTP 503-ra válaszol, ahelyett, hogy az aktív katalógus többi részéből kitöltené az útvonalat. A kérés egyetlen szolgáltatóhoz sem jut el, és a globális tartalék modell sem válaszol rá. Egy üres útvonal lezárásra kerül, ha:

- modellcsalád (`auto/glm`), képesség (`auto/vision`) vagy `free`/`pro` réteg (`auto/coding:free`) szerint szűr, vagy `auto/subscription`;
- az operátor beállítása dönti el, hogy ki szolgálhat ki: `freeAccessPolicy: "strict"` mindig, `hidePaidModels` pedig, a modell láthatósági listája és `excludeTosAvoid` megteszi, ha kihagyják egy csatlakoztatott fiók modelljét, még akkor is, ha szünetel, vagy amelyet `auto` kihagy;
- a API gomb kizár egy fiókot az adott csatornán (lásd a következő részt).

Minden más üres útvonal továbbra is az aktív kapcsolatokra bővül.

Ha csak egy hiányzó kvótaolvasás hagy üresen egy lezárt útvonalat, a kérelem először kéri a kvótát, és szükség esetén megújítja a fiók lejárt bejelentkezését. 2,5 másodpercig vár, majd újra ellenőrzi az útvonalat, mielőtt elutasítja.

A csak beállítással vagy kulccsal lezárt, saját szűrő nélkül lezárt útvonal szintén várja a zárolt modell visszatérését, alapértelmezés szerint legfeljebb 90 másodpercig, de csak azokra a zárakra, amelyekre a [kombináció vár](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). A OmniRoute -ban (például OpenAI vagy Mistral) modellenkénti korlátozás nélküli szolgáltatótól származó 429-es zárolás nem tartozik ezek közé. Egy ilyen zárolás és egy szüneteltetett fiók esetében az elutasítás azonnali, és a hátralévő időt magában foglalja.

Az üzenet a fiókok megnevezése nélkül közli az okot. Az ok csak a kulcs által használható fiókokra vonatkozik:

| Ok                                                                          | Mi segít                                                                                                                                            |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| A fennmaradó kvóta még nem ismert                                           | Próbálja újra rövidesen; ha tovább megy, jelentkezzen be újra a fiókba                                                                              |
| A megfelelő fiókok szünetelnek                                              | Próbálja újra, amikor a szünet véget ér                                                                                                             |
| Az egyező fiókoknak nincs kvóta                                             | Próbálja újra a visszaállítás után                                                                                                                  |
| A csatlakoztatott fiókok ToS "elkerülő" jelzésű szolgáltatókhoz tartoznak   | Kapcsolja be a „ ToS jelzésű szolgáltatók szerepeltetése: automatikus elkerülése” lehetőséget a kombinált oldalon, vagy kérje közvetlenül a modellt |
| Az aktuális útválasztási beállítások vagy a kulcs senkit nem hagy maga után | Módosítsa őket, vagy csatlakoztasson egy másik fiókot                                                                                               |
| Egyetlen csatlakoztatott szolgáltató sem egyezik                            | Csatlakoztasson egyet, vagy használjon másik útvonalat                                                                                              |

Ha ismert a várakozás, a válasz `Retry-After` hordoz. `x-should-retry: false` azt mondja az ügyfélnek, hogy ne ismételje meg a kérést, mert a várakozás ismeretlen vagy 60 másodpercnél hosszabb. Előfordulhat, hogy a várakozó adatfolyam-kérésnek már meg van nyitva a kapcsolata: ugyanazt az okot kapja, mint egy hibaeseményt, e fejlécek nélkül.

A `auto` útvonal modellálneve ugyanazt az elutasítást, ugyanazt a kvótára való várakozást és ugyanazokat a kizárt fiókokat kapja. Azonnal megtagadható, ha maga az útvonal várna egy lezárt modellre.

A tárolt kombó egy lépését nem utasítják el: ha az útvonala üres, a következő lépés válaszol, és ha egyetlen lépés sem tud, akkor a globális tartalék modell továbbra is megteheti. Egy sima `auto` lépés vár először a kvótára; egy `auto/…` lépés nem. A kulcs kizárt fiókjai nem kerülnek beolvasásra a tárolt kombináció lépései, `auto` értékre állított globális tartalék modell vagy az automatikus útválasztás kikapcsolt állapotában használt álnév esetén.

### Kulcsonkénti jelölt vezérlés (#7819, 1. szint + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = a `auto/` utáni utótag, vagy az alapcsatorna szó szerinti `auto` ) egy** csak olvasható** végpont, amely egy `auto/*` csatorna aktuális jelöltkészletét listázza élő elérhetőséggel díszítve, újrafelhasználva a meglévő rugalmassági olvasatokat (soha nem nyers megszakító `state`):

- szolgáltató megszakító — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- kapcsolat cooldown — `rateLimitedUntil` / `testStatus` a megoldott `provider_connections` sorban (a `unavailable` állapot körülbelül egy perccel tovább tarthat a szüneteltetésnél, míg az útvonalak már használják a fiókot)
- modellzárás — `isModelLocked(provider, connectionId, model)`

Minden jelölt magán viseli a API kulcs `excluded` jelzőjét is. A kizárásokat API-kulcsonként (`auto_candidate_overrides` tábla, migrációs `128`) tárolja a rendszer. — OmniRoute egybérlős, `users` tábla nélkül, így `apiKeyId` a legközelebbi valós hívónkénti identitás —, és a `open-sse/services/autoCombo/virtualFactory.ts` jelölt-készlet fojtópontján a tiszta, egységtesztelt `filterExcludedCandidates()` `open-sse/services/autoCombo/candidateOverrides.ts`-n keresztül érvényesül. A szűrő az** hibamentes** : a nem beállított apiKeyId/channel vagy a DB keresési hiba egyaránt szűretlenül hagyja a készletet, így a felülírások nélküli operátor a szolgáltatás előttivel azonos útválasztási bájtot lát. Ha egy kulcs kizár egy fiókot egy csatornán, az üres készlet üres marad: a kérést a [rendszer elutasítja](#when-an-auto-route-is-refused-http-503), ahelyett, hogy elérné a kizárt fiókot.

**Egy nyomon követési problémára halasztva:** jelöltenkénti súlyozások + explicit rendezés (a 3. szint — betáplál a meglévő weighted/priority stratégiai útvonalakba) és egy adott `combo.ts` stratégia rögzítése `auto/*` csatornánként (4. szint). Tekintse meg a #7819 tervet arra a nyitott kérdésre vonatkozóan, hogy a felülírásoknak API-kulcsonként kell-e maradniuk, vagy globálissá kell-e válniuk az egybérlős modellben.

**Színfalak mögött:**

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

**Megvalósítási fájlok:**

| Fájl                                                      | Cél                                                   |
| --------------------------------------------------------- | ----------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Előtag értelmező (`parseAutoPrefix`)                  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Virtuális `AutoComboConfig` objektumokat hoz létre    |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Teszt horog a szolgáltatói nyilvántartás gúnyolásához |
| `src/sse/handlers/chat.ts`                                | Integráció: automatikus előtag rövidzárlat            |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` rendszerbelépés               |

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

<a id="how-it-works-persisted-auto-combos"></a>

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

## Mód csomagok

6 előre meghatározott súlyprofil `open-sse/services/autoCombo/modePacks.ts` ban. Minden csomag lecseréli az alapértelmezett súlyokat, hogy egy cél felé torzítsa a kiválasztást. Minden csomag összege már `1.0` (`0.9999` négy tizedesjegyre nyomtatva), így `normalizeScoringWeights()` nincs értelmes javítanivalója, ha egy csomag aktív — az alábbi értékek kerekítéshez azok, amelyeket a pontozó alkalmaz.

| Tényező               | hajó-gyors | költségtakarékos | minőség-első | offline-barát | a megbízhatóság az első | káosz-mód  |
| :-------------------- | :--------- | :--------------- | :----------- | :------------ | :---------------------- | :--------- |
| `quota`               | 0.1133     | 0.1133           | 0.0752       | **0.3324**    | 0.1133                  | 0.0376     |
| `health`              | 0.2667     | 0.1810           | 0.1714       | 0.2667        | **0.3524**              | **0.4000** |
| `costInv`             | 0.0276     | **0.3324**       | 0.0276       | 0.0752        | 0.0181                  | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476           | 0.0476       | 0.0476        | 0.0476                  | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952           | **0.3524**   | 0.0000        | 0.0952                  | 0.1905     |
| `stability`           | 0.0000     | 0.0476           | 0.1429       | 0.0952        | 0.1905                  | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376           | 0.0276       | 0.0376        | 0.0276                  | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000           | 0.0000       | 0.0000        | 0.0000                  | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000           | 0.0000       | 0.0000        | 0.0000                  | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000           | 0.0000       | 0.0000        | 0.0000                  | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476           | 0.0476       | 0.0476        | 0.0476                  | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000           | 0.0000       | 0.0000        | 0.0000                  | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476           | 0.0476       | 0.0476        | 0.0476                  | 0.0476     |
| `quality`             | 0.02       | 0.02             | **0.03**     | 0.02          | 0.02                    | 0.02       |
| `reliability`         | 0.03       | 0.03             | 0.03         | 0.03          | **0.04**                | 0.03       |

Megjegyzések:

- **A csomagokban `quality` és `reliability` található** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`), és cserélje ki a súlytérkép nagykereskedelmét (`weights = pack`, nem összevonás). `DEFAULT_WEIGHTS` `quality 0.03 / reliability 0`-t hordoz; `balanced`/`default` kiválasztása megőrzi ezeket az alapértelmezett értékeket, a csomag kiválasztása a csomag fenti értékeit használja. Hideg medencén (még nincsenek megfigyelések, tehát `quality 0.5` és `reliability 1`) ez a két tényező hozzáadja `+0.04` egy általános csomag alatt (`0.03 + 0.01`), `+0.045` `quality-first` alatt és `+0.05` `reliability-first` alatt.
- `tierAffinity`, `specificityMatch` és `resetWindowAffinity` minden csomagban kifejezetten `0`.
- Az egyes csomagok hangsúlyai egy pillantással:
  - **hajó-gyors** → latencyInv 0,3048 + health 0,2667 (alacsony késleltetésű, egészséges kapcsolatok)
  - **költségtakarékos** → costInv 0,3324 (a legolcsóbb tokenek nyernek)
  - **minőség-első** → taskFit 0,3524 + stabilitás 0,1429 + minőség 0,03, a legmagasabb a csomagok közül (a legjobb modell a feladathoz, konzisztens)
  - **offline-barát** → kvóta 0,3324 + egészség 0,2667 (max. belmagasság speed/cost től függetlenül)
  - **a megbízhatóság az első** → egészség 0,3524 + stabilitás 0,1905 + megbízhatóság 0,04, minden csomag közül a legmagasabb (a legkevesebb meglepetés)
  - **káosz-mód** → health 0,4000 + taskFit 0,1905 (a `auto/chaos` súlycsomag hozzárendeli a panel tagjait; a párhuzamos ventilátor nem olvassa be ezeket a súlyokat, és ez nem egy hibabefecskendezési profil, lásd [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Kérésenkénti vezérlők (fejlécek) — #6023 / #6024 / #6025 / #3470

Egy `auto` kombót lehet kormányozni** kérés szerint** három fejlécen keresztül, a kombó tárolt konfigurációjának mutációja nélkül. Ezek csak a `auto` stratégiára vonatkoznak, és csak az őket hordozó kérésre; a kombináció mentett `modePack`/`budgetCap`/`budgetFallback` akkor használatos, ha a fejléc hiányzik.

| Fejléc                        | Elfogadja                                                                                                                                                                                         | Hatás                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | előre beállított álnév (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) vagy nyers csomagnév (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Felülbírálja a kérés pontozási súlyozását. `balanced`/`default` kényszeríti az alapértelmezett súlyokat (nincs csomag). Az ismeretlen értékeket figyelmen kívül hagyja (a konfiguráció megmarad).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `X-OmniRoute-Budget`          | pozitív szám (max USD kérésenként)                                                                                                                                                                | Kemény költségplafon: kiválasztás előtt kiszűrjük azokat a jelölteket, akiknek a becsült költsége meghaladja azt. Mi történik mikor** minden** jelölt meghaladja azt az alábbi `X-OmniRoute-Budget-Fallback` vezérli.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (alapértelmezett, álnevek: `cheapest-viable`, `soft`) vagy `strict` (álnevek: `block`, `hard`)                                                                                         | `cheapest`: visszaesik a globálisan legolcsóbb jelöltre, bár még mindig meghaladja a felső határt (örökölt viselkedés). `strict`: megtagadja — kiválasztását, a kérés gyorsan meghiúsul `HTTP 402` a csendes túlköltekezés helyett. Az ismeretlen értékek figyelmen kívül maradnak.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `X-OmniRoute-Effort`          | `auto` (egyéb értékek fenntartva)                                                                                                                                                                 | OpenAI Chat Completions céloknál az átjáró `auto` `low` re, `medium` vagy `high` oldja fel az utolsó felhasználói üzenettől, a kontextus hosszát és az eszköz eredményeit az aktuális kör előtt. Figyelmen kívül hagyja az utolsó felhasználói üzenet utáni eseményeket, hogy stabilan tartsa az erőfeszítést az eszközhurokban. Az explicit ügyfélvezérlők élveznek elsőbbséget. A csak logikai `exclude` tartalmazó `reasoning` objektum szabályozza a láthatóságot, így minden egyes kombinált célpont alkalmazhatja erőfeszítéseit. Az átjáró megőrzi `exclude`, és hozzáadja `reasoning.effort` azokhoz a célokhoz, amelyek elfogadják az objektumot. A fejlécnek nincs hatása Claude vagy Gemini célokra (lásd `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Például `reasoning: {"exclude": true}` esetén a `-medium` elsődleges és a `-xhigh` tartalék egyaránt rejtett érvelést kér, de eltérő erőfeszítési szinteket használ. `reasoning: {"exclude": true, "effort": "low"}` elküldése mindkét kísérletnél megtartja `low`. A láthatósági jelző önmagában soha nem választja ki a kérést adaptív erőfeszítéssé. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

A felbontás tiszta függvény (`open-sse/services/autoCombo/requestControls.ts`); a feloldott értékek a motor meglévő `config.modePack` / `config.budgetCap` / `config.budgetFallback` bemeneteit táplálják. A kombó tárolt `config.budgetFallback` ("szigorú" | "legolcsóbb") beállítja az állandó házirendet; a fejléc felülírja egyetlen kérésnél.

Lágy költségvetés esetén a rendszer ugyanazt a jogosult modellkészletet használja a kezdeti választáshoz és az újrapróbálkozáshoz, függetlenül az útválasztó stratégiájától. Ha legalább egy modell megfelel, a sikertelen kísérlet nem esik át azokra a modellekre, amelyek becsült költsége meghaladja a plafont. Ha a kezdeti jelöltek egyike sem felel meg, csak a legalacsonyabb becslésű modell(ek) marad(nak) a kezdeti újrapróbálkozási sorrendben. Az egyébként jogosult azonos családhoz tartozó helyreállítás továbbra is használhat olyan testvért, amely nem szerepel a kombinációban, de csak ismert becsléssel a plafonon belül (vagy a lágy tartalék alkalmazása esetén nem haladja meg a legalacsonyabb becslést). Szigorú költségvetés mellett a behajtásnak is ismert becsléssel kell rendelkeznie a plafonon belül.

## Minden útválasztási stratégia

OmniRoute kombinált motorja támogatja** 22 útválasztási stratégia** ( `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`-ben deklarálva). Maga az Auto Combo motor is a `auto` stratégia alatt látható; a többi elérhető tartós kombókhoz.

| Stratégia           | Leírás                                                                                                                                                                                                                                                                                                                                                                                                                           |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Első célként rendezett lista kifejezett prioritással                                                                                                                                                                                                                                                                                                                                                                             |
| `weighted`          | Arányos véletlenszerű sorsolás kérésenként célsúly szerint; a többi célpont tartalék lesz (lásd lent)                                                                                                                                                                                                                                                                                                                            |
| `round-robin`       | Sorrendben, ragadós kötegekben lépkedhet a célok között (alapértelmezés szerint célonként 3 siker; lásd alább)                                                                                                                                                                                                                                                                                                                   |
| `context-relay`     | Prioritási sorrend és egy átadás-összegzés, amikor a beszélgetés egy másik fiókba kerül                                                                                                                                                                                                                                                                                                                                          |
| `fill-first`        | Töltse ki az egyes célpontok kvótáját, mielőtt a következőre lépne                                                                                                                                                                                                                                                                                                                                                               |
| `p2c`               | Vegyünk mintát két célpontból, és válasszuk az egészségesebbet, gyorsabbat                                                                                                                                                                                                                                                                                                                                                       |
| `random`            | Friss Fisher-Yates shuffle kérés szerint; egymást követő kérések indulhatnak ugyanazon a célon                                                                                                                                                                                                                                                                                                                                   |
| `least-used`        | Válassza ki a legkevesebb rögzített kérést tartalmazó célpontot ebben a kombinációban ( + modellenként)                                                                                                                                                                                                                                                                                                                          |
| `cost-optimized`    | Először próbálja ki a legalacsonyabb katalógus input-token árat; az ismeretlen árak az utolsók (nem a végső kérés költsége)                                                                                                                                                                                                                                                                                                      |
| `reset-aware` ⭐    | A maradék munkamenet pontszáma és a heti kvóta, valamint a sürgősségi visszaállítás; közeli nyakkendők forognak                                                                                                                                                                                                                                                                                                                  |
| `reset-window`      | Olyan célokat részesítsen előnyben, amelyeknek a kvótaablak a leghamarabb visszaáll                                                                                                                                                                                                                                                                                                                                              |
| `expiry-first`      | Költse el azt a számlát, amelynek a kvótája egyébként lejárna, — a fel nem használt                                                                                                                                                                                                                                                                                                                                              |
| `headroom`          | Válassza ki azt a célpontot, amelynél a legtöbb fennmaradó kvóta mozgástér van                                                                                                                                                                                                                                                                                                                                                   |
| `quota-weighted`    | A kérések elosztása a kvóta rendelkezésre állása és a repülés közbeni terhelés szerint; munkamenet-affinitás megőrzése                                                                                                                                                                                                                                                                                                           |
| `strict-random`     | Kevert pakli kombónként: minden célpont egyszer használatos az újrakeverés előtt; az egyik ciklus utolsó része soha nem kezdi el a következőt                                                                                                                                                                                                                                                                                    |
| `auto`              | Használja az Auto Combo pontozást (16-faktoros) —** ajánlott**                                                                                                                                                                                                                                                                                                                                                                   |
| `lkgp`              | Utolsó ismert-jó útvonal (az utolsó sikeres szolgáltatóhoz rögzíti, majd visszatér a szabályokhoz)                                                                                                                                                                                                                                                                                                                               |
| `context-optimized` | Először próbálja ki a legnagyobb ismert környezeti ablakot (feloldott modellképességi korlátok)                                                                                                                                                                                                                                                                                                                                  |
| `cache-optimized`   | Előnyben részesítse azt a jogosult kapcsolatot, amely valószínűleg tartalmazza a gyorsítótárban a prompt előtagot (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                      |
| `fusion` 🧬         | Párhuzamosan pásztázzon a modellek paneljéhez, majd szintetizáljon egy választ a bírón keresztül (lásd lent)                                                                                                                                                                                                                                                                                                                     |
| `pipeline`          | Futtassa a célokat egymás után, minden lépés kimenetét a következő lépés bemenetébe fűzve; csak a végső válasz kerül visszaadásra (#6396)                                                                                                                                                                                                                                                                                        |
| `jev`               | Felhasználó által rangsorolt preferencialista; TypeSafe Jev elismeri, hogy mely bejegyzések futnak erre a kérésre. A győztes az első, a többi engedélyezett célpont megtartja a rendelést. Opt-in és fizetett: csak akkor hívható, ha `COMBO_JEV_STRATEGY_ENABLED` be van kapcsolva (alapértelmezett ki); minden hívás egy korlátozott kivonatot küld az api.typesafe.ai címre. Visszatér a rendelésre, ha nem elérhető (#15276) |

⭐ = Új a 3.8.0-ban · 🧬 = Új a 3.8.36-ban

A `jev` stratégia csak akkor kezdeményez fizetett TypeSafe hívásokat, ha `COMBO_JEV_STRATEGY_ENABLED` engedélyezve van. A tárolt TypeSafe kulcs önmagában nem teszi lehetővé. Kikapcsolt zászló mellett a kombó megtartja a kezelő parancsát anélkül, hogy ezt a hívást kezdeményezné (`open-sse/services/combo/jevAsk.ts`). Ha OmniRoute nem talál elküldhető felhasználói szöveget, a kombó ezt a sorrendet is megtartja hívás nélkül. Csak `messages`, `input` és `prompt` olvassa, tehát ez magában foglalja a keresést, az oldallekérést, az újrarangsorolást, a beágyazási kérelmet, amelynek `input` egy lista, és egy szöveg nélküli beszélgetésben lévő képet.

### Elsőbbségi sorrend és kéréskompatibilitás

`priority` a kombóban elmentett sorrenddel kezdődik. Ez az alapállapot, nem pedig annak ígérete, hogy minden kérésnél megkísérlik az első konfigurált célt.

Például egy rövid kérés megtarthatja a mentett rendelést, míg egy hosszú kérés először egy alacsonyabb rangú modellt próbálhat ki. Ha a kérés a becslések szerint meghaladja a cél ismert kontextuskorlátját, és több jelölt marad, a kompatibilitási szűrő elősegítheti a megfelelőnek tűnő célokat. A becslés tartalmazhatja a bemeneti és a kért kimeneti költségvetést is. A kiemelt célok megtartják elmentett sorrendjüket, az alulméretezett vagy ismeretlen kontextusablakkal rendelkező célok pedig szintén mentett sorrendben követik őket. Az alulméretezett vagy ismeretlen kontextusablak önmagában nem jelent kemény kizárást. Egy esetben még mindig átrendezi az illesztési célokat: amikor a becslés meghaladja a manuális kontextus-felülírást, de legfeljebb ötszöröse, akkor először a tárolt felülbírálással rendelkező illesztési célok, majd a kézi felülbírálási cél, majd az illesztési célok, amelyek határértéke csak a katalógusból származik. A tárolt felülbírálás származhat automatikus modellfelderítésből, valamint kezelői szerkesztésből.

A `demoteZeroOutputHeadroom` kombó opció, amely alapértelmezés szerint ki van kapcsolva, lehetővé teszi, hogy a kért kimenet is módosítsa a sorrendet. Ha be van kapcsolva, amikor egy kérés érvelést kér, és egy érvelési cél ismert kimeneti plafonja egyenlő `max_tokens`, a későbbi, ismert nagyobb plafonnal rendelkező célokat a rendszer előtte próbálja ki, mivel az érvelés a teljes költségvetést felhasználhatja a válasz megkezdése előtt. Kapcsolja be a kombó speciális beállításaiban ("Először próbálja ki a több kimenettel rendelkező modelleket"), vagy állítsa be a kombó `config` jében. A globális kombinált alapértelmezések, és a szolgáltató felülírja, hogy megtagadja.

Az opció csak a sorrendet módosítja. Soha nem emeli meg a kliens `max_tokens`, így önmagában ugyanazt az értéket küldi a nagyobb plafonnal rendelkező célpontnak (`open-sse/services/reasoningTokenBuffer.ts`). A nagyobb mennyezetet két esetben használják:

- Az OpenAI-formátumú kérés egy Claude-formátumú célhoz megy, numerikus gondolkodási költségvetéssel. A fordító hozzáadja ezt a költségvetést `max_tokens` hoz, a cél felső határáig (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` a kért érték fölé van állítva. OmniRoute ezután felemeli `max_tokens` arra a padlóra, egészen a célpont mennyezetéig.

Öt dolog korlátozza a változást:

- A csak kvóta kimerülése esetén előrelépésre kitűzött cél megtartja a helyét, későbbi cél nem lép elő.
- A `weighted` kombóban az a cél, amelynek a lépésének súlya `0` soha nem halad előre. Tartalék marad.
- Az ismeretlen kontextusablakkal rendelkező cél soha nem halad át olyanon, amelyről ismert, hogy illeszkedik.
- Egyetlen cél sem kerül át egyik kontextuscsoportból a másikba. Ha a kérés a becslések szerint meghaladja a cél ismert kontextuskorlátját, a tárolt kontextusfelülbírálással rendelkező illesztési célok olyan csoportot alkotnak, amely a csak katalógusban lévők előtt marad, még akkor is, ha nincs kimeneti hely. `priority` és `auto` csak akkor osztja fel a csoportokat, ha a becslés meghaladja a manuális kontextus-felülírást, de legfeljebb annak ötszöröse (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` megtartja a mentett sorrendet.

Az opciónak nincs hatása `round-robin`, `jev`, `fusion` és `pipeline` kombinációkban. Nem rendezi át a `nestedComboMode: "execute"` vel beágyazott kombót futtató kombó bejegyzéseit sem; a beágyazott kombó a saját beállítását követi. Az olyan stratégiákban, mint `cost-optimized`, `least-used` és `random`, a prompt-cache affinitás később fut, és újra átrendezheti a célokat. `context-relay` -ben ez csak akkor történik meg, ha az ügyfél `prompt_cache_key` küld, a legfelső szinten vagy `metadata` ban (`open-sse/services/combo/targetResolution.ts`).

Külön, ha `evalRouting` engedélyezve van, a jogosult legutóbbi értékelési eredmények átrendezhetik a célokat a kompatibilitási szűrő lefutása előtt.

A sorrend változásának vizsgálatakor hasonlítsa össze a tényleges kérés megkísérelt célpontjait a mentett listával. Ellenőrizze az eval által vezérelt útválasztást, valamint a célok környezeti ablakait és felülírásait. A `Trying model N/M` napló a pozíciót adja meg a kérés kísérleti sorrendjében, nem pedig a konfigurált slotot. A MCP eszköz `omniroute_simulate_route` egy tartalék fát jelent a beállított listából. A költségszámításhoz egy token becslést fogad el, nem a kérés törzsét, és nem futtatja az élő kérés kompatibilitási szűrőt. Egy rövid szonda vagy a szimuláció ezért más sorrendet mutathat, mint egy hosszú kérés.

### `weighted` szemantika

`weighted` egy** arányos véletlenszerű sorsolás kérésenként** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), nem hangszínszabályzó:

- Minden kérés húz** egy** lépés valószínűséggel `weight / totalWeight`; a fennmaradó lépések csökkenő súly szerint vannak rendezve, mint a kérés tartaléklánca.
- Az a lépcső, amelynek súlya `0` (vagy hiányzik).** soha nem rajzolt** Míg bármely más lépés súlya > 0 — ez csak tartalékként szolgálhat, miután a megrajzolt lépés meghiúsul. Csak amikor** minden** a súlyok 0, egységessé válik-e a kijelölés.
- Azok a lépések, amelyeknek a célpontjai mind elérhetetlenek: — szolgáltató áramköri megszakító `OPEN`, kapcsolat lehűtése, modellzárás — még mielőtt megtörténne (`open-sse/services/combo/targetResolution.ts`), kikerülnek a sorsolásból, így egyetlen egészséges lépéssel ideiglenesen minden kérést megnyerhet.
- `stickyWeightedLimit` (kombinált konfiguráció, alapértelmezett `1` = off) rögzíti a rajzolt lépést annyi egymást követő sikerhez, mielőtt újrarajzolná.

A szigorú forgatáshoz használja `round-robin`; `weighted` egyenlő súlyai statisztikai — adnak, nem szigorú — egyensúlyt.

### Ügynöki csővezeték mód

A legalább két modellel rendelkező `pipeline` kombó választhatja planner/executor irányítást `config.agenticOrchestration.enabled` vel. Az első célpont rendelkezik a tervezéssel és a végső válaszokkal; a második cél ügyfél-natív eszközhívásokat bocsát ki. OmniRoute észleli az eszköz-eredmény folytatásokat a kérésprotokollból, megkérdezi a tervezőt, hogy szükség van-e még egy szerszámkörre, és dinamikusan a végrehajtót vagy a tervezőt az ügyfél felé forduló utolsó lépéssé teszi.

Az opcionális `config.agenticOrchestration.contextCompaction` külön hasznos teherköltségvetést alkalmaz minden tervezői vagy végrehajtói feladás előtt. Engedélyezze kifejezetten:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Ezek az operátor által kiválasztott soros JSON karakter-költségkeretek, nem jogkivonat-kontextusablakok vagy garantált upstream korlátok. A pontos modell IDs felülírja az alapértelmezettet. A küszöbérték felett a tömörítés eltávolítja az azonos szerszámdefiníciókat, kivonattal levágja a túlméretezett szerszámleírásokat, és eltávolítja a régi teljes előzménycsoportokat a célarány felé. Megőrzi system/developer utasításokat, a legújabb felhasználói kérést, az utolsó szerszámkört, beleértve a párhuzamos calls/results, és Gemini vezető útválasztási utasítását. A legfelső szintű utasítások és a szerszámbeállítások megmaradnak. Egy kihagyásjelző rögzíti az eltávolított előzményeket; ez determinisztikus vágás, nem szemantikai összefoglalás. Ha a rögzített kontextus továbbra is meghaladja a költségvetést, a kérés 413-at ad vissza, mielőtt kapcsolatba lépne a modellel. Ha a tömörítés le van tiltva vagy a küszöb alatt van, a kérés változatlan formában halad át.

Az eszköz-eredmény folytatásoknál OmniRoute akkor is leállítja a végrehajtást, ha két egymást követő befejezett kör változatlan eredménnyel ismétli meg ugyanazt az eszközhívást, vagy ha két egymást követő körben minden kifejezetten megjelölt eredmény sikertelen volt. A megváltozott eredmények lehetővé teszik az ismételt hívást (például lekérdezést). Az őr új felhasználói kérésre alaphelyzetbe áll, egy körbe csoportosítja a párhuzamos hívásokat, és támogatja Anthropic, a chat-befejezéseket, a válaszokat és Gemini előzményeket. A tervező megkapja az indoklást, és övé a végső válasz akkor is, ha újabb eszközkört kér.

A második cél utáni további modellek végrehajtói biztonsági mentések. A sikertelen HTTP válasz vagy szállítási kivétel továbblép a következő végrehajtóhoz, ugyanazt a tervezői döntést és natív eszközöket hordozva, de a végrehajtó saját lépést és megoldott kapcsolatot tartalmaz. Az első sikeres válasz változatlan formában jelenik meg, beleértve SSE adatfolyamot is; a sikeres adatfolyam-indítás utáni hibákat itt nem lehet újra megpróbálni. Ha az összes végrehajtó meghibásodik, az utolsó hiba kerül visszaadásra. Az ügyfél megszakítja a küldés leállítását.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

A végrehajtó több független hívást is kiadhat egy válaszban. A függő hívások kezelése későbbi ügyféleszköz-eredmény fordulatokban történik, a tervező pedig minden eredményt felülvizsgál. `maxToolRounds` alapértelmezés szerint `8`, és elfogadja `1`–`32`; elérése után a tervezőnek az elérhető legjobb végső választ kell adnia. A belső tervezői döntések pufferelve vannak, míg a kiválasztott ügyféloldali válasz megőrzi az eredeti adatfolyam-beállítást.

### `round-robin` ragadós köteg és fiókbővítés

A körmérkőzés kötegelt, nem lépésenként egy kérelem:

- `stickyRoundRobinLimit` (kombinált konfiguráció, majd `comboStickyRoundRobinLimit`, majd `settings.stickyRoundRobinLimit`, alapértelmezett** 3** ). Állítsa a kombinált felülírást `1` értékre az egykéréses elforgatáshoz. A kombinált szerkesztő megmutatja az effektív értéket és azt, hogy melyik rétegből származik.
- `connectionAwareExpansion` (kombinált konfiguráció, majd beállítások, alapértelmezett** hamis** ) a rotáció előtt minden szolgáltatói szintű lépést fiókonkénti célokra bővít. A B-csoport stratégiái (prioritásos, súlyozott, körforgásos, véletlenszerű, p2c, legkevésbé használt, költségoptimalizált, lkgp, kitöltés-első, szigorú véletlenszerű, kontextusra optimalizált, gyorsítótár-optimalizált, kontextus-közvetítés, fúzió, csővezeték, jev) szolgáltatói szintű nézetet tartanak fenn, amíg ez be nem kapcsol. A kombinált szerkesztő megjeleníti az inherit / on / off; Az inherit a globális alapértelmezést használja (ki).
- Prompt-cache helyi útválasztás (`promptCacheAffinityEnabled`, alapértelmezett** igaz** ) átrendezi a rögzített kapcsolatokat, így a megfelelő gyorsítótár-kulcsok egy fiókban maradnak. Ez elsőbbséget élvez a kör-robin és a súlyozott elforgatással szemben a rögzített fiókonkénti lépések között. Kapcsolja ki a Beállítások → Kombinált alapbeállítások alatt, ha szigorú elforgatásra van szüksége. Nincs kombinációnkénti felülírás.

Ha több fiókot szeretne váltani egy modellen, részesítse előnyben** egy dinamikus fiók lépés** (üres `connectionId`, egész medence) ragadós határértékkel `1`, nem három rögzített `connectionId` s. A rögzített lépések és az affinitás összeomlik ugyanarra a fiókra, még akkor is, ha a RR számláló előrehalad.

### Indoklási visszatartás (feliratkozás)

Alapértelmezés szerint a kombó abban a pillanatban hajtja végre a streamelési célt, amikor az első eseménye érvelést hordoz. Egy célpont, amely egy ideig okoskodik, majd levágják, már lekötötte a streamet, így a kombó nem tud tisztán kudarcot vallani. A visszatartás bezárja ezt a rést az ezt kérő kombók számára:

- Szüksége van a `COMBO_REASONING_HOLDBACK_ENABLED` funkciójelzőre (alapértelmezett** le** ) és `retainReasoningBeforeAnswer: true` a kombinációban** saját** config. Beállítások → Combo alapértelmezések soha nem adják meg.
- Hatály: streaming, egyválasztásos Chat Completions kérés egyszerű szöveges előzményekkel (nincs eszközök, eszközeredmények vagy média), nincs kötött munkamenet vagy rögzített modell, és szekvenciális elküldés (nincs fedezet, nincs védett prioritási cél). Bármi más megtartja a mai viselkedést. A célpontonkénti első kimeneti kapun belül fut, ezért `0` feletti célpontonkénti időtúllépésre is szüksége van: ha az időtúllépés le van tiltva, a visszatartás nem kerül alkalmazásra (az érvelés a szokásos módon áramlik), és a futó egy figyelmeztetést naplóz, amely megnevezi a célt.
- Míg a célpont csak érvelést, szerepeseményeket vagy megjegyzéseket küld, az adatfolyam le van tartva. Az első válasz token, eszközhívás, elutasítás, befejezési ok vagy fel nem ismert keret leköti, és minden megtartott bájt egyszer, sorrendben eljut a klienshez. Legfeljebb** 64 KiB** tart, és a cél fennmaradó első kimeneti költségvetése továbbra is érvényes.
- Ha a célpontot levágják, időtúllép vagy túllépi a felső határt érvelés közben, a kombó a következő célpontra lép. Ugyanez történik, amikor a kör a kimeneti korláton (`finish_reason` `length`, vagy egy nyers `max_tokens`) csak érvelés után zár: a célpontból semmi sem éri el a klienst, és ha későbbi cél nem válaszol, a kombináció visszaadja az összesített `502` hibáját. Csak egy vágás vagy időtúllépés hagy vázlatot; túlcsordulás és a kimeneti korlát soha nem halad előre eggyel. A piszkozat csak olyan célponthoz kerül továbbításra, amelynek szolgáltatója szerepel a kombináció `reasoningCheckpointProviders` jében, és nem megbízható JSON adatként szerepel egy vezető rendszerüzenetben, hitelesítő adatok alakú karakterláncokkal törölve. A listán nem szereplő cél, vagy olyan kérés, amely eszközöket hívhat meg, megkapja az eredeti törzset. Az aláírt, titkosított vagy rejtett érvelés soha nem része a piszkozatnak.
- A tervezet csak a kérés emlékezetében él. Soha nem naplózza, és az azt továbbító küldést úgy kezelik, mint egy naplózás nélküli kérést: nincs hívásnapló, csővezeték rögzítése vagy megőrzött kérés hasznos terhelése megtartja az azt hordozó törzset (a használati számlálók és az eredmények továbbra is rögzítésre kerülnek).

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

### Vágott adatfolyam folytatása (feliratkozás)

A fenti visszatartás kezeli az érvelés közbeni vágást. Egy másik eset, ha a válasz egy része megérkezett az ügyfélhez, a kombó a következő célpontnál folytathatja.

- Szüksége van a `COMBO_STREAM_CHECKPOINT_ENABLED` funkciójelzőre (alapértelmezett** le** ), `resumeStreamFromCheckpoint: true` a kombinációban** saját** config és egy nem üres `reasoningCheckpointProviders`; csak egy listán szereplő szolgáltató későbbi célpontja veheti át. Nem kell hozzá `retainReasoningBeforeAnswer`.
- A hatókör megegyezik a visszatartáséval (adatfolyam, egyválasztós csevegési befejezések, egyszerű szöveges előzmények, nincs kötött munkamenet vagy rögzített modell, szekvenciális elküldés).
- Vágásonként egy csere, amelyet a normál kapuk engednek be, egy `maxGlobalAttempts` nyílás használatával. Pontos horgonyt kell visszhangoznia a szállított szövegből; az ügyfél ekkor csak azt kapja meg, ami ezután következik. Megfelelő horgony nélkül vagy bármilyen hiba esetén az ügyfél megtartja előtagját, és megkapja az eredeti hibát.

Részletek, korlátok és elsőbbség az azonos célú folytatáshoz képest: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

## Virtuális Auto-Combo Factory

Az Auto Combo motor nem igényel előre meghatározott kombókat. Ehelyett `open-sse/services/autoCombo/virtualFactory.ts` menet közben készít jelölteket:

1. Húzza `getProviderConnections({ isActive: true })` (minden engedélyezett csatlakozás)
2. Szűri azokat, akik érvényes hitelesítő adatokkal rendelkeznek (API kulcs vagy le nem járt OAuth token `hasUsableOAuthToken()` keresztül)
3. Kereszthivatkozások `getProviderRegistry()` -val a modellelérhetőség + áraihoz
4. Minden `(provider, model, connection)` sorhoz épít egy `VirtualAutoComboCandidate`
5. `connection.defaultModel` (vagy a rendszerleíró adatbázis első modelljét) választja kiküldési célként
6. Minden jelöltet pontoz a 16 faktoros `scorePool()` és a változat súlycsomagjának használatával
7. A `handleComboChat()` memóriabeli `AutoComboConfig` — adja DB

Ez azt jelenti** új szolgáltató hozzáadása `auto/*` engedélyezésével automatikusan kibővíti a jelöltkészletet** — nincs szükség manuális kombinált szerkesztésre. A virtuális kombót kérésenként újjáépítik, így az újonnan hozzáadott vagy újonnan egészséges kapcsolatokat azonnal felveszi.

A jelölt készítő csak akkor használja fel újra a dekódolt szinkronizált és egyéni katalógussorokat, ha az aktuális SQLite érték változatlan. Nem gyorsítótárazza a jelöltkészletet, így a katalógus szerkesztései és eltávolításai a következő buildben is megjelennek.

## Öngyógyítás

- **Ideiglenes kizárás**: Pontszám < 0,2 → kizárás 5 percre (fokozatos várakozási idő, legfeljebb 30 perc)
- **Áramkör-megszakító figyelembevétele**: OPEN → automatikusan kizárva; HALF_OPEN → próbakérések
- **Incidensmód**: >50% OPEN → a feltérképezés letiltása, a stabilitás maximalizálása
- **Helyreállítás a várakozási idő után**: A kizárást követő első kérés egy csökkentett időtúllépésű „próba”

## Bandit-feltérképezés

A kérések 5%-a (konfigurálható) véletlenszerű szolgáltatókhoz kerül feltérképezési céllal. Incidensmódban le van tiltva.

## API

Van** nincs dedikált `POST /api/combos/auto` végpont** — Auto-Combo kétféleképpen fogyasztható:

1. **Zero-config (ajánlott):** Bármilyen csevegés befejezési kérelmét elküldheti `model: "auto"` vagy `model: "auto/<variant>"` segítségével. A virtuális gyár kérésenként állítja össze a kombót — nincs kitartás, nincs szükség API hívásokra.

2. **Tartós kombó `strategy: "auto"`:** Hozzon létre egy normál kombót `POST /api/combos` keresztül, és állítsa be `strategy: "auto"` plusz `config.auto.weights` / `config.auto.candidatePool`. Ugyanazt a pontozási motort használják; a kombót `combos` fájl tárolja, és ID újrafelhasználhatja.

A felfedezéshez `GET /api/combos/auto` minden változatot felsorol a feloldott jelöltkészlettel, valamint `context_length` / `max_output_tokens` — a MAX ablakaiban. A klienseknek (pl. az opencode beépülő modulnak) ezeket az értékeket kell hirdetniük `0` helyett: a nulla kontextus teljesen letiltja az opencode automatikus tömörítését, és hagyja, hogy a munkamenetek növekedjenek, amíg az átjáró előzményeinek törlése el nem pusztítja a kontextust. MAX hirdetése biztonságos, mert az automatikus kombinált kontextus-előszűrő a túlméretezett kéréseket a nagy ablakú jelöltekhez irányítja.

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

### Automatikus útválasztó stratégiák

A tartós `strategy: "auto"` kombók beállíthatják `config.routerStrategy` (vagy az örökölt `config.auto.routerStrategy`) a következők egyikére:

- `rules` — alapértelmezett súlyozott pontozás
- `score` — kiválasztja a legmagasabb konfigurált súlyozott pontszámot. A pontos kapcsolatok megőrzik a konfigurált jelöltsorrendet; a meglévő `explorationRate` -mintákat a teljes rangsorolt készletből.
- `cost` / `eco` — legolcsóbb egészséges szolgáltató
- `latency` / `fast` — legalacsonyabb p95 késleltetés megbízhatósági büntetéssel
- `sla-aware` / `sla` — azokat a jelölteket részesíti előnyben, amelyek megfelelnek a p95 késleltetési időnek, hibaaránynak és opcionális SLOs költségnek
- `lkgp` — utolsó ismert jó szolgáltató első
- `nadir` — kérdezze meg [Nadir](https://getnadir.com) döntését API hogy a készlet melyik modelljére van szüksége; opt-in, fail-open a `rules`
- `decision` — kérdezzen meg egy konfigurált döntéshozót (TypeSafe System One, saját döntés URL, vagy a kombinált saját modellek egyike), hogy a készlet melyik modellje felel meg a kérésnek; az alapértelmezett kikapcsolt `COMBO_DECISION_ROUTER_ENABLED` jelző mögött, a fail-open a `rules` re

### Router stratégiák részletesen

Az automatikus kombinált motor 7 csatlakoztatható**RouterStrategy** implementációk, amelyeket `config.routerStrategy` (vagy az örökölt `config.auto.routerStrategy`) keresztül cserélhet. Minden stratégia kiválaszt egy szolgáltatót a jelöltkészletből, egy `RoutingContext` vel (feladattípus, tool/vision -tippek, tokenbecslés, opcionális SLA házirend, opcionális utolsó ismert-jó szolgáltató).

#### 1. `rules` (alapértelmezett) — 16 faktoros súlyozott pontozás

Becsomagolja a meglévő pontozási motort. Kiszűri `OPEN` megszakítójelölteket, majd futtatja `scorePool()` az aktuális feladattípussal és `getTaskFitness()`, kiválasztva a legjobb pontszámot elérő szolgáltatót.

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

**Mikor kell használni** : Alapértelmezett. Akkor használja, ha kiegyensúlyozott kompromisszumot szeretne elérni az összes jel között.

**Álnév** : `rules` (nincs álnév)

---

#### 2. `cost` / `eco` — legolcsóbb egészséges szolgáltató

A jelöltkészletet `costPer1MTokens` (növekvő) szerint rendezi, és kiválasztja a legolcsóbbat. Először kiszűri `OPEN` jelölteket.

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

**Mikor kell használni** : Költségérzékeny munkaterhelések, kötegelt feldolgozás vagy háttérfeladatok.

**Álnevek** : `cost`, `eco`

---

#### 3. `latency` / `fast` — legalacsonyabb p95 késleltetés megbízhatósági büntetéssel

Rendezés `p95LatencyMs + (errorRate * 1000)` szerint. A hibaarány-büntetés biztosítja, hogy a megbízhatatlan szolgáltatók még akkor is alacsonyabbak legyenek, ha névleges késleltetésük alacsony.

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

**Mikor kell használni** : Késésérzékeny munkaterhelések, például valós idejű csevegés, automatikus kiegészítés vagy interaktív kódolási segédek.

**Álnevek** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO megfelelőség

Minden jelöltet aszerint pontoz, hogy mennyire felel meg a konfigurált SLO szabályzatnak:

| Tényező                 | Súly | Képlet                                              |
| ----------------------- | ---- | --------------------------------------------------- |
| A késleltetési pontszám | 35%  | `threshold / max(value, ε)`                         |
| Hibapontszám            | 35%  | `threshold / max(value, ε)`                         |
| Egészségügyi pontszám   | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)   |
| Költségpontszám         | 10%  | `threshold / max(value, ε)` vagy inverz normalizált |
| Stabilitási pontszám    | 5%   | inverz normalizált késleltetés stddev               |

Amikor `hardConstraints: true`, a jelöltek elsősorban a szerint vannak rendezve** szabálysértési pontszám** (mennyivel haladják meg bármelyik SLO), majd összetett pontszám alapján. Ellenkező esetben ez csak az összetett pontszám.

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

**SLA mezők** (beállítva a kombinált konfigurációban):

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

**Mikor kell használni** : Gyártási munkaterhelések szigorú késleltetési, hibaarány- vagy költségkeretekkel.

**Álnevek** : `sla-aware`, `sla`

---

#### 5. `lkgp` — utolsó ismert jó szolgáltató először

Kipróbálja a** utolsó ismert jó szolgáltató** (ha be van állítva) először, majd visszatér a `rules` stratégiához. Hasznos — munkamenet-tapadósság esetén, ha ugyanaz a szolgáltató kezeli a beszélgetések nyomon követési kéréseit.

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

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Mikor kell használni** : Többfordulós beszélgetések, ahol azt szeretné, hogy ugyanaz a szolgáltató kezelje a nyomon követési kéréseket (pl. gyorsítótárazás, kontextus folytonossága vagy árkonzisztencia).

**Álnév** : `lkgp` (nincs álnév)

---

#### 6. `nadir` — azonnali modellválasztás Nadiron keresztül

Minden fenti stratégia saját telemetria alapján rangsorolja a jelölteket; egyikük sem olvassa el a kérést. `nadir` elküldi az utolsó felhasználói kört és a készlet modellazonosítóit [Nadir](https://getnadir.com) döntésének API (`POST /v1/bucket`), és a Nadir által a menüből kiválasztott modellhez irányít (`simple` → a legolcsóbb képes modell, `complex` → a határvonal). Az ezt a modellt kiszolgáló kapcsolatot továbbra is a `rules` választja ki, így a kvóta, az állapot és a költségek továbbra is döntik el, hogy melyik fiókot.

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

`OMNIROUTE_NADIR_API_KEY` és `OMNIROUTE_NADIR_BASE_URL` a két karakterlánc env tartalékai. `baseUrl` csak egy önálló Nadir esetén szükséges (a `/v1` utólagos eltűrése megengedett). A kulcsnélküli hívások Nadir névtelen szintjén landolnak, ami IP-enként korlátozott. Egy kulccsal ( [hozzon létre egyet](https://app.getnadir.com/dashboard/api-keys) ) minden döntés naplózásra kerül a Nadir-irányítópulton, és Nadir-kérésnek számít: havonta az első 50 ingyenes, majd mindegyik kérésenkénti díjat von le az előre kifizetett egyenlegből ( [aktuális ár](https://getnadir.com/pricing) ). Üres mérleg esetén Nadir HTTP 402-re válaszol, a naplósor hordozza `balance_empty` okot, a kombinált pedig `rules` val halad, amíg fel nem töltöd. Teljes beállítás és ellenőrzés: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Ami a dobozból marad: az utolsó felhasználói üzenet szövege (első 16 000 karakter), a jelölt modellazonosítók és egy `source: "omniroute"` csatornacímke. Nincsenek rendszerkérdések, előzmények, eszközök vagy fejlécek.

A meghibásodási viselkedés sikertelen: az időtúllépés (alapértelmezett 2000 ms), a non-2xx, egy elérhetetlen gazdagép, egy rosszul formázott válasz vagy a készleten kívüli kijelölés a `rules` döntést oldja meg, és az ok előtagja `NadirStrategy: fallback (…)`. Sikertelen hívás után a stratégia 30 másodpercig kihagyja a hálózatot, így a kimaradás 30 másodpercenként egy időtúllépésbe kerül, nem pedig kérésenként; 401, 402 vagy 403 (rossz kulcs vagy üres egyenleg) után 5 percet vár. Az útválasztási események csak akkor jelentenek `strategy: "nadir"`, amikor Nadir ténylegesen választott.

**Mikor kell használni** : vegyes nehézségű forgalom egy modellszinteken átívelő medencén (egy kicsi, egy közepes és egy határmodell), ahol a mindig határon túli költség a csökkenteni kívánt költség.

**Álnév** : `nadir` (nincs álnév)

---

#### 7. `decision` — csatlakoztatható döntéshozó kiválasztja a modellt

`decision` kérdi a** döntõ** a készlet melyik modellje felel meg a kérésnek, majd leszűkíti a készletet arra a modellre, és hagyja, hogy `rules` válassza ki a kapcsolatot (a kvóta, az állapot és a költség továbbra is kiválasztja a fiókot). A döntést a kombináció — `config.decision` döntési blokkjában állítjuk be, amikor az útválasztó gombjai `config` (amit a műszerfal ír) tetején, vagy `config.auto.decision` `config.auto.routerStrategy` mellett:

| `decider`     | Aki válaszol                                                                                                                | Igények                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), alapértelmezett `jev-latest` modell                      | egy `typesafe` kapcsolat vagy az env kulcs  |
| `http`        | a saját döntésed a `baseUrl` nál: `wire: "systemone"` (`{baseUrl}/v1/systemone`) vagy `"openai-chat"` (csevegés befejezése) | `baseUrl` + `model`; kulcs választható      |
| `combo-model` | az egyik szolgáltatói modell, amelyet folyamatban hívnak, mint a fúziós bíró                                                | `model` mint `provider/model` (nincs kombó) |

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

Mezők (szigorú séma ellenőrzi mentéskor és kéréskor újra):

- `decider` — `systemone`, `http` vagy `combo-model`.
- `model` — TypeSafe modell, a URL döntési modellje vagy egy kombinált modellhívás `provider/model` (legfeljebb 200 karakter).
- `baseUrl` — csak `http` : legfeljebb 500 karakter hosszúságú `http(s)` URL, hitelesítő adatok, lekérdezés vagy töredék nélkül. Az erre a OmniRoute -re mutató URL (loopback + `PORT`) elutasítva.
- `wire` — csak `http` : `systemone` (alapértelmezett) vagy `openai-chat`.
- `connectionId` — a tárolt kapcsolat, amelynek kulcsát használjuk (csak a hívó API billentyű engedélyezett kapcsolatain belül). Enélkül `systemone` beolvassa a `typesafe` kapcsolatot, és minden hálózati döntéshozó visszaesik `OMNIROUTE_DECISION_API_KEY`-re. Nincs `apiKey` mező: a kulcs soha nem tárolódik kombóban.
- `timeoutMs` — integer, 100–5000, alapértelmezett 2000.
- `minConfidence` — 0–1; az alacsonyabb megbízhatóságú válasz `rules` esik vissza (az a döntés, amelyik nem megbízható, 0-nak számít).
- `descriptions` — legfeljebb 50 bejegyzés (legfeljebb 300 kulcs, szöveg legfeljebb 1000 karakter), modellazonosítóval vagy `provider/model`-vel; Az unset bejegyzések generált költségrangsor leírást kapnak.

**Zászló.** `COMBO_DECISION_ROUTER_ENABLED` (alapértelmezett `false`) minden döntéshozó kaput biztosít. Amíg ki van kapcsolva, a `decision` kombó nem olvas hitelesítő adatokat, nem kezdeményez hívást és `rules` vel irányít; a naplóban az áll, hogy `fallback (disabled)`. Egy tárolt kulcs önmagában soha nem kapcsolja be. A döntési blokk nélküli kombinációkat ez egyáltalán nem érinti.

**Mi hagyja el a dobozt.** Csak az utolsó felhasználói üzenet szövege (legfeljebb 8000 karakter; chat/Claude `messages` vagy Responses `input`) és a modellazonosítók menüje a leírásukkal együtt. Soha nem a rendszer kéri, válaszok `instructions`, eszközök, előzmények, fejlécek vagy fiókadatok. A hálózati hívások a szolgáltató kimenő védőjén keresztül mennek át, nincs újrapróbálkozás, nincs átirányítás és 64 KB válaszkorlát. A `combo-model` hívás nem streaming, eszközmentes, `temperature: 0`, 256 token költségvetéssel; a döntési felhíváson belül megkezdett döntést elutasítják.

**Sikertelen viselkedés** hibamentes: minden hiba a `rules` döntésre oldódik fel, az ok pedig `decision(<decider>): fallback (<reason>)`, `<reason>` esetén pedig `network_error` `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `recursion`, `low_confidence` vagy `single_option` `no_user_text` Időtúllépés, HTTP hiba vagy hálózati hiba után a végpont 30 másodpercig kihagyásra kerül. A sikeres választás `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)` olvas. Nem éri el a naplót URL, kulcs, prompt vagy upstream test.

A kombinált építő megjeleníti ezeket a mezőket, ha az útválasztó stratégia `decision`, a generált leírásokkal helyőrzőként és** Teszt döntés** gomb, amely egyszer meghívja `POST /api/combos/decision-preview` a nem mentett beállításokkal (ugyanaz a jelző).

**Mikor kell használni** : vegyes nehézségű forgalom, ahol azt szeretné, hogy a szintet kérésenként az Ön által választott osztályozó határozza meg, nem pedig kifejezetten Nadir.

**Álnév** : `decision` (nincs álnév)

---

### Egyedi útválasztó stratégiák

Regisztrálhatja saját `RouterStrategy` megvalósítását a nyilvános API keresztül:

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

Akkor használd:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Útválasztó stratégia kiválasztásának útmutatója

| Használati eset                | Stratégia   | Ok                                                   |
| ------------------------------ | ----------- | ---------------------------------------------------- |
| Kiegyensúlyozott munkaterhelés | `rules`     | Az alapértelmezett — minden tényezőt figyelembe vesz |
| Minimalizálja a költségeket    | `cost`      | Mindig a legolcsóbbat választja                      |
| Minimalizálja a késleltetést   | `latency`   | A leggyorsabb megbízható szolgáltatót választja      |
| Szigorú SLOs                   | `sla-aware` | Szűrések p95/error/cost küszöbértékek szerint        |
| Többfordulós csevegés          | `lkgp`      | A munkamenet ragadóssága                             |
| Vegyes nehézségű               | `nadir`     | Promptenként kiválasztja a modellszintet             |
| Saját osztályozó               | `decision`  | A modellt a döntéshozó választja ki                  |

SLA-tudatos mezők:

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

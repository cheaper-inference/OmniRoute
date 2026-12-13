# Radar Free-Model Catalog (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **A forrás igazsága:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **A hosztolt szolgáltatásra vonatkozó bizonyíték határa:** Az itt leírt szerveroldali szabályokat
> 2026-09-01-én ellenőriztük a szándékosan privát Radar-kiszolgálón, a pontos
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed` revízión. Ez a megvalósítás nincs terjesztve
> ebben az OSS-tárolóban; a hosztolt elérhetőség továbbra is külön üzemeltetési állapot.

A Radar egy **opcionális kiegészítő**, amely egy aláírt, frissen összeállított ingyenesmodell-katalógust
helyez a kiadási alapértékek (`FREE_MODEL_BUDGETS` az
`open-sse/config/freeModelCatalog.data.ts` fájlban) fölé. Erre azért van szükség, mert az ingyenes
csomagok környezete gyorsabban változik, mint a kiadási ciklus — a szolgáltatók új ingyenes
kvótákat adnak hozzá, csökkentik vagy megszüntetik azokat a kiadások között, az alapul szolgáló
katalógus pedig csak új verzió megjelenésekor frissíthető.

A kiadási katalógus GitHub-csillag nélkül is elérhető. A Radar olvasáskor frissíti a korlátokat és
az állapotot, valamint a kiadások között felfedezett új modelleket is hozzáadhat. Az üzemeltetők
helyileg elrejthetik és visszaállíthatják a modelleket. Lásd: [Az olvasáskor végrehajtott
overlay-egyesítés szabályai](#read-time-overlay-merge-rules).

---

## Kézbesítési állapot

| Terület          | Kliens viselkedése                                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Aláírt katalógus | A `RADAR_ENABLED` elérhetővé teszi a Radart. A bekapcsolás szerveroldali letöltéseket indít Ed25519-ellenőrzéssel, helyi gyorsítótárazással és olvasáskor alkalmazott modell-felülírásokkal.     |
| Hivatkozások     | Egy külön aláírt feed biztosítja a rögzített hivatkozásokat és kampányokat a saját frissítési ütemezése szerint.                                                                                 |
| Promóciók        | Egy aláírt feed biztosítja a Promóciók oldalt. A kártyák megjelenítik az összeget, a feltételeket, a dátumokat és az ellenőrzési állapotot.                                                      |
| Intel            | Egy külön aláírt feed biztosítja a rangsorokat, a katalógus frissességét és a katalógus változásait. A Radar oldal az Intelhez vezető hivatkozást jelenít meg, ha gyorsítótár áll rendelkezésre. |
| CLI              | Az `omniroute radar status` és az `omniroute radar sync` parancsok a helyi API-t használják.                                                                                                     |

---

## Nyilvános közlemények olvasója

Az általános közleményolvasó különálló a Radar funkciójelzőtől. Az irányítópult Kezdőlapja és
a Changelog-megjelenítő egyszerű `GET` kéréssel tölti le a tároló nyilvános `news.json` fájlját a
`NEWS_JSON_URL` címről (`src/shared/utils/releaseNotes.ts`). Nem küldenek Radar-beállítást, promptot, szolgáltatói
konfigurációt, használati rekordot vagy helyi elutasítási állapotot.

A `news.json` a `parseNewsPayload()` által megvalósított zárt v2-sémát használja:

- `schemaVersion: 2` és egy korlátozott `items[]` gyűjtemény;
- stabil, egyedi közlemény-`id` értékek;
- explicit `active` és ISO-formátumú `publishedAt` mezők;
- kötelező angol szöveg, opcionális honosított szöveggel;
- opcionális, hitelesítő adatoktól mentes HTTPS-hivatkozások és engedélyezési listán szereplő ikon;
- a legújabb aktív elem elsőként történő kiválasztása, területi beállítás szerinti visszaesés angolra, valamint az elutasítás helyi tárolása az egyes azonosítók szerint.

Az elemző átmenetileg elfogadja a korábbi, egyetlen `{ active, title, message, ... }` alakot is,
hogy a régebbi forkok hibás Changelog-nézet nélkül migrálhassanak. Az érvénytelen hírcsatornák
nem fejtenek ki hatást. A Radar indulási bejegyzése `active: false` értékkel érkezik; `true` értékre
állítása külön, összeolvasztás és telepítés utáni kiadási művelet, és nem módosítja a `RADAR_ENABLED`
értékét, illetve a független hírcsatorna-szinkronizálási engedélyezést.

### Súlyosság és lejárat (v3, opcionális)

Ha az `ANNOUNCEMENT_SEVERITY_ENABLED` funkciójelző be van kapcsolva (alapértelmezés szerint ki van
kapcsolva), az olvasó ugyanennek a csatornának a v3-as reprezentációját is értelmezi, amelyet a
`public/announcements/v3.json` fájlban tesznek közzé
(`NEWS_V3_JSON_URL` a `src/shared/utils/releaseNotes.ts` fájlban). Kikapcsolt jelző mellett az irányítópult
kizárólag a `news.json` fájlt olvassa, pontosan a fentiek szerint, és soha nem kéri le a v3-as fájlt.

A `parseSeverityNewsPayload()` érvényesíti a zárt v3-sémát:

- `schemaVersion: 3`, ugyanazokkal az elemmezőkkel, mint a v2-ben, továbbá kötelező `severity` értékkel, amely `info`, `warning` vagy `critical` lehet, valamint opcionális `expiresAt` mezővel (ISO dátum-idő, a `publishedAt` után);
- egy `critical` bejegyzésnek tartalmaznia kell az `expiresAt` mezőt; nincs blokkoló modális ablak, a kritikus bejegyzés kiemelt, bezárható sávként jelenik meg;
- ugyanazok a korlátozások érvényesek, mint a v2 esetén: egyedi azonosítók, hitelesítő adatoktól mentes HTTPS-hivatkozások, engedélyezési listán szereplő ikon, kötelező angol szöveg.

Olvasási szabályok (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- a v3-as kérés hitelesítő adatoktól mentes `GET`, bájtlimittel (64 KiB) és időkorláttal (5 s);
- az érvényes v3-as hírcsatorna az irányadó, üres állapot esetén is, így a v3-ban közzétett visszavonás nem jelenít meg ismét egy v2-es bejegyzést; a nem elérhető, túlméretes vagy érvénytelen v3-as fájl visszaesik a `news.json` használatára;
- a v2 és a korábbi egyetlen elemű alakzat megőrzi a viselkedését, és `info` értékként kerül beolvasásra;
- egy bejegyzés akkor látható, ha `publishedAt <= now < expiresAt`; az irányítópult a következő közzétételi vagy lejárati időpontban (`nextNewsTransitionMs()`) újraértékeli az állapotot, így az időkorlátos közlemény újratöltés vagy új kérés nélkül eltűnik a nyitva hagyott oldalról;
- a Kezdőlap egy közleményt jelenít meg, súlyosság, majd dátum szerint rangsorolva, az elutasított azonosítókat kihagyva (az elutasítás az egyes azonosítókhoz kötött); a Changelog hírek lapja megtartja az időrendi sorrendet, és minden bejegyzésnél megnevezi annak súlyosságát.

A v3-as fájlnak ugyanazokat az azonosítókat és aktiválási állapotot kell megőriznie, mint a
`news.json` fájlnak (a Radar-bejegyzések továbbra is `active: false` értékűek); ezt a
`tests/unit/news-feed-contract.test.ts` rögzíti.

---

<a id="flag-radar_enabled-default-off"></a>

## Jelző: `RADAR_ENABLED` (a képernyők alapértelmezés szerint engedélyezve; a szinkronizálás külön engedélyezhető)

A `RADAR_ENABLED` funkciójelző alapértelmezés szerint megjeleníti a Radar képernyőit
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategória: `policies`,
`defaultValue: "true"`). A feedek letöltéséhez külön hozzájárulás szükséges.

**Ha a jelző kifejezetten ki van kapcsolva:**

- A Radar API olvasási és írási műveletei hitelesítés előtt `404` választ adnak, beleértve
  a helyi modellállapot-végpontokat is.
- A Radar katalógus-, kombináció-, ajánlat- és Intel-oldalai `notFound()` értéket adnak vissza.
  A vezetett beállítás egy jelző által letiltott állapotot jelző üzenetet jelenít meg, amikor megpróbál betölteni egy szolgáltatót.
- A `getRadarCatalog()` (`src/lib/radar/index.ts`) módosítatlan alapállapotot ad vissza —
  ugyanannyi bejegyzéssel, ugyanazokkal az értékekkel, és minden bejegyzést `origin: "baseline"` címkével lát el —, és soha nem olvassa a feed gyorsítótárát.
- Minden szinkronizálási modul `{ status: "disabled" }` értéket ad vissza, mielőtt kapcsolatba lépne a feed szolgáltatásával.

---

## Az adatszinkronizálás KÜLÖN engedélyezést igényel — adatvédelmi ígéretünk

A szinkronizálás engedélyezése a `radar_settings.opt_in` mezőben van tárolva (`src/lib/db/radar.ts`,
a `136_radar_cache_settings.sql` migrációban). A `syncRadar()` ellenőrzi a jelzőt és a hozzájárulást, mielőtt kapcsolatba lépne a feed szolgáltatásával:

```
Jelző kikapcsolva → { status: "disabled" }   — nincs hálózati hívás
Opt-in false      → { status: "opt_out" }    — nincs hálózati hívás
```

Az engedélyezés előtt az ütemező tétlen marad, a katalógus a kiadási alapállapotot szolgálja ki, a feedolvasók pedig visszatartják a gyorsítótárazott adatokat és metaadatokat.

Ha a jelző és az opt-in is be van kapcsolva, a kiszolgálóoldali szinkronizálás HTTPS-en keresztül letölti a közzétett Radar-feedeket. A katalóguskérés a `x-omniroute-radar-schema: 2` fejlécet használja. A saját üzemeltetők külön aláírt v1-artefaktumot tehetnek közzé azoknak az ügyfeleknek, amelyek nem küldik a séma fejlécét.

A feed szolgáltatása látja a forrás IP-címét. Ha engedélyezi a [csillagfeloldást](#star-unlock), az OmniRoute csak a csillag ellenőrzéséhez küldi el a GitHub-tokent a Radarnak. A tárolt passzt, amely tartalmazza a GitHub-felhasználói azonosítóját és bejelentkezési nevét, minden katalógus-, promóció-, ajánlat- vagy Intel-szinkronizálással elküldi. Az állapot- és ajánláskérések nem tartalmaznak passt.

A Radar szinkronizálása soha nem küld promptokat, válaszokat, beszélgetéseket, szolgáltatói hitelesítő adatokat, modellforgalmat, üzemidőt, késleltetést vagy helyi szolgáltatói konfigurációt. Az OmniRoute minden feedválaszt ellenőriz, mielőtt a hasznos tartalmát gyorsítótárazná. Lásd: [Biztonsági modell](#security-model).

Az ütemező nagyjából naponta egyszer ellenőrzi a katalógust, a régi ajánlatokat és az Intelt. Ezeknél a feedeknél egy egyező verzió a gyorsítótárazott hasznos tartalom lecserélése nélkül is megújíthatja a `fetchedAt` értékét. Az ajánlások és a promóciók frissességi időablaka hat óra. Az ajánlások olvasáskor is frissíthetők.

A szinkronizálás kikapcsolása törli az aláírt feedgyorsítótárakat, a csillagpaszt és a GitHub-tokent. A helyi modellfelülírások megmaradnak.

---

## A bekapcsolás előtt megjelenő hozzáférési és biztonsági szabályok

Az inaktív vezérlőpult a bekapcsolás gombja előtt megjeleníti a szinkronizálási hozzáférési és adatvédelmi szabályokat. A feedkiszolgáló hozzáférési szabályairól lásd a [Csillag feloldása](#star-unlock) részt. A befejezési dátummal rendelkező promóciók a feedben szereplő időpontban járnak le.

---

## Aktiválás és irányított beállítás elejétől a végéig

1. Nyissa meg a `/dashboard/radar` oldalt, és válassza a **Katalógus frissítve tartása** lehetőséget, vagy fogadja el
   az élő frissítéseket a `/dashboard/free-tiers` oldalon. Mindkét művelet a hozzájárulást a következővel menti:
   `POST /api/radar/settings` és `{ optIn: true }`.
2. Hagyja, hogy az oldal szinkronizálja a katalógust, vagy válassza a **Szinkronizálás most** lehetőséget, majd erősítse meg a megjelenített
   verziót és a lekérés időpontját. A hitelesített `GET /api/radar/status` megjeleníti az engedélyezést és az egyes hírcsatornák gyorsítótárának állapotát. A `POST /api/radar/sync-all` az összes hírcsatorna frissítésére használható.
3. Nyissa meg a `/dashboard/radar/setup?provider=<provider>` oldalt, és kövesse a szolgáltató beállítási útmutatóját. Mentse a kapcsolatot a Providers irányítópultján, térjen vissza a Radarhoz, majd válassza a **Kapcsolat tesztelése** lehetőséget.
4. Nyissa meg a `/dashboard/radar/combos` oldalt, miután kompatibilis szolgáltatói kapcsolatok váltak aktívvá.
   Tekintse át a javasolt családot, és hozzon létre egy kombinációt.
5. Töltse újra a Radart és a beállítási oldalt annak megerősítéséhez, hogy az engedélyezés, a gyorsítótárazott katalógus és
   a szolgáltatói kapcsolat megmaradt.

## Privát adminpanel-hivatkozás

A `RADAR_ADMIN_URL` opcionálisan közvetlenül a felhasználó által látható Radar-elem után adja hozzá a **Radar Admin ↗** hivatkozást a Költségek oldalsávszakaszához. Szándékosan nincs alapértelmezett értéke: ha a változó nincs beállítva vagy érvénytelen, a statikus oldalsáv, a parancspaletta és az oldalsáv testreszabási képernyője nem tartalmaz adminisztrációs elemet és privát URL-t sem.

Az érték kiszolgálóoldalon kerül feloldásra, és a management-hitelesítéssel rendelkező `GET /api/settings` válaszban csak hitelesített irányítópult-munkamenethez, illetve helyi, bejelentkezés nélküli rendszerindítás során a megbízható loopback-tulajdonoshoz kerül továbbításra. A CLI-, belső szolgáltatás- és manage-hatókörű API-kulcsos hitelesítés nem kapja meg. A böngésző az értéket a külső hivatkozás létrehozása előtt ismét ellenőrzi; a hivatkozás `noopener noreferrer` attribútummal nyílik meg.

Használjon hitelesítő adatok nélküli HTTPS-alagút- vagy tailnet-URL-t. A sima HTTP csak loopback SSH-továbbításhoz fogadható el, például: `http://127.0.0.1:9351`; más sémák, a beágyazott hitelesítő adatok, a hibás URL-ek és a távoli HTTP-célpontok biztonságosan elutasításra kerülnek, a navigáció pedig inaktív marad.

---

## Biztonsági modell

### Ed25519-aláírás a pontos bájtok felett

A feed hasznos adatai Ed25519-dal vannak aláírva. A `verifyFeedBytes()`
(`src/lib/radar/verify.ts`) a vezetéken fogadott **pontos válasz bájtjai** felett
ellenőrzi az aláírást — a hasznos adatokat az ellenőrzés előtt soha nem szerializálja újra, így
a bájtonkénti újrakódolás nem érvénytelenítheti vagy kerülheti meg észrevétlenül az
aláírás-ellenőrzést. Az ellenőrzés sikertelensége (`invalid_signature`) megszakítja a szinkronizálást,
mielőtt a hasznos adatokat feldolgozná vagy gyorsítótárazná.

### Rögzített nyilvános kulcs + rotáció

Az ellenőrzéshez használt nyilvános kulcsok a következő helyen vannak rögzítve: `src/lib/radar/pinnedKeys.ts`
(`PINNED_FEED_PUBLIC_KEYS`). A jelenleg aláíró kulcs áll elöl, és egy offline tartalékkulcs
már mögötte rögzítve van, így a rotáció nem vár klienskiadásra. Egy feed akkor
ellenőrizhető, ha bármelyik rögzített kulcs elfogadja az aláírását. Rotációkor az új aláíró kulcs
kerül előre, a régi pedig addig marad, amíg minden gyorsítótárazott feedet újra nem írtak alá.
A `RADAR_FEED_PUBKEY` a teljes tömböt lecseréli, így egy fork nem örökli a tartalékkulcsot.

### Forkbarát környezeti változó-felülbírálások

Két környezeti változóval a forkok és az önálló üzemeltetők a kliens alapértelmezett OmniRoute-szolgáltatás
helyett a saját feedjükre irányíthatják a klienst — lásd alább:
[How to self-host a feed](#how-to-self-host-a-feed):

| Változó             | Cél                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Felülbírálja a feed alap-URL-jét (alapértelmezés: `https://radar.omniroute.online`).                                      |
| `RADAR_FEED_PUBKEY` | Felülbírálja a rögzített nyilvános kulcsot (base64-DER SPKI vagy PEM), és a beépített tömböt erre az egy kulcsra cseréli. |

### Verzió alsó korlátja

A `syncRadar()` elutasítja a letöltött feedet, ha annak `version` értéke nem szigorúan újabb az
aktuálisan gyorsítótárazott verziónál (`compareVersions()`, pontokkal tagolt `YYYY.MM.DD.n` összehasonlítás) —
`{ status: "stale" }`. Ez megakadályozza, hogy egy kompromittált vagy hibásan konfigurált feedvégpont
egy régebbi, eltérő módon aláírt hasznos adatra állítsa vissza a klienst.

### Két dátum, és miért marad meg mindkettő

A gyorsítótárazott feed két különböző dátumot tartalmaz, és összekeverésük éppen az oka annak,
hogy mindkettőt megőrizzük:

| Mező          | Innen származik       | Mire ad választ                                              |
| ------------- | --------------------- | ------------------------------------------------------------ |
| `generatedAt` | az aláírt feed törzse | milyen régi az **adat**                                      |
| `fetchedAt`   | a telepítés órája     | mikor erősítette meg utoljára ez a telepítés a gyorsítótárat |

A néhány perce lekért feed hetek óta érvényes adatokat is tartalmazhat, ezért a
`fetchedAt` önmagában nem árulja el az üzemeltetőnek, hogy a ráhelyezett overlay frissebb-e, mint
az alap, amelyen nyugszik. Mindkettő megmarad a `radar_feed_cache` táblában, a
`getRadarCatalog().meta` visszaadja őket, a `GET /api/radar/status` pedig külön-külön jelenti őket.
Egy olyan sor, amelyet a `generated_at` oszlop létezése előtt (a 163-as migrációban)
gyorsítótáraztak, `null` értékként olvasódik vissza — az ismeretlen marad ismeretlen, nem
veszi kölcsön a lekérés idejét. A `radar_referrals_cache` a 142-es migráció óta saját `generated_at`
mezőt tart fenn.

A fent leírt verzió-alsókorlát a `version` értéket hasonlítja össze, nem egyik dátumot sem.

A vezérlőpult a `Last fetched` értéket jeleníti meg. Az ajánlatok és az Intel gyorsítótárai csak a
`fetchedAt` értéket tárolják, ezért a `GET /api/radar/status` válaszában szereplő bejegyzéseikből
hiányzik a `generatedAt`.

### Sémavalidáció

A letöltött bájtokat a rendszer az aláírás ellenőrzése **után** elemzi és validálja a
`RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, egy Zod-séma) alapján. A séma eltérése
`{ status: "invalid_schema" }` eredményt ad, és a gyorsítótár érintetlen marad. A gyorsítótárazott
hasznos adatokat minden olvasáskor (`getRadarCatalog()`) védekező módon újra validálja a rendszer —
egy sérült vagy kézzel szerkesztett gyorsítótár-sor esetén az alapértékre áll vissza ahelyett, hogy
kiszolgálná azt.

### Válaszméret-korlát (10 MB)

A `syncRadar()` **10 MB-os kemény korlátot** érvényesít a feed válasz törzsére — az aláírt
feed egy KB méretű JSON-dokumentum, ezért minden, ami ezt meghaladja, hibásan konfigurált vagy
rosszindulatú `RADAR_FEED_URL`-re (vagy hulladékot kiszolgáló upstreamre) utal, nem pedig
legitim katalógusra. Az érvényesítés két rétegű:

1. A `Content-Length` előzetes ellenőrzése teljesen kihagyja a törzs olvasását, ha
   a fejléc már a korlátnál nagyobb értéket jelez.
2. Az olvasás közbeni folyamatos összegző ellenőrzés akkor is érvényesíti a korlátot, ha
   a `Content-Length` hiányzik, vagy a tényleges méretnél kisebb értéket ad meg — a fejlécet
   soha nem bízza a rendszer önmagában. Az összegyűjtött részek összefűzése megőrzi az
   Ed25519-aláírás későbbi ellenőrzéséhez szükséges pontos bájtokat.

A korlát túllépése `{ status: "too_large" }` eredményt ad, és érintetlenül hagyja a gyorsítótárat,
ugyanazt a nem romboló mintát követve, mint minden más szinkronizálási hiba
(`invalid_signature`, `invalid_schema`, `stale`).

---

## Rétegek: `community` és `live`

A katalógusséma elfogadja a `community` és a `live` értéket. A régebbi feedek továbbra is kiszolgálhatnak egy
`community` pillanatképet. Ha a csillag-ellenőrzés aktív, a live feedhez intézett kéréshez érvényes pass szükséges. Ha a szolgáltatás érvényes pass hiánya miatt elutasítja a kérést,
a szinkronizálás `star_required` értéket adhat vissza, és megtarthatja a meglévő gyorsítótárat.

### Így olvassa be az OmniRoute a kiszolgált réteget

A `syncRadar()` a `community` vagy `live` értéket az
`x-omniroute-feed-tier` válaszfejlécből fogadja el. Ha a fejléc hiányzik vagy érvénytelen, az aláírt törzs
`tier` mezőjét használja. Az OmniRoute gyorsítótárazza a feloldott értéket, és megjeleníti az irányítópulton.

## Csillag feloldása

A feed `GET /health` végpontja `starGate` értéket jelent `mode` (`off` vagy `enforce`) és
`enforceAfter` (időbélyeg vagy `null`) mezőkkel. A kapu jelenleg `off` állapotú. A hozzáférés
csak akkor változik, amikor a feed szervere a `mode` értékét `enforce` értékre állítja, és az
`enforceAfter` időbélyeg elérkezett. Ha az `enforceAfter` értéke `null`, a kényszerítés azonnal
elkezdődik.

A kényszerítés kezdetétől az élő katalógusfrissítésekhez, promóciókhoz, ajánlatokhoz és az Intelhez
csillagra van szükség az [OmniRoute GitHub-tárolóján](https://github.com/cheaper-inference/OmniRoute).
A nyilvános oldalak, a katalógus összesített adatai és módszertana, a hivatkozások, valamint a feed
állapota csillag nélkül is elérhetők. A kiadási katalógus szintén elérhető marad. Az útválasztás,
a `/v1/models` és az `auto` a kiadási katalógust használják.

### Engedélyezés és ellenőrzés

1. Válassza az **Unlock with GitHub** lehetőséget a Radar vagy a Free Tiers irányítópultján, amikor
   megjelenik a feloldókártya. Terminálban futtassa az `omniroute radar star` parancsot.
2. Adja meg a megjelenő kódot a [github.com/login/device](https://github.com/login/device) oldalon,
   majd engedélyezze az eszközt. A GitHub-eszközfolyamat nem kér OAuth-hatóköröket.
3. Az OmniRoute elküldi a tokent a Radar feed szerverének. A Radar ellenőrzi a csillagot, majd
   aláírt belépőt küld vissza. Az irányítópult újrapróbálja a szinkronizálást, amikor az ellenőrzés
   sikeres, és a szinkronizálás engedélyezve van. Ha a Radar nem találja a csillagot, csillagozza a
   tárolót, majd válassza az **Check again** lehetőséget, vagy használja a `--recheck` kapcsolót a
   tárolt token újbóli felhasználásához.

Az OmniRoute a `POST https://github.com/login/device/code` kéréssel kéri le a kódot, majd a
`POST https://github.com/login/oauth/access_token` kéréssel kérdezi le a tokent. A Radar a
tároló csillagának ellenőrzését a feed szerverén végzi. A szinkronizálás során az OmniRoute
megpróbálja megújítani a belépőt a lejárathoz közeledve, illetve azt követően, hogy a feed
lejártként jelenti.

### Tárolás és eltávolítás

Az OmniRoute a belépőt, a GitHub-tokent, a bejelentkezési nevet és a belépő lejárati idejét a helyi
SQLite `radar_settings` táblában tárolja. A belépőt és a tokent nyugalmi állapotban titkosítja, ha
a `STORAGE_ENCRYPTION_KEY` be van állítva. Ennek a kulcsnak a hiányában egyszerű szövegként tárolja
őket. A feed szervere nem tárolja tartósan a tokent vagy a belépőt.

Az engedélyezés eltávolításához futtassa az `omniroute radar star --forget` parancsot, vagy küldjön
hitelesített `DELETE /api/radar/star` kérést az irányítópultnak. Mindkettő törli a tárolt belépőt és
tokent, valamint a bejelentkezési nevet és a belépő lejárati idejét. A Radar szinkronizálásának
kikapcsolása szintén törli ezeket.

### CLI-beállítások

| Beállítás   | Működés                                                                    |
| ----------- | -------------------------------------------------------------------------- |
| `--status`  | Megjeleníti a jelenlegi feloldási állapotot.                               |
| `--forget`  | Törli a helyi engedélyezést.                                               |
| `--recheck` | Újra ellenőrzi a csillagot a tárolt tokennel.                              |
| `--json`    | Az eredményt JSON formátumban írja ki. Az eszközpromptot a stderrre küldi. |

Meghívásonként használja a `--status`, `--forget` vagy `--recheck` egyikét. A `--json` bármelyikkel
kombinálható.

### Helyi irányítópult-útvonalak

Ezek az útvonalak hitelesítést és engedélyezett `RADAR_ENABLED` jelzőt igényelnek.

| Metódus  | Útvonal                   | Működés                                                               |
| -------- | ------------------------- | --------------------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Elindítja az eszközengedélyezést, és visszaadja a felhasználói kódot. |
| `POST`   | `/api/radar/star/poll`    | Lekérdezi az engedélyezést, és ellenőrzi a csillagot.                 |
| `POST`   | `/api/radar/star/recheck` | A mentett token használatával ellenőrzi a csillagot.                  |
| `DELETE` | `/api/radar/star`         | Törli a mentett engedélyezést.                                        |

---

## Olvasáskori átfedés egyesítési szabályai

Az `applyFeed()` (`src/lib/radar/applyFeed.ts`) a gyorsítótárazott feedet **a**
statikus alapállapotra egyesíti **olvasáskor**, a `getRadarCatalog()` belsejében. Az alapállapot tömbje
(`FREE_MODEL_BUDGETS`) soha nem módosul — minden híváskor frissen számított
`MergedEntry[]` jön létre.

Négy szabály, elsőbbségi sorrendben:

1. **A feed soha nem ír felül helyi felülbírálást.** Mezőnként: ha az operátor
   testreszabott egy mezőt egy bejegyzésen (a `localOverrides` leképezésben, `provider:modelId`
   kulccsal), akkor a feed adott mezőhöz tartozó értéke kimarad — az operátor értéke győz.
2. **Az `enabled: false` letiltja a bejegyzést, eredetmegjelöléssel.** Ha egy feedbejegyzés
   kikapcsol egy bejegyzést, akkor az egyesített eredményen beállítja az `enabled: false` és
   `disabledBy: "radar"` értékeket, így a felhasználói felület meg tudja indokolni, _miért_
   vált egy bejegyzés elérhetőből letiltottá.
3. **A felhasználó által hozzáadott, a feedben nem szereplő bejegyzés változatlanul megmarad.**
   Azok a bejegyzések, amelyek csak az alapállapotban léteznek (vagy helyileg lettek hozzáadva),
   és nincs hozzájuk tartozó feedbejegyzés, változatlanul továbbhaladnak.
4. **Egy sírkővel megjelölt bejegyzés soha nem állítható vissza automatikusan.** Ha az operátor
   kifejezetten törölt egy bejegyzést (a `tombstones` halmazban), akkor a feed egy későbbi
   verzióban ugyanazon `provider:modelId` újbóli hozzáadásával sem hozza azt vissza.

A szerkeszthető mezők és a sírkövek a
`radar_local_model_state` tárolóban maradnak fenn (migráció: `153_radar_local_model_state.sql`). A nyilvános DB-
adapter (`src/lib/db/radar.ts`) ezeket a sorokat alakítja át az `applyFeed()` által használt
`localOverrides` leképezéssé és `tombstones` halmazzá; az éles `getRadarCatalog()` ezt az állapotot
a jelző, a gyorsítótár és a séma ellenőrzésének sikeres teljesülése után tölti be. Az operátor csak a
`displayName` és az `enabled` mezőt szerkesztheti. A szolgáltató/modell identitása, a feed eredete,
a kvóta, a képességek, az ÁSZF és a beállítási adatok ezen a felületen keresztül nem írhatók.

Az irányítópult négy helyi műveletet biztosít:

- **Szerkesztés** módosítja a helyi megjelenítési nevet és az engedélyezési állapotot.
- **Helyi módosítások visszaállítása** törli mindkét szerkeszthető mezőt a sírkő módosítása nélkül.
- **Elrejtés** létrehoz egy sírkövet, így a feed későbbi frissítései nem hozhatják újra létre a sort.
- **Visszaállítás** eltávolítja a sírkövet; minden külön mentett felülbírálás továbbra is érvényben marad.

A feed `enabled: false` értéke biztonsági kivétel marad: elsőbbséget élvez az elavult helyi
`enabled: true` értékkel szemben, letiltva tartja az egyesített bejegyzést, és rögzíti a
`disabledBy: "radar"` értéket.

A katalóguskiadványok a `schemaVersion: 2` értéket használják. A `contextWindow`, valamint a `tools`, `vision` és
`thinking` mezők mindegyike egymástól függetlenül `number | null` / `boolean | null`: a `null` azt jelenti,
hogy ismeretlen, míg a `false` azt jelenti, hogy egy D16 által megerősített hivatalos szolgáltatói forrás
kifejezetten azt állítja, hogy a képesség hiányzik. A belső OmniRoute-nyilvántartás/modellspecifikáció jelzői
soha nem válnak közvetlenül feedtényekké. A kliens továbbra is elfogadja a v1 pillanatképeket; mivel a régi
összeállító a `false` értéket a hiány helyőrzőjeként használta, a v1 `false` ismeretlenre normalizálódik, míg
a v1 `true` továbbra is tényként kezelendő. Az ismeretlen sémaverziók biztonságosan elutasításra kerülnek,
és az utolsó érvényes gyorsítótár elérhető marad. Minden nem null kontextussal/képességgel rendelkező v2
modellnek hitelesítő adatok nélkül elérhető HTTPS `metadataEvidenceUrls[]` értéket kell tartalmaznia;
ellenkező esetben a sémaellenőrzés sikertelen, és a gyorsítótár nem cserélődik le. A katalógustábla mindhárom
állapotot `✓`, `✕` és `?` formában jeleníti meg.

### Vezetett kombinációk és MCP-hozzáférés

A megerősített `familyId` értékek megmaradnak az olvasáskori átfedés során, és a tiszta
`buildRadarComboSuggestions()` modult (`src/lib/radar/comboSuggestions.ts`) vezérlik. Egy család csak akkor
kap javaslatot, ha legalább két különböző szolgáltató rendelkezik aktív kapcsolattal, és pontosan a gondozott
modellazonosítót teszi elérhetővé. A letiltott modellek, inaktív szolgáltatók, hiányzó modellazonosítók,
egyetlen elemből álló családok, valamint a nem egyértelmű alias-/előtag-egyezések biztonságosan elutasításra
kerülnek. A javaslatok a meglévő `priority` stratégiát használják, a legnagyobb ismétlődő havi költségkeretet
sorolva előre; a felhasználói felület kizárólag a `POST /api/combos` útvonalon keresztül hozza létre őket.

A vezetett felhasználói felület a `/dashboard/radar/combos` útvonalon található. Kizárólag a helyi
`GET /api/radar/catalog` és `GET /api/combos/builder/options` végpontokat olvassa. Soha nem indít Radar-
szinkronizálást, nem olvassa a szolgáltatói hitelesítő adatokat, és nem ír közvetlenül a kombinációs
adatbázisba.

Az MCP-kliensek ugyanazt a helyi vetületet olvashatják az `omniroute_radar_catalog` (`read:radar`)
használatával. Az opcionális `provider`, `familyId` és `enabledOnly` szűrők kiértékelése egyetlen helyi
`GET /api/radar/catalog` olvasás után történik. Zárt kimenete tartalmazza a katalógus metaadatait, valamint
a szolgáltatót/modellt, a megjelenítési nevet, a `familyId` értéket, a kvótát, a képességeket, az engedélyezési
állapotot, az eredetet és a `disabledBy` értéket; a beállítási URL-ek, lépések, kapcsolatok, e-mail-címek,
kulcsok és ajánlási adatok soha nem kerülnek visszaadásra. Ez az eszköz csak olvasható, és soha nem hívja meg
az `/api/radar/sync` útvonalat.
Ha a gyorsítótárazott feed régebbi a telepített katalógusnál, a `meta.olderThanRelease` értéke `true`, és
az eszköz a telepített katalógus modelljeit adja vissza a helyi felülbírálások és sírkövek alkalmazásával.

### Eredetjelölők

Minden egyesített bejegyzés tartalmaz egy `origin` mezőt, amelyet a felhasználói felület jelvényként jelenít meg:

- `"baseline"` — változatlanul a statikus kiadási katalógusból származik.
- `"radar"` — egy vagy több mezőt a feed frissített.
- `"local"` — az operátor legalább egy helyi felülbírálást alkalmazott ezen a bejegyzésen (az 1. szabály
  szerint a helyi felülbírálások mindig elsőbbséget élveznek a feeddel szemben, függetlenül attól, hogy mit
  mond a feed).

---

## Helyi felületek — soha nem feed-proxy

Az alábbi helyi Radar-útvonalcsaládok szolgálják ki a felületet a `src/app/api/radar/` alatt:

| Route                                 | Method | Purpose                                                                                                                                                                 |
| ------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | A helyi gyorsítótárból visszaadja az egyesített katalógust (`getRadarCatalog()`).                                                                                       |
| `/api/radar/sync`                     | POST   | Kiszolgálóoldalon elindítja a `syncRadar()` függvényt; visszaadja az eredményül kapott állapotot.                                                                       |
| `/api/radar/settings`                 | GET    | Visszaadja ezt: `{ optIn }`.                                                                                                                                            |
| `/api/radar/settings`                 | POST   | Beállítja a feliratkozást ebből: `{ optIn: boolean }`.                                                                                                                  |
| `/api/radar/referrals`                | GET    | A helyi gyorsítótárból visszaadja ezt: `{ fixed, campaigns, tier }` — lásd alább: [Ajánlói linkek](#referral-links-free-credits).                                       |
| `/api/radar/promotions`               | GET    | Visszaadja ezt: `{ promotions, meta }` a helyi promóciós gyorsítótárból.                                                                                                |
| `/api/radar/promotions/sync`          | POST   | Feliratkozás esetén kiszolgálóoldalon futtatja a `syncRadarPromotions()` függvényt.                                                                                     |
| `/api/radar/promotions/{id}/feedback` | POST   | Névtelen `works` vagy `ended` szavazatot küld be, ha a Radar-szinkronizálás engedélyezve van.                                                                           |
| `/api/radar/offers`                   | GET    | Az örökölt ajánlati gyorsítótár aktív bejegyzéseit adja vissza.                                                                                                         |
| `/api/radar/offers/sync`              | POST   | Feliratkozás esetén kiszolgálóoldalon futtatja a `syncRadarOffers()` függvényt.                                                                                         |
| `/api/radar/intel`                    | GET    | Visszaadja az ellenőrzött helyi Intelt és annak gyorsítótár-metaadatait.                                                                                                |
| `/api/radar/intel/sync`               | POST   | Feliratkozás esetén kiszolgálóoldalon elindítja a `syncRadarIntel()` függvényt.                                                                                         |
| `/api/radar/status`                   | GET    | Titkok nélkül visszaadja a katalógus, az ajánlások, az ajánlatok és az Intel csak olvasható helyi beállítás- és gyorsítótár-állapotát.                                  |
| `/api/radar/sync-all`                 | POST   | Kiszolgálóoldali szinkronizálást futtat a katalógushoz, az ajánlásokhoz, az örökölt ajánlatokhoz, a promóciókhoz és az Intelhez. Minden feedhez visszaad egy állapotot. |
| `/api/radar/local-model-state`        | GET    | Felsorolja a szerkesztési/visszaállítási vezérlőkhöz mentett felülírásokat és törlési jelöléseket.                                                                      |
| `/api/radar/local-model-state`        | PATCH  | Beállítja vagy törli az ellenőrzött `displayName`/`enabled` felülírási mezőket.                                                                                         |
| `/api/radar/local-model-state`        | PUT    | Létrehoz vagy eltávolít egy törlési jelölést ezzel: `{ provider, modelId, tombstoned }`.                                                                                |
| `/api/radar/local-model-state`        | DELETE | Törli a szerkeszthető felülírási mezőket, miközben megőrzi az esetleges törlési jelölést.                                                                               |

A böngésző a helyi OmniRoute-kiszolgálóval kommunikál. A feedek letöltése kiszolgálóoldalon fut a következő fájlokban:
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` és
`intelSync.ts`.

Minden Radar-végpont `404` választ ad, ha a `RADAR_ENABLED` ki van kapcsolva (lásd fent a
[jelzőt](#flag-radar_enabled-default-off)), és a repozitórium egészére érvényes hibatisztítási szabály
(`docs/security/ERROR_SANITIZATION.md`) szerint a `buildErrorBody()`/`sanitizeErrorMessage()` függvényeken
keresztül kezeli a válaszokat.

### Hitelesítés

Minden Radar-végpont hitelesítést igényel az `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) használatával — ez lehet egy irányítópult-munkamenet cookie-ja vagy egy kezelésre korlátozott hatókörű
API-kulcs; ugyanaz az ellenőrzés védi a `/api/settings/*` többi részét is. A jelző kikapcsolását ellenőrző `404`
vizsgálat mindig **a hitelesítés ellenőrzése előtt** fut le, így egy `RADAR_ENABLED`
értékét kikapcsolva tartalmazó telepítés bájtszinten azonos marad (nincs hitelesítési kérés
csak azért, hogy kiderüljön: a felület nem létezik); ha a jelző be van kapcsolva,
egy nem hitelesített kérés `401` választ kap, még bármilyen adatbázis-olvasás vagy -írás előtt.

A `GET /api/free-tier/summary` szolgáltatja az irányítópult által használt ingyenes csomagszintű katalógust.
Egy aktuális Radar-réteg minden hívó számára elérhető. Ha az aktuális réteg nem érhető el, a kiadási katalógus szolgál
tartalékként.
A meglévő összesítések és a `perModel` figyelembe veszik a `?excludeTosAvoid=1` paramétert. A példány használati adatai
és a fennmaradó tokenek csak hitelesítéssel érhetők el.

- A `source` tartalmazza a katalógus `kind` értékét (`release` vagy `radar`), a
  `version`, a `generatedAt` és a `servedAt` értékét UTC szerint. Kiadás esetén a
  `version` értéke `null`, a `generatedAt` pedig a kiadási katalógus összeállításának dátuma.
- A `realTokens` az elszámolásra jogosult, ismétlődő tokeneket számolja, minden megosztott kvótát
  egyszer számítva, a ToS-`avoid` bejegyzések kizárásával. A `socialGatedTokens` a közösségi
  kapuk mögötti külön összeget jelenti. Mindkettő a kiszolgált katalógust használja, és a lekérdezési
  szűrőtől függetlenül alkalmazza a nyilvános kiemelt szabályokat.
- A `rowSum` tartalmazza a `row-sum-v1` metódust, a `liveTokens`, a `retiredTokens`,
  a `totalTokens` és a `retiredShare` értékét. Az ismétlődő kvótákat soronként adja össze,
  beleértve a jogosult, lejárt ajánlatokat is. A `rowSumSource` az adatfolyamot vagy a kiadási
  számítást azonosítja. Hiányzó vagy nem támogatott adatfolyam-metódus esetén a kiadási számítást
  használja. Az ügyfelek csak akkor jelenítsék meg a sorösszeget a `realTokens` mellett, ha a
  `rowSumSource` megegyezik a `source.kind` értékével.
- A `priceReference` értéke `{ yearlyUsd, lifetimeUsd, checkedAt }`, amikor a kiszolgált Radar
  adatfolyam érvényes referenciaértéket tartalmaz. Egyébként `null`. A `checkedAt` formátuma:
  `YYYY-MM-DD`.
- Minden `perModel` sor tartalmazza az `inRelease` értéket a kiadott ingyenesmodell-katalógusban
  való tagság jelzésére, valamint a `routable` értéket a helyi nyilvántartásban való szolgáltatói
  tagság jelzésére.
- Az `activePromotions` a helyi promóciós gyorsítótárból származó `{ tokens, count, nextExpiry, asOf }`
  értékeket jelenti. `null`, ha a Radar le van tiltva, vagy a gyorsítótár nem érhető el.
  A jogosultsági szabályokat a [Promóciók](#promotions) rész sorolja fel.

### Promóciós ajánlat beküldése

Használd a [Radar promóciós ajánlati űrlapját a GitHubon](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml),
hogy tájékoztass minket egy szolgáltatói ajánlatról. Add meg a szolgáltató nevét, az ajánlat saját
webhelyén található hivatkozását, valamint azt, hogy mit tartalmaz az ajánlat. Ha a szolgáltatónak
nincs külön ajánlati oldala, hivatkozz a kezdőlapjára, és a részletekben írd le, hol találkoztál
az ajánlattal.

Ha ismered, add meg a lejárati dátumot, azt, hogy hol láttad az ajánlatot, valamint egy külön
forráshivatkozást is, ha rendelkezel vele. Erősítsd meg mindkét megerősítést. A jutalom jelölőnégyzete
nem kötelező.
A partnerhivatkozás és a partnerprogram feltételeinek mezője egyaránt opcionális és nyilvános.

Minden ajánlati leadet egy személy ellenőriz, mielőtt bármilyen ajánlat közzétételre kerül.

### Az ajánlatklub szabályzata

1. Egy bejegyzés lead, nem bizonyíték. Minden ajánlatot ellenőrzünk, mielőtt felkerül a listára. Ha a
   szolgáltató saját webhelyén megtaláljuk, „Ellenőrizve” jelvényt és az ellenőrzés dátumát kapja.
   Ha ott nem találjuk meg, akkor is felkerülhet a listára, de nem ellenőrzöttként megjelölve.
2. Mi kerülhet be: regisztrációs jóváírások, ismétlődő jóváírások, időkorlátozott promóciók, korlátozott
   ideig ingyenes modellek, a szolgáltató hivatalos partnerprogramjából származó bónuszok, valamint
   az általunk kialkudott ajánlatok.
3. Mi nem kerülhet be soha: harmadik féltől származó kódok, megosztott kulcsok, rövidített
   hivatkozások, a szolgáltató domainjén kívüli hivatkozások, többfiókos trükkök, számlázási
   kiskapuk, „csatlakoztasd a tárcádat” típusú ajánlatok és minden olyan megoldás, amelyhez
   harmadik féltől származó szoftver szükséges. Csak valódi ajánlatok. Nincsenek trükkök.
4. Egyes hivatkozások partnerhivatkozások. A legtöbb a miénk. Ha olyan ajánlatot javasolsz, amelyet
   jóváhagyunk, és mellékeled a saját partnerhivatkozásodat, akkor 7 napig a te hivatkozásod jelenik
   meg az ajánlatnál, feltéve, hogy a program feltételei engedélyezik a nyilvános közzétételt. Ezt
   követően az ajánlat visszakerül a mi hivatkozásunkhoz vagy a hivatalos oldalhoz. Minden
   partnerhivatkozásnál a gomb mellett szerepel a „Partnerhivatkozás” felirat, mellette pedig a
   hivatalos hivatkozás. Csak olyan partnerprogramokat listázunk, amelyek feltételei engedélyezik
   a nyilvános közzétételt.
5. A promóciók nem módosítják az ingyenes tokenekre vonatkozó számainkat. Amíg egy promóció aktív,
   címkézett kiegészítésként jelenik meg a hivatalos szám fölött, és eltűnik, amikor a promóció
   véget ér. Csak a szolgáltató által tokenekben megadott promóciók számítanak bele ebbe a
   kiegészítésbe. A dollárban megadott jóváírások dollárban maradnak.
6. A robotok csak ajánlatokat keresnek. Minden egyes ajánlatot egy személy hagy jóvá. Egy robot csak
   akkor távolít el egy ajánlatot, ha az lejár, vagy ha az általunk ellenőrzött oldal egymás után
   kétszer nem érhető el.
7. Alapértelmezés szerint nem őrizzük meg annak a nevét, felhasználónevét vagy szövegét, aki egy
   leadet beküldött. Jutalmat szeretnél? Jelöld be a jelölőnégyzetet az ajánlati űrlapon, add meg
   a partnerhivatkozásodat, vagy tedd meg mindkettőt. Az első személy, aki érvényesnek bizonyuló
   ajánlatot küld be, jutalmat kap, amint az ajánlat élesedik. Az általad küldött partnerhivatkozás
   7 napig marad az ajánlatnál (lásd a 4. pontot), és a program által az azon keresztüli
   regisztrációkért fizetett összeg téged illet. Mindkét partnermező nyilvános, akárcsak az issue
   többi része.
8. Bárki megjelölhet egy ajánlatot „Működik” vagy „Lejárt” állapotúként. A számlálók megjelennek a
   kártyán, és minden alkalommal újraindulnak, amikor ismét ellenőrizzük az ajánlatot. Három vagy
   több „Lejárt” szavazat, amelyek száma meghaladja a „Működik” szavazatokét, az ajánlatot az
   ellenőrzési lista elejére helyezi, és hozzáadja az „Ellenőrzés alatt” megjegyzést. A szavazatok
   soha nem távolítanak el ajánlatot. Nem tároljuk, ki szavazott. A szavazat csak egy összekevert
   azonosítót őriz meg, a visszaélések elleni korlátozás pedig 10 percig tárolja az IP-címed
   összekevert formáját.

## Promóciók

Nyissa meg a **Promóciók** részt a Radarban a `GET /v1/promotions/latest`
végpontról származó, aláírt ajánlatok megtekintéséhez. Az irányítópult oldala a
`/dashboard/radar/offers`. Az oldal elrejti a bejegyzéseket a végidejük után,
és megjeleníti a kezdési és befejezési dátumokat, ha az adatfolyam biztosítja ezeket.

Minden kártya felsorolja a feltételeket, beleértve az olyan korlátozásokat is, mint
a kötelező kártya vagy telefonszám. A csak egy szolgáltató eszközén belül elérhető
ajánlatokon a **Csak az eszközön belül** jelvény látható.
A kártyák a `verified` alapján a **Szolgáltató oldalán ellenőrizve** vagy a
**Nincs ellenőrizve** szöveget jelenítik meg. Az ellenőrzés dátuma külön jelenik meg
az **Ellenőrizve a szolgáltató oldalán ekkor:** vagy az
**Manuálisan ellenőrizve ekkor:** szöveg után, az ellenőrzés módjától függően.
A dollárban megadott kreditek dollárban jelennek meg.
Ha egy kártya hivatkozói linket tartalmaz, a **Hivatkozói link** jelenik meg a
**Regisztráció** mellett. A **Hivatalos oldal (hivatkozó nélkül)** link ezzel
együtt látható.

A böngésző a `GET /api/radar/promotions` végpontot olvassa a helyi gyorsítótár
betöltéséhez. A frissítés a `POST /api/radar/promotions/sync` végponton keresztül
kérhető. A `syncRadarPromotions()` a felhasználói engedélyezést követően letölti az
adatfolyamot, és az adattartalom feldolgozása és gyorsítótárazása előtt ellenőrzi az
aláírást. Az óránként futó ütemező frissíti a promóciók gyorsítótárát, ha az legalább
hat órája elavult. Az azonos adatfolyamverzió frissíti a lekérés időpontját.
A sikertelen frissítés esetén a gyorsítótár továbbra is elérhető marad.

A `GET /api/free-tier/summary` végpont az aktív promóciókat külön számolja az
`activePromotions` értékben. Egy ajánlat akkor jogosult, ha már elkezdődött,
jövőbeli befejezési dátummal rendelkezik, API-tokeneket biztosít, és nincsenek
korlátozó feltételei. Az összegzés figyelembe veszi a napi, havi és egyszeri
tokenmennyiségeket. A napi mennyiségek esetén 30 nappal számol. Minden szolgáltatónál
az összegzés a legnagyobb jogosult mennyiséget veszi figyelembe. Mindkét ellenőrzési
állapot jogosultságot adhat. Az ismétlődő érték, a `rowSum` és a
`socialGatedTokens` a free-tier-katalógusból kerül kiszámításra.

---

## Radar-intelligencia, támogatói jelvény és CLI

Az intelligencia egy aláírt artefaktum a következő címen: `GET /v1/intel/latest`. A zárt `RadarIntelFeedSchema` csak a Radar tulajdonában lévő, a privát kurátor által megerősített összehasonlításokból származtatott ELO-rangsorokat, valamint az aláírt katalóguspillanatképekből származó, tényszerű katalóguskor-/darabszám-eltéréseket fogadja el. A módszertan a kezdeti 1000-es értéket és a K=32-t rögzíti. Üres rangsor akkor érvényes, ha egyetlen összehasonlítást sem erősítettek meg; a kliens soha nem állít elő ilyet.

A `syncRadarIntel()` a felhasználói engedélyezést követően letölti a nyilvános feedet, és sémaellenőrzés előtt Ed25519 segítségével ellenőrzi a válasz pontos bájtjait. Az újabb verzió lecseréli a helyi pillanatképet, az azonos verzió pedig csak a lekérés idejét frissíti. A felsőbb szintű `404` válasz értéke `{ status: "unpublished" }`, és törli az intelligencia-gyorsítótárat. Az egyéb HTTP-hibák megőrzik a gyorsítótárat. A Radar főoldala akkor jeleníti meg az intelligencia hivatkozását, ha a helyi állapot elérhető gyorsítótárat jelez. A `/dashboard/radar/intel` közvetlen megnyitásakor az üres állapot jelenik meg, ha nem áll rendelkezésre pillanatkép.

A `radar-supporter` jelvény a Radar korai támogatóit ismeri el. A már odaítélt jelvények továbbra is rögzítve maradnak. A Radar szinkronizálása többé nem osztja ki a jelvényt.

A CLI a következő parancsokat teszi elérhetővé: `omniroute radar status` és `omniroute radar sync`. Mindkettő a helyi OmniRoute API-val kommunikál. A `status` a `GET /api/radar/status` végpontot olvassa. A `sync` egyetlen `POST /api/radar/sync-all` kérést küld, és minden feed eredményét kiírja.

---

## Ajánlói linkek (ingyenes kreditek)

A Radar a különálló `GET /v1/referrals/latest` adatfolyamból, saját ütemezése szerint
szinkronizálja az ajánlói linkeket. Az adatfolyam GitHub-csillag nélkül is elérhető.

```ts
// A GET /v1/referrals/latest válaszának törzse (Ed25519-aláírással, ugyanazzal a rögzített
// kulccsal, mint a katalógus-adatfolyam):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — determinisztikus: az ajánlói linkek updatedAt
                                  // értékeinek maximuma, így két azonos kérés pontosan
                                  // ugyanazokat az aláírt bájtokat/aláírást eredményezi
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// A RadarReferralWithDisclosure a RadarReferral típust egészíti ki opcionális közzétételi mezőkkel.
```

A törzs nem tartalmaz `tier` mezőt. A kiszolgált szint forrása az
`x-omniroute-feed-tier` válaszfejléc
(`referralsSync.ts::syncRadarReferrals`); a hiányzó vagy fel nem ismert fejléc esetén
a rendszer a legkevesebb jogosultságot feltételező `"community"` szintre áll vissza.
A `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) a teljes törzset ellenőrzi. Mindkét lista a
`RadarReferralWithDisclosureSchema` sémát használja, amely a `RadarReferralSchema`
sémát az opcionális `officialUrl`, `userBenefit`, `projectBenefit` és `termsUrl`
mezőkkel egészíti ki. Az elemző figyelmen kívül hagyja a hibás opcionális mezőket,
és megtartja a bejegyzés többi részét. Minden ajánlói URL-nek HTTPS-t kell használnia.

A RÉGI, katalógusba ágyazott `referrals` mező a `RadarFeedSchema` sémában
(`feedSchema.ts`) megmarad a már gyorsítótárazott katalógus-adatfolyamokkal való
visszafelé kompatibilitás érdekében, de a `getRadarReferrals()` már nem olvassa —
lásd alább a [Hozzáférő](#accessor) szakaszt.

### Szinkronizálás

A `syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) az EGYETLEN modul, amely
az ajánlásokhoz hálózati hozzáférést használ, és pontosan tükrözi a `syncRadar()`
szerződését: kikapcsolt jelző → `disabled`; nincs engedélyezve → `opt_out`; letölti a
`${RADAR_FEED_URL}/v1/referrals/latest` erőforrást (ugyanazokkal a
`RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` forkfelülírásokkal, mint a katalógus), ellenőrzi
az Ed25519-aláírást a válasz pontos bájtsorozatán (`verifyFeedBytes`), ellenőrzi a
`RadarReferralsFeedSchema` sémának való megfelelést, majd gyorsítótárazza az eredményt
a `radar_referrals_cache` táblában (`142_radar_referrals_cache.sql` migráció) — ez a
tábla teljesen elkülönül a katalógus `radar_feed_cache` táblájától. A 10 MB-os
válaszkorlát és a `generatedAt` alsó korlátja elutasítja a gyorsítótárazott változatnál
régebbi beérkező adatfolyamot, ezzel védve egy korábbi aláírt összetevő
visszajátszása ellen. Azonos időbélyeg elfogadott: a kiszolgáló szándékosan ugyanazt
a determinisztikus `generatedAt` értéket adja a közösségi és az élő ajánlói
változatoknak, így az aláírt tartalom és a kiszolgált szint anélkül változhat, hogy az
alapul szolgáló linkkészlet módosulna. Soha nem dob kivételt — mindig állapotobjektumot
ad vissza; a hibák `reason` mezője soha nem tartalmaz veremkövetést.

Két trigger tartja frissen az ajánlások gyorsítótárát, mindkettő a katalógus saját
24 órás ütemezésétől függetlenül:

- **Szinkronizálás olvasáskor** — az engedélyezés után a `GET /api/radar/referrals`
  közvetlenül meghívja a `syncRadarReferrals()` függvényt a válasz kiszolgálása előtt,
  ha a gyorsítótár hiányzik, vagy legalább `REFERRALS_STALE_MS` ideje elavult (6 óra,
  `shouldSyncReferralsOnRead()`). Ez biztosítja, hogy a rögzített linkek a műszerfal
  következő betöltésekor már „mindig aktuálisak” legyenek, háttéridőzítőre való
  várakozás nélkül.
- **Ütemező oldalsó szinkronizálása** — a `radarSchedulerTick()` (`scheduler.ts`) a
  katalógushoz használt óránkénti ütemezésben, önállóan ellenőrzi az ajánlások
  elavultságát, és szükség esetén meghívja a `syncRadarReferrals()` függvényt. Ez attól
  függetlenül fut, hogy az adott ütemezési ciklusban esedékes volt-e maga a katalógus,
  és soha nem befolyásolja a `RadarTickResult` alakját (csak „best effort” jellegű
  mellékhatás, hiba esetén a hibát elnyeli).

### Hozzáférő

A `src/lib/radar/index.ts` két csak olvasható hozzáférőt exportál. Üres eredményeket
adnak vissza, ha a jelző ki van kapcsolva, a szinkronizáláshoz nincs hozzájárulás,
vagy a gyorsítótár hiányzik, illetve érvénytelen.

- A `getRadarReferrals()` a rögzített linkeket és kampányokat a
  `radar_referrals_cache` táblából olvassa, és a `RadarReferralsFeedSchema` sémával
  ellenőrzi őket. A `filterLiveCampaigns()` megtartja a befejezési dátum nélküli
  kampányokat, valamint azokat, amelyek `validUntil` értéke a jövőben van. A kampány
  a befejezési időpontjában kikerül a válaszból.
- A `getDefaultReferralFor(provider)` → az adott szolgáltatóhoz tartozó, `isDefault: true`
  értékű `fixed` ajánlás, vagy `null`. Csak a `fixed` listát vizsgálja — kampány soha
  nem használható a szolgáltató „alapértelmezett” linkjeként.

Annak tényleges szabályát, hogy „melyik ajánlás legyen egy szolgáltató alapértelmezett
ajánlása”, a `findDefaultReferral()` (`src/lib/radar/referrals.ts`) tartalmazza, amely
egy kis, tiszta függvény **DB-import nélkül** — biztonságosan importálható egy
`"use client"` komponensbe. A `getRadarReferrals`/`getDefaultReferralFor`
(az `index.ts` fájlban) behúzza az `@/lib/db/radar` modult, ezért csak szerveroldalon
marad; a szolgáltatói műszerfal közvetlenül a `referrals.ts` fájlt importálja az
`index.ts` helyett (lásd alább), hogy ne csomagolja a `better-sqlite3` csomagot a
böngészőbe.

### `GET /api/radar/referrals`

Pontosan ugyanazt az ellenőrzési sorrendet követi, mint minden más Radar-útvonal:
`RADAR_ENABLED` kikapcsolva → `404` (ezt ellenőrzi először, bájtszinten azonos
változatlanság); nincs hitelesítve → `401`; egyébként elavulás esetén olvasáskori
szinkronizálást indít (lásd fent), majd `200` választ ad
`{ fixed, campaigns, tier }` tartalommal — a `tier` közvetlenül a (lehetséges, hogy
éppen frissített) gyorsítótárrekordból származik, és kizárólag tájékoztató jellegű.
Soha nem proxizza közvetlenül az adatfolyam-kiszolgálót — az útvonal saját forrása nem
tartalmaz `fetch(` hívást; hálózati hozzáférés kizárólag a `syncRadarReferrals()`
belsejében történik, ugyanazon, kizárólag helyi gyorsítótárat használó elv szerint,
mint a `/api/radar/catalog`.

### A műszerfal felülete — „Ingyenes kreditek” lap a `/dashboard/radar` oldalon

Az új útvonal helyett a meglévő Radar-oldalt
(`src/app/(dashboard)/dashboard/radar/page.tsx`) használja újra második lapként —
kevesebb útválasztási/i18n-felület egy olyan funkcióhoz, amely az oldal által már
lekért adatok egy változata. Az engedélyezést követően a lapsáv a **Katalógus**
(meglévő táblázat) és az **Ingyenes kreditek** lapot kínálja:

- Azok a kártyák, amelyeknél a `requiredAction` ezzel kezdődik: `Referral link · Prefer no referral?`, a **Referral link** hivatkozást jelenítik meg a **Sign up** mellett, mellette pedig az **Official page (no referral)** hivatkozást.
  A hivatalos hivatkozás az elsődleges, ha a `userBenefit` hiányzik vagy `null`. A program feltételeihez külön hivatkozás tartozik, ha elérhető.
- Azok a kártyák, amelyeknél a művelet ezzel kezdődik: `No referral ·`, csak a hivatalos hivatkozást jelenítik meg. A régi kártyák a meglévő utasításaikat és egy **Claim credits** hivatkozást jelenítenek meg.
- A kampányok megjelenítik a befejezés dátumát, ha az elérhető. A hivatkozások új lapon nyílnak meg `noopener noreferrer` használatával.

### Szolgáltatói fejléc

A szolgáltató neve a hivatalos webhelyre mutató hivatkozás. Ha elérhető ajánlói hivatkozás,
a `ReferralDisclosure` a **Referral link** hivatkozást jeleníti meg a **Sign up** mellett. A hivatalos oldal az elsődleges művelet. A program feltételeihez külön hivatkozás tartozik, ha elérhető.

A `ProviderDetailPageClient` a rögzített listát a `GET /api/radar/referrals` végpontról olvassa be.
Egy Radar-bejegyzés akkor biztosítja a fejléc hivatkozásait, ha a típusa `fixo`, az `isDefault` értéke `true`,
a `referralDisclosureOf(requiredAction)` értéke `"referral"`, és az `officialUrl` jelen van.
A hivatalos URL-címe és az ajánlói hivatkozása elsőbbséget élvez a katalógus hivatkozásaival szemben.

Ha egyetlen Radar-bejegyzés sem felel meg a feltételeknek, a `resolveProviderHeaderLinks()` a katalógus
`website` és opcionális `referral` mezőjét használja. Ez lefedi a letiltott Radart, a hozzájárulás nélküli szinkronizálást, az üres gyorsítótárat és azt az esetet, amikor egy szolgáltatónak nincs alapértelmezett ajánlói hivatkozása.
A régi szponzori hivatkozások a katalógus URL-címét használják.

A `ProviderSchema` ellenőrzi a szolgáltatói konstansok opcionális `referral` mezőjét:

- az `url` a HTTPS-protokollt használó ajánlói URL;
- a `userBenefitKey` az angol felületi üzenetek egyik kulcsa vagy `null`;
- a `termsUrl` a program feltételeihez tartozó kötelező HTTPS-URL.

---

## Saját feed üzemeltetése

Az a fork vagy saját üzemeltető, amely teljes ellenőrzést szeretne a katalógus felett, klienskód módosítása nélkül futtathatja a saját feed
szolgáltatását:

1. Tegyen elérhetővé egy `GET /v1/catalog/latest` végpontot, amely olyan JSON-törzset ad vissza, amely megfelel a
   `RadarFeedSchema` sémának (`src/lib/radar/feedSchema.ts`) — legfelső szinten a következő mezőkkel: `feed:
"omniroute-radar"`, `schemaVersion: 2`, `version`, `tier`, `providers`, `models`,
   `quirks` és `totals`. Kezelje az `x-omniroute-radar-schema: 2` fejlécet; egy átmenetileg kompatibilis szervernek az ezt nem tartalmazó kéréseket alapértelmezés szerint egy külön aláírt v1-artifactumra kell irányítania.
2. Írja alá a válasz pontos bájtjait egy Ed25519-kulcspárral, és adja vissza a base64 kódolású
   aláírást az `x-omniroute-feed-signature` válaszfejlécben.
3. Állítsa a `RADAR_FEED_URL` változót az új alap URL-re, a `RADAR_FEED_PUBKEY` változót pedig a hozzá tartozó nyilvános kulcsra (base64-DER SPKI vagy PEM) — lásd a
   [környezeti változók referenciáját](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. A Radar képernyőinek engedélyezése után iratkozzon fel a `POST /api/radar/settings` (`{ optIn: true }`) végponttal.

Nincs szükség más kódmódosításra — a `verifyFeedBytes()` automatikusan felveszi a felülbírálást
(`getFeedPublicKeys()` a `src/lib/radar/pinnedKeys.ts` fájlban), a verzió-összehasonlítás, a sémavalidáció és az egyesítési szabályok pedig ugyanúgy érvényesek a saját üzemeltetésű feedre is.

A hivatkozási linkek (lásd fent: [Hivatkozási linkek (ingyenes kreditek)](#referral-links-free-credits)) különálló, opcionális artifactumot alkotnak: egy olyan fork, amely csak a `/v1/catalog/latest` végpontot szolgálja ki, továbbra is teljes értékűen működik — a `syncRadarReferrals()` `{ status: "error" }` értékre vált, ha a `/v1/referrals/latest` végpont `404` választ ad, a gyorsítótár pedig egyszerűen üres marad, így a `GET /api/radar/referrals` továbbra is `{ fixed: [], campaigns: [], tier: null }` értéket ad vissza az oldal többi részének meghibásodása helyett. Ha hivatkozási linkeket is szeretne biztosítani, tegye elérhetővé a `GET /v1/referrals/latest` végpontot, amely megfelel a `RadarReferralsFeedSchema` sémának
(`src/lib/radar/referralsFeedSchema.ts`), és írja alá ugyanazzal az Ed25519-kulcspárral, mint a katalógusfeedet.

A promóciók az opcionális `GET /v1/promotions/latest` artifactumot használják. Adja vissza a `parseRadarPromotionsFeed()` által elfogadott struktúrát a `src/lib/radar/promotionsSchema.ts` fájlban leírtak szerint.
Állítsa az `x-omniroute-feed-tier` válaszfejléc értékét `live` értékre, és írja alá a pontos bájtokat ugyanazzal a kulccsal.

Az Intel ugyanilyen módon opcionális. A saját üzemeltető a `RadarIntelFeedSchema` használatával (`src/lib/radar/intelFeedSchema.ts`) kiszolgálhatja a `GET /v1/intel/latest` végpontot, és aláírhatja a pontos bájtokat a megosztott Ed25519-kulccsal. Az ettől a végponttól érkező `404` válasz törli a helyi Intel-gyorsítótárat.

---

## Kapcsolódó dokumentáció

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — az
  `/api/radar/*` útvonalak által követett hibaválasz-minta.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — a `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` referenciája.

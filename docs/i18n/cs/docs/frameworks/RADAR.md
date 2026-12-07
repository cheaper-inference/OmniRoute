# Radar Free-Model Catalog (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Zdroj pravdy:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Hranice důkazů pro hostovanou službu:** pravidla na straně serveru popsaná zde byla ověřena
> 2026-09-01 proti záměrně privátnímu serveru Radar s přesnou revizí
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Tato implementace není distribuována v
> tomto OSS repozitáři; dostupnost hostované služby zůstává samostatným provozním stavem.

Radar je **volitelný doplněk**, který překrývá výchozí katalog bezplatných modelů podepsaným a čerstvě spravovaným katalogem
nad základní verzí vydání (`FREE_MODEL_BUDGETS` v
`open-sse/config/freeModelCatalog.data.ts`). Existuje proto, že prostředí bezplatných úrovní se mění
rychleji než frekvence vydávání — poskytovatelé mezi vydáními přidávají, omezují nebo ruší bezplatné kvóty
a základní katalog lze aktualizovat pouze při vydání nové verze.

Katalog vydání je dostupný bez označení hvězdičkou na GitHubu. Radar aktualizuje limity a
stav při čtení a může mezi vydáními přidávat nově objevené modely. Provozovatelé mohou modely
lokálně skrývat a obnovovat. Viz [Pravidla sloučení překryvu při čtení](#read-time-overlay-merge-rules).

---

## Stav doručení

| Oblast               | Chování klienta                                                                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Podepsaný katalog    | `RADAR_ENABLED` zpřístupňuje Radar. Aktivace zahájí stahování na straně serveru s ověřováním Ed25519, lokálním ukládáním do mezipaměti a přepsáním modelů při čtení. |
| Odkazy s doporučením | Samostatný podepsaný kanál poskytuje pevné odkazy a kampaně podle vlastního plánu obnovování.                                                                        |
| Propagace            | Podepsaný kanál poskytuje stránku Propagace. Karty zobrazují částku, podmínky, data a stav ověření.                                                                  |
| Intel                | Samostatný podepsaný kanál poskytuje hodnocení, aktuálnost katalogu a pohyb v katalogu. Stránka Radar odkazuje na Intel, pokud je k dispozici mezipaměť.             |
| CLI                  | Příkazy `omniroute radar status` a `omniroute radar sync` používají lokální API.                                                                                     |

---

## Čtečka veřejných oznámení

Obecná čtečka oznámení je oddělená od příznaku funkce Radar. Domovská stránka řídicího panelu a
prohlížeč changelogu načítají veřejný soubor `news.json` repozitáře prostřednictvím prostého
`GET` na `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Neodesílají žádné nastavení Radaru,
výzvu, konfiguraci poskytovatele, záznam o použití ani stav lokálního skrytí.

Soubor `news.json` používá uzavřené schéma v2 implementované funkcí `parseNewsPayload()`:

- `schemaVersion: 2` a omezenou kolekci `items[]`;
- stabilní a jedinečné hodnoty `id` oznámení;
- explicitní pole `active` a `publishedAt` ve formátu ISO;
- povinný anglický text s volitelným lokalizovaným textem;
- volitelné odkazy HTTPS bez požadavku na přihlašovací údaje a ikonu ze seznamu povolených;
- výběr nejnovějšího aktivního oznámení, náhradní jazyk na angličtinu a lokální skrytí podle ID.

Parser dočasně přijímá dřívější jednotný tvar `{ active, title, message, ... }`, aby starší forky
mohly migrovat bez nefunkčního zobrazení changelogu. Neplatné kanály jsou neaktivní. Položka
oznámení pro spuštění Radaru se dodává s `active: false`; její změna na `true` je samostatnou
akcí vydání po sloučení a nasazení a nemění `RADAR_ENABLED` ani nezávislý souhlas se synchronizací kanálu.

### Závažnost a vypršení platnosti (v3, volitelné)

Je-li zapnut příznak funkce `ANNOUNCEMENT_SEVERITY_ENABLED` (ve výchozím nastavení vypnutý),
čtečka rozumí také reprezentaci v3 stejného kanálu, publikované v
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` v `src/shared/utils/releaseNotes.ts`). Je-li
příznak vypnutý, řídicí panel čte pouze `news.json`, přesně jako výše, a soubor v3 nikdy
nepožaduje.

`parseSeverityNewsPayload()` ověřuje uzavřené schéma v3:

- `schemaVersion: 3`, stejná pole položek jako u v2 a navíc povinná `severity` s hodnotou `info`,
  `warning` nebo `critical` a volitelné `expiresAt` (datum a čas ISO, pozdější než `publishedAt`);
- položka `critical` musí obsahovat `expiresAt`; neexistuje blokující modální okno, kritická položka
  je zvýrazněný banner, který lze skrýt;
- stejné limity jako u v2: jedinečná ID, odkazy HTTPS bez požadavku na přihlašovací údaje, ikona ze
  seznamu povolených a povinný anglický text.

Pravidla načítání (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- požadavek v3 je `GET` bez přihlašovacích údajů s limitem velikosti v bajtech (64 KiB) a časovým
  limitem (5 s);
- platný kanál v3 je autoritativní, včetně prázdného kanálu, takže odvolání publikované ve v3
  nevrátí položku v2; nedostupný, příliš velký nebo neplatný soubor v3 použije jako náhradní
  `news.json`;
- v2 i dřívější jednotný tvar si zachovávají své chování a načítají se jako `info`;
- položka je viditelná, pokud platí `publishedAt <= now < expiresAt`; řídicí panel provede nové
  vyhodnocení v okamžiku dalšího zveřejnění nebo vypršení (`nextNewsTransitionMs()`), takže časově
  omezené oznámení zmizí z otevřené stránky bez obnovení nebo nového požadavku;
- Domovská stránka zobrazuje jedno oznámení seřazené podle závažnosti a poté podle data a vynechává
  skrytá ID (skrytí zůstává vázané na ID); karta novinek v changelogu zachovává chronologické pořadí
  a u každé položky uvádí její závažnost.

Soubor v3 musí zachovávat stejná ID a stav aktivace jako `news.json` (položky Radaru zůstávají
`active: false`); toto ověřuje `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Příznak: `RADAR_ENABLED` (obrazovky jsou ve výchozím nastavení zapnuté; synchronizace vyžaduje výslovný souhlas)

Příznak funkce `RADAR_ENABLED` ve výchozím nastavení zobrazuje obrazovky Radaru
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategorie `policies`,
`defaultValue: "true"`). Stahování feedu vyžaduje samostatný souhlas.

**Když je příznak explicitně vypnutý:**

- Čtení a zápis do API Radaru vrací `404` ještě před autentizací, včetně
  lokálních endpointů stavu modelu.
- Katalog Radaru, kombinace, nabídky a stránky Intel vykreslí `notFound()`.
  Průvodce nastavením zobrazí zprávu o vypnutém příznaku, když se pokusí načíst poskytovatele.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) vrací nedotčený výchozí základ —
  stejný počet položek, stejné hodnoty, každá položka je označena jako
  `origin: "baseline"` — a nikdy nečte mezipaměť feedu.
- Každý synchronizační modul vrací `{ status: "disabled" }` ještě před kontaktováním služby feedu.

---

## Synchronizace dat je SAMOSTATNĚ volitelná — příslib ochrany soukromí

Volba synchronizace je uložena v `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migrace `136_radar_cache_settings.sql`). `syncRadar()` kontroluje příznak a souhlas
před kontaktováním služby s feedem:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Před aktivací volby zůstává plánovač nečinný, katalog poskytuje základní verzi vydání
a čtečky feedů neposkytují data ani metadata z mezipaměti.

Když jsou příznak i volba aktivní, synchronizace na straně serveru stahuje publikované feedy Radar
přes HTTPS. Požadavek na katalog používá `x-omniroute-radar-schema: 2`. Provozovatelé vlastních instancí
mohou publikovat samostatně podepsaný artefakt v1 pro klienty, které hlavičku schématu vynechají.

Služba feedu vidí zdrojovou IP adresu. Pokud autorizujete [odemknutí hvězdičkou](#star-unlock),
OmniRoute odešle GitHub token službě Radar pouze za účelem ověření hvězdičky. Při každé synchronizaci
katalogu, akcí, nabídek nebo Intel odešle uložený pass, který obsahuje vaše ID uživatele GitHubu
a přihlašovací jméno. Požadavky na stav a doporučení pass neobsahují.

Synchronizace Radar nikdy neodesílá prompty, odpovědi, konverzace, přihlašovací údaje poskytovatelů,
provoz modelů, dostupnost, latenci ani místní konfiguraci poskytovatelů. OmniRoute před uložením
do mezipaměti ověřuje každou odpověď feedu. Viz [model zabezpečení](#security-model).

Plánovač kontroluje katalog, starší nabídky a Intel přibližně jednou denně. U těchto feedů může
shodující se verze obnovit `fetchedAt`, aniž by nahradila obsah uložený v mezipaměti.
Doporučení a akce mají šestihodinové intervaly aktuálnosti. Doporučení se mohou obnovit také
při čtení. Vypnutí synchronizace vymaže podepsané mezipaměti feedů, star pass a GitHub token.
Místní přepsání modelů zůstanou zachována.

---

## Pravidla přístupu a bezpečnosti zobrazená před přihlášením

Neaktivní panel zobrazuje pravidla přístupu k synchronizaci a ochrany soukromí před
tlačítkem pro přihlášení. Pravidla přístupu serveru feedu najdete v části
[Odemknutí hvězdy](#star-unlock).
Propagace s datem ukončení vyprší v čase uvedeném ve feedu.

---

## Aktivace od začátku do konce a průvodce nastavením

1. Otevřete `/dashboard/radar` a vyberte **Udržovat katalog aktualizovaný**, nebo přijměte
   živé aktualizace na `/dashboard/free-tiers`. Obě akce uloží souhlas pomocí
   `POST /api/radar/settings` a `{ optIn: true }`.
2. Nechte stránku synchronizovat katalog nebo vyberte **Synchronizovat nyní** a poté potvrďte zobrazenou
   verzi a čas načtení. Autentizovaný požadavek `GET /api/radar/status` zobrazí souhlas a stav
   mezipaměti pro každý zdroj. `POST /api/radar/sync-all` může obnovit všechny zdroje.
3. Otevřete `/dashboard/radar/setup?provider=<provider>` a postupujte podle průvodce nastavením poskytovatele.
   Uložte připojení prostřednictvím řídicího panelu Poskytovatelé, vraťte se do Radaru a vyberte
   **Otestovat připojení**.
4. Jakmile budou aktivní kompatibilní připojení poskytovatelů, otevřete `/dashboard/radar/combos`.
   Prohlédněte si navrhovanou skupinu a vytvořte kombinaci.
5. Znovu načtěte Radar a stránku nastavení a potvrďte, že přihlášení k odběru, katalog v mezipaměti
   a připojení poskytovatele přetrvávají.

## Odkaz na soukromý panel pro správu

`RADAR_ADMIN_URL` volitelně přidává **Radar Admin ↗** bezprostředně za uživatelsky viditelnou
položku Radar v části postranního panelu Náklady. Záměrně nemá žádnou výchozí hodnotu: pokud je
proměnná nenastavená nebo neplatná, statický postranní panel, paleta příkazů ani obrazovka
přizpůsobení postranního panelu neobsahují žádnou položku pro správu ani žádnou soukromou URL.

Hodnota se vyhodnocuje na straně serveru a prostřednictvím odpovědi
`GET /api/settings` ověřené pro správu se předává pouze ověřené relaci dashboardu nebo důvěryhodnému
vlastníkovi loopbacku během místního bootstrapu bez přihlášení. Ověření pomocí CLI, interní služby
ani klíče API s oprávněním manage-scope tuto hodnotu neobdrží. Prohlížeč odpověď před vytvořením
externího odkazu znovu ověří; odkaz se otevře s `noopener noreferrer`.

Použijte adresu URL tunelu HTTPS bez přihlašovacích údajů nebo adresu URL tailnetu. Prostý protokol
HTTP je přijat pouze pro přesměrování SSH přes loopback, například
`http://127.0.0.1:9351`; ostatní schémata, vložené přihlašovací údaje, chybně formátované adresy
URL a vzdálené cíle HTTP jsou odmítnuty a navigace zůstane neaktivní.

---

## Bezpečnostní model

### Podpis Ed25519 přes přesné bajty

Užitná zátěž zdroje je podepsána s Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) ověřuje podpis nad** bajtů přesné odpovědi** přijaté po drátě — užitečné zatížení není před ověřením nikdy znovu serializováno, takže překódování bajtu po bajtu nemůže tiše zrušit nebo obejít kontrolu podpisu. Selhání ověření (`invalid_signature`) přeruší synchronizaci dříve, než bude datová část analyzována nebo uložena do mezipaměti.

### Připnutý veřejný klíč + rotace

Ověřovací veřejné klíče jsou připnuty v `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Klíč, který podepisuje dnes, je na prvním místě a za ním je již připnut offline rezervní klíč, takže rotace nečeká na vydání klienta. Zdroj ověří, když jakýkoli připnutý klíč přijme svůj podpis. Při rotaci se nový podpisový klíč přesune dopředu a starý zůstane, dokud nebudou znovu podepsány všechny kanály uložené v mezipaměti. `RADAR_FEED_PUBKEY` nahradí celé pole, takže vidlice nedědí rezervní klíč.

### Přepisy prostředí šetrné k vidlici

Dvě varianty env umožňují forky a self-hostery nasměrovat klienta na jejich vlastní zdroj namísto výchozí služby OmniRoute — viz [Jak samostatně hostovat zdroj](#how-to-self-host-a-feed) níže:

| Var                 | Účel                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Přepíše základ zdroje URL (výchozí `https://radar.omniroute.online`).                                   |
| `RADAR_FEED_PUBKEY` | Přepíše připnutý veřejný klíč (base64-DER SPKI nebo PEM) a nahradí vestavěné pole tímto jediným klíčem. |

### Verze podlaha

`syncRadar()` porovnává podepsaný `version` staženého katalogu s verzí uloženou v mezipaměti. `compareVersions()` čte `YYYY.MM.DD.n` po jedné číselné složce. Vyšší verze nahrazuje mezipaměť. Starší nebo stejná verze vrátí `{ status: "stale" }` a obsah uložený v mezipaměti zůstane. To zabrání kompromitovanému nebo nesprávně nakonfigurovanému koncovému bodu zdroje vrátit klienta zpět ke starší datové zátěži. Stejná verze podávaná se stejnou úrovní stále obnovuje `fetchedAt`.

Dva případy kompatibility nahrazují mezipaměť u podlahy nebo pod ní:

- Katalog sloužící jako `community` nahrazuje katalog `live` uložený v mezipaměti, i když je jeho verze starší.
- Katalog schématu v2 nahrazuje katalog schématu v1 uložený v mezipaměti stejnou verzí a obsluhovanou vrstvou.

### Dvě data a proč se obě uchovávají

Zdroj uložený v mezipaměti obsahuje dvě různá data a jejich záměna je smyslem zachování obou:

| Pole          | Pochází z             | Odpovědi                                         |
| ------------- | --------------------- | ------------------------------------------------ |
| `generatedAt` | podepsané tělo zdroje | jak starý** data** je                            |
| `fetchedAt`   | hodiny této instalace | kdy tato instalace naposledy potvrdila mezipaměť |

Zdroj načtený před minutami může obsahovat několik týdnů staré údaje, takže samotný `fetchedAt` nemůže operátorovi říci, zda je překryv čerstvější než základní čára, na které sedí. Obě jsou trvalé v `radar_feed_cache`, vráceny `getRadarCatalog().meta` a hlášeny samostatně pomocí `GET /api/radar/status`. Řádek uložený v mezipaměti před existencí sloupce `generated_at` (migrace 163) se čte zpět, protože `null` — neznámý zůstává neznámý, místo aby si vypůjčoval čas načtení. `radar_referrals_cache` si od migrace 142 ponechal vlastní `generated_at`.

Verze o patro výše porovnává `version`, nikoli žádné datum.

Na přístrojové desce se zobrazuje `Last fetched`. Nabídky a mezipaměti Intel ukládají pouze `fetchedAt`, takže jejich položky v `GET /api/radar/status` vynechávají `generatedAt`.

### Validace schématu

Stažené bajty jsou analyzovány a ověřeny proti `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, schéma Zod )** po** ověření podpisu. Neshoda schématu vrátí `{ status: "invalid_schema" }` a mezipaměť zůstane nedotčena. Užitná zátěž uložená v mezipaměti je znovu defenzivně znovu ověřena při každém čtení (`getRadarCatalog()`) — poškozený nebo ručně upravený řádek mezipaměti spadne zpět na základní linii, místo aby byl obsluhován.

### Omezení velikosti odezvy (10 MB)

`syncRadar()` prosazuje a** Tvrdá čepice 10 MB** v těle odpovědi zdroje — je podepsaný zdroj dokumentem JSON velikosti KB, takže cokoli za tímto bodem ukazuje na nesprávně nakonfigurované nebo nepřátelské `RADAR_FEED_URL` (nebo na odpadky sloužící proti proudu), nikoli na legitimní katalog. Vymáhání je dvouvrstvé:

1. Kontrola před výstupem `Content-Length` úplně vynechá čtení těla, když záhlaví již deklaruje hodnotu přes čepici.
2. Průběžná celková kontrola při čtení těla vynucuje omezení, i když `Content-Length` chybí nebo je podhodnocena skutečná velikost — záhlaví není nikdy samo o sobě důvěryhodné. Zřetězení akumulovaných bloků zachová přesné bajty potřebné pro následnou kontrolu podpisu Ed25519.

Překročení limitu vrátí `{ status: "too_large" }` a ponechá mezipaměť nedotčenou podle stejného nedestruktivního vzoru jako každé jiné selhání synchronizace (`invalid_signature`, `invalid_schema`, `stale`).

---

## Smlouva o hostingu a krmivu

Oficiální hostitel radaru je statická stránka. Zveřejňuje podepsané soubory JSON a nerozhoduje o jejich obsahu na základě žádosti. OmniRoute ověřuje podpis Ed25519 přes přesné bajty odpovědi, než analyzuje nebo uloží zdroj do mezipaměti. Viz [Bezpečnostní model](#security-model).

Na tyto požadavky odpovídá hostitel zdroje. Vyžaduje se pouze katalog.

| Žádost                      | Co čte OmniRoute                                              |
| --------------------------- | ------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Podepsaný katalog bezplatných modelů.                         |
| `GET /v1/referrals/latest`  | Podepsaný zdroj odkazů doporučení.                            |
| `GET /v1/promotions/latest` | Podepsaný zdroj propagace.                                    |
| `GET /v1/offers/latest`     | Podepsané dědictví nabízí zdroj.                              |
| `GET /v1/intel/latest`      | Podepsaný zdroj Intel.                                        |
| `GET /health`               | Stav hvězdné brány v `starGate`. Tato odpověď není podepsána. |

Smlouva používá tři hlavičky.

| Záhlaví                      | Směr             | Smlouva                                                                                          |
| ---------------------------- | ---------------- | ------------------------------------------------------------------------------------------------ |
| `x-omniroute-feed-signature` | Odpověď          | Base64 Ed25519 podpis přesných bajtů těla na každém podepsaném kanálu.                           |
| `x-omniroute-feed-tier`      | Odpověď          | Štítek kompatibility. Viz [úrovně](#tiers-community-and-live).                                   |
| `x-omniroute-radar-schema`   | Žádost o katalog | OmniRoute posílá `2`. Oficiální hostitel poskytuje stejný soubor schématu v2 s ním nebo bez něj. |

### Verze a kadence publikace

Oficiální vydavatel odvozuje katalog `version` z minuty vydání UTC. Formát je `YYYY.MM.DD.n`, kde `n` je 100 plus minuty uplynulé od půlnoci UTC. Pozdější minuta poskytuje vyšší verzi, takže každá publikace projde [spodní hranicí verze](#version-floor), i když se data katalogu nezměnila. Oficiální hostitel publikuje alespoň jednou denně.

Po přihlášení OmniRoute každou hodinu kontroluje stáří svých mezipamětí. Stáhne katalog, starší nabídky a Intel znovu po 24 hodinách. Doporučení a propagace mají šestihodinové okno.

### Aditivní katalogová pole

`totals.rowSum`, `totals.socialGatedTokensPerMonth` a `priceReference` jsou volitelné doplňky katalogu. Pokud některý z nich selže při ověření, klient ho považuje za nepřítomný a zdroj přesto přijme. `priceReference` je objekt se dvěma kladnými čísly, `yearlyUsd` a `lifetimeUsd`, a datem `checkedAt` ve formátu `YYYY-MM-DD`.

### Řady s branami

Oficiální vydavatel uvádí řádek katalogu, který uvádí `gates` a `budget.kind` `rate_only`, který nemá žádnou měsíční alokaci. Když je hradlová kvóta známa, řádek ji nese samostatně v `gatedTokensPerMonth`, s volitelným `gatedPoolId`. OmniRoute použije toto množství pouze v případě, že řádek má jiné hradlo než `new-accounts-only`.

---

## Úrovně: `community` a `live`

Statický hostitel publikuje jeden podepsaný soubor na kanál. Každý klient, který může načíst zdroj, obdrží stejný obsah. Úroveň je označení kompatibility. Hostitel posílá `community` s katalogem a doporučeními a `live` s akcemi, staršími nabídkami a Intel. Katalogové schéma stále přijímá obě hodnoty.

Je-li aktivní vynucení hvězdičkami, vyžaduje požadavek na zdroj s hvězdičkou platný průkaz. Pokud služba odmítne požadavek z důvodu chybějícího platného průkazu, synchronizace může vrátit `star_required` a zachovat stávající mezipaměť.

### Jak OmniRoute čte obsluhovanou úroveň

Obsluhovaná vrstva pochází z hlavičky odpovědi `x-omniroute-feed-tier`. Na oficiálním hostiteli podepsané tělo katalogu říká `live` a hlavička říká `community`. OmniRoute důvěřuje hlavičce.

Pro katalog a doporučení `parseServedTierHeader()` přijímá `community` nebo `live`. Pokud záhlaví chybí nebo je neplatné, použije čtečka katalogu pole `tier` podepsaného těla a čtečka odkazů `community`. OmniRoute uloží vyřešenou hodnotu do mezipaměti a zobrazí ji na řídicím panelu.

Propagace vyžadují `live` v záhlaví a vracejí `wrong_tier` pro jakoukoli jinou hodnotu. Legacy nabízí a Intel nečte hlavičku. Jakmile přijmou podepsaný zdroj, uloží `live`.

---

## Odemknutí hvězdičkou

Feed `GET /health` uvádí `starGate` s hodnotami `mode` (`off` nebo `enforce`) a
`enforceAfter` (časové razítko nebo `null`). Brána je aktuálně `off`. Přístup se
změní pouze tehdy, když feed server nastaví `mode` na `enforce` a nastane časové
razítko `enforceAfter`. Pokud je `enforceAfter` nastaveno na `null`, vynucování
začne okamžitě.

Po zahájení vynucování vyžadují živé aktualizace katalogu, propagační akce,
nabídky a Intel hvězdičku u [úložiště OmniRoute na GitHubu](https://github.com/cheaper-inference/OmniRoute).
Veřejné stránky, souhrny a metodika katalogu, doporučení a stav feedu jsou
přístupné bez hvězdičky. Katalog vydání zůstává také dostupný. Směrování,
`/v1/models` a `auto` používají katalog vydání.

### Autorizace a ověření

1. Když se zobrazí karta odemknutí, vyberte na panelu Radar nebo Free Tiers možnost **Unlock with GitHub**. V terminálu spusťte `omniroute radar star`.
2. Zadejte zobrazený kód na adrese [github.com/login/device](https://github.com/login/device) a autorizujte zařízení. Tok zařízení GitHub nevyžaduje žádné obory OAuth.
3. OmniRoute odešle token na server feedu Radar. Radar zkontroluje, zda máte hvězdičku, a vrátí podepsaný průkaz. Panel zopakuje synchronizaci, jakmile kontrola proběhne úspěšně a synchronizace je povolena. Pokud Radar hvězdičku nenajde, přidejte úložišti hvězdičku a vyberte **Check again**, případně použijte `--recheck` a znovu využijte uložený token.

OmniRoute volá `POST https://github.com/login/device/code` pro vyžádání kódu a
`POST https://github.com/login/oauth/access_token` pro dotazování na token. Radar
zpracovává kontrolu hvězdičky úložiště na svém serveru feedu. Během synchronizace
se OmniRoute pokouší obnovit průkaz krátce před jeho vypršením nebo poté, co feed
oznámí jeho vypršení.

### Uložení a odstranění

OmniRoute ukládá průkaz, token GitHubu, přihlašovací jméno a platnost průkazu do
lokální tabulky SQLite `radar_settings`. Pokud je nakonfigurována
`STORAGE_ENCRYPTION_KEY`, šifruje průkaz a token při uložení. Bez tohoto klíče je
ukládá jako prostý text. Server feedu token ani průkaz neuchovává.

Chcete-li autorizaci odstranit, spusťte `omniroute radar star --forget` nebo odešlete
autentizovaný požadavek `DELETE /api/radar/star` na panel. Obě možnosti odstraní
uložený průkaz a token spolu s přihlašovacím jménem a platností průkazu.
Vypnutím synchronizace Radaru se tyto údaje také odstraní.

### Možnosti CLI

| Možnost     | Chování                                                     |
| ----------- | ----------------------------------------------------------- |
| `--status`  | Zobrazí aktuální stav odemknutí.                            |
| `--forget`  | Odstraní místní autorizaci.                                 |
| `--recheck` | Znovu ověří hvězdičku pomocí uloženého tokenu.              |
| `--json`    | Zapíše výsledek jako JSON. Výzvu zařízení odešle na stderr. |

Při jednom spuštění použijte jednu z možností `--status`, `--forget` nebo
`--recheck`. `--json` lze kombinovat s kteroukoli z nich.

### Trasy místního panelu

Tyto trasy vyžadují autentizaci a povolený příznak `RADAR_ENABLED`.

| Metoda   | Trasa                     | Chování                                             |
| -------- | ------------------------- | --------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Spustí autorizaci zařízení a vrátí uživatelský kód. |
| `POST`   | `/api/radar/star/poll`    | Zkontroluje autorizaci a ověří hvězdičku.           |
| `POST`   | `/api/radar/star/recheck` | Ověří hvězdičku pomocí uloženého tokenu.            |
| `DELETE` | `/api/radar/star`         | Odstraní uloženou autorizaci.                       |

---

## Pravidla sloučení překrytí při čtení

`applyFeed()` (`src/lib/radar/applyFeed.ts`) při čtení uvnitř `getRadarCatalog()` slučuje feed uložený v mezipaměti **přes** statický základ. Základní pole (`FREE_MODEL_BUDGETS`) se nikdy nemění — při každém volání se nově vypočítá `MergedEntry[]`.

Čtyři pravidla v pořadí priority:

1. **Feed nikdy nepřepisuje lokální přepsání.** Pro každé pole platí: pokud operátor upravil pole u položky (mapa `localOverrides`, jejímž klíčem je `provider:modelId`), hodnota feedu pro toto konkrétní pole se přeskočí — přednost má hodnota operátora.
2. **`enabled: false` deaktivuje položku, včetně informace o původu.** Položka feedu, která položku vypne, nastaví ve sloučeném výsledku `enabled: false` a `disabledBy: "radar"`, aby uživatelské rozhraní mohlo vysvětlit, _proč_ se položka změnila z dostupné na deaktivovanou.
3. **Položka přidaná uživatelem, která není ve feedu, zůstává zachována beze změny.** Položky, které existují pouze v základu (nebo byly přidány lokálně) a nemají odpovídající položku ve feedu, projdou beze změny.
4. **Položka označená k odstranění se nikdy znovu neobnoví.** Pokud operátor položku explicitně odstranil (množina `tombstones`), pozdější přidání `provider:modelId` ve feedu ji nevrátí.

Upravovatelná pole a záznamy tombstone se ukládají do
`radar_local_model_state` (migrace `153_radar_local_model_state.sql`). Veřejný adaptér databáze (`src/lib/db/radar.ts`) převádí tyto řádky na mapu `localOverrides` a množinu `tombstones` používané funkcí `applyFeed()`; produkční `getRadarCatalog()` načte tento stav po úspěšném průchodu kontrolami příznaku, mezipaměti a schématu. Operátor může upravovat pouze `displayName` a `enabled`. Identitu poskytovatele/modelu, původ feedu, kvótu, schopnosti, podmínky použití, ani údaje pro nastavení nelze prostřednictvím tohoto rozhraní zapisovat.

Řídicí panel zpřístupňuje čtyři lokální akce:

- **Edit** mění lokální zobrazovaný název a stav povolení.
- **Reset local changes** vymaže obě upravitelná pole, aniž by změnil záznam tombstone.
- **Hide** vytvoří záznam tombstone, takže pozdější aktualizace feedu nemohou řádek znovu vytvořit.
- **Restore** odstraní záznam tombstone; jakékoli samostatně uložené přepsání zůstane účinné.

Hodnota `enabled: false` ve feedu zůstává bezpečnostní výjimkou: má přednost před zastaralou lokální hodnotou
`enabled: true`, ponechá sloučenou položku deaktivovanou a zaznamená `disabledBy: "radar"`.

Publikace katalogu používají `schemaVersion: 2`. `contextWindow` a každá z hodnot `tools`, `vision` a
`thinking` jsou nezávisle typu `number | null` / `boolean | null`: `null` znamená neznámou hodnotu, zatímco
`false` znamená, že oficiální zdroj poskytovatele potvrzený pomocí D16 výslovně uvádí, že schopnost chybí.
Interní příznaky registru/modelové specifikace OmniRoute se nikdy nepovyšují přímo na fakta feedu. Klient
stále přijímá snímky v1; protože starý builder používal `false` jako zástupnou hodnotu pro absenci, hodnota `false` ve v1 se
normalizuje na neznámou, zatímco hodnota `true` ve v1 zůstává faktická. Neznámé verze schématu se bezpečně odmítnou a poslední platná mezipaměť zůstane k dispozici. Každý model v2 s nenulovým kontextem/schopností musí obsahovat `metadataEvidenceUrls[]` s HTTPS adresami bez nutnosti přihlašovacích údajů; jinak ověření schématu selže a mezipaměť se nenahradí. Tabulka katalogu zobrazuje všechny tři stavy jako `✓`, `✕` a `?`.

### Řízené kombinace a přístup MCP

Potvrzené hodnoty `familyId` zůstávají zachovány při překrytí při čtení a řídí čistý modul
`buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Rodina se navrhne pouze tehdy, když alespoň dva různí poskytovatelé mají aktivní připojení a zpřístupňují přesné kurátorované ID modelu. Deaktivované modely, neaktivní poskytovatelé, chybějící ID modelů, rodiny s jediným členem a nejednoznačné shody aliasů/prefixů jsou bezpečně odmítnuty. Návrhy používají existující strategii `priority` a řadí nejprve nejvyšší opakující se měsíční rozpočet; uživatelské rozhraní je vytváří pouze prostřednictvím `POST /api/combos`.

Řízené uživatelské rozhraní se nachází na adrese `/dashboard/radar/combos`. Čte pouze lokální endpointy
`GET /api/radar/catalog` a `GET /api/combos/builder/options`. Nikdy nespouští synchronizaci Radar, nečte přihlašovací údaje poskytovatelů ani nezapisuje přímo do databáze kombinací.

Klienti MCP mohou číst stejnou lokální projekci pomocí `omniroute_radar_catalog` (`read:radar`). Volitelné filtry `provider`, `familyId` a `enabledOnly` se vyhodnocují po jednom lokálním načtení `GET /api/radar/catalog`. Jeho uzavřený výstup obsahuje metadata katalogu a také poskytovatele/model, zobrazovaný název, `familyId`, kvótu, schopnosti, stav povolení, původ a `disabledBy`; adresy URL pro nastavení, kroky, připojení, e-mailové adresy, klíče a údaje o doporučeních se nikdy nevracejí. Tento nástroj je pouze pro čtení a nikdy nevolá `/api/radar/sync`.
Pokud je feed uložený v mezipaměti starší než nainstalovaný katalog, `meta.olderThanRelease` má hodnotu `true` a
nástroj vrací modely z nainstalovaného katalogu s použitými lokálními přepsáními a záznamy tombstone.

### Značky původu

Každá sloučená položka obsahuje pole `origin`, které uživatelské rozhraní zobrazuje jako odznak:

- `"baseline"` — beze změny ze statického katalogu vydání.
- `"radar"` — jedno nebo více polí bylo aktualizováno feedem.
- `"local"` — operátor má u této položky alespoň jedno lokální přepsání (lokální
  přepsání mají vždy přednost před feedem podle pravidla 1, bez ohledu na to, co feed uvádí).

---

## Lokální rozhraní — nikdy nejde o proxy feedu

Níže uvedené rodiny lokálních tras Radar zajišťují UI pod `src/app/api/radar/`:

| Route                                 | Method | Purpose                                                                                                                         |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Vrací sloučený katalog (`getRadarCatalog()`) z lokální mezipaměti.                                                              |
| `/api/radar/sync`                     | POST   | Spouští `syncRadar()` na straně serveru; vrací výsledný stav.                                                                   |
| `/api/radar/settings`                 | GET    | Vrací `{ optIn }`.                                                                                                              |
| `/api/radar/settings`                 | POST   | Nastavuje souhlas z `{ optIn: boolean }`.                                                                                       |
| `/api/radar/referrals`                | GET    | Vrací `{ fixed, campaigns, tier }` z lokální mezipaměti — viz níže [Odkazování](#referral-links-free-credits).                  |
| `/api/radar/promotions`               | GET    | Vrací `{ promotions, meta }` z lokální mezipaměti akcí.                                                                         |
| `/api/radar/promotions/sync`          | POST   | Spouští `syncRadarPromotions()` na straně serveru, pokud je udělen souhlas.                                                     |
| `/api/radar/promotions/{id}/feedback` | POST   | Odesílá anonymní hlas `works` nebo `ended`, pokud je udělen souhlas se synchronizací Radar.                                     |
| `/api/radar/offers`                   | GET    | Vrací aktivní položky z mezipaměti starších nabídek.                                                                            |
| `/api/radar/offers/sync`              | POST   | Spouští `syncRadarOffers()` na straně serveru, pokud je udělen souhlas.                                                         |
| `/api/radar/intel`                    | GET    | Vrací ověřené lokální informace Intel a metadata jejich mezipaměti.                                                             |
| `/api/radar/intel/sync`               | POST   | Spouští `syncRadarIntel()` na straně serveru, pokud je udělen souhlas.                                                          |
| `/api/radar/status`                   | GET    | Vrací stav pouze pro čtení týkající se lokálního nastavení/mezipaměti katalogu, odkazování, nabídek a Intel, bez tajných údajů. |
| `/api/radar/sync-all`                 | POST   | Spouští synchronizaci katalogu, odkazování, starších nabídek, akcí a Intel na straně serveru. Vrací stav každého feedu.         |
| `/api/radar/local-model-state`        | GET    | Vypisuje trvalá přepsání a značky odstranění pro ovládací prvky úprav/obnovení.                                                 |
| `/api/radar/local-model-state`        | PATCH  | Nastavuje nebo maže ověřená pole přepsání `displayName`/`enabled`.                                                              |
| `/api/radar/local-model-state`        | PUT    | Vytváří nebo odstraňuje značku odstranění pomocí `{ provider, modelId, tombstoned }`.                                           |
| `/api/radar/local-model-state`        | DELETE | Maže upravitelná pole přepsání a zachovává případnou značku odstranění.                                                         |

Prohlížeč komunikuje s lokálním serverem OmniRoute. Stahování feedů probíhá na straně serveru v
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` a
`intelSync.ts`.

Všechny endpointy Radar vracejí `404`, když je `RADAR_ENABLED` vypnutý (viz
[ příznak](#flag-radar_enabled-default-off) výše), a směrují chybové odpovědi přes
`buildErrorBody()`/`sanitizeErrorMessage()` podle pravidla pro sanitizaci chyb platného v celém repozitáři
(`docs/security/ERROR_SANITIZATION.md`).

### Ověřování

Všechny endpointy Radar vyžadují ověření prostřednictvím `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — cookie relace dashboardu nebo klíč API s rozsahem pro správu, tedy stejnou kontrolu, která chrání zbytek `/api/settings/*`. Kontrola vypnutého příznaku `404` vždy probíhá **před** kontrolou ověření, takže instalace s vypnutým `RADAR_ENABLED`
zůstává bajtově identická (žádná výzva k ověření jen kvůli zjištění, že rozhraní neexistuje);
jakmile je příznak zapnutý, neověřený požadavek obdrží `401` před jakýmkoli čtením nebo zápisem do databáze.

`GET /api/free-tier/summary` poskytuje katalog bezplatné úrovně používaný dashboardem.
Aktuální překryv Radar je k dispozici každému volajícímu. Katalog vydání slouží jako záložní varianta,
pokud aktuální překryv není k dispozici.
Stávající součty a `perModel` zohledňují `?excludeTosAvoid=1`. Využití instance
a zbývající tokeny jsou dostupné pouze po ověření.

- `source` poskytuje `kind` katalogu (`release` nebo `radar`), `version`,
  `generatedAt` a `servedAt` v UTC. U vydání je `version` `null` a
  `generatedAt` je datum kurátorského zpracování katalogu vydání.
- `realTokens` počítá způsobilé opakující se tokeny, přičemž každá sdílená kvóta se započítává jednou,
  s výjimkou položek ToS-`avoid`. `socialGatedTokens` uvádí samostatný celkový počet
  tokenů za sociálními branami. Obojí používá poskytovaný katalog a uplatňuje veřejná pravidla pro hlavní údaje
  bez ohledu na filtr dotazu.
- `rowSum` obsahuje metodu `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` a `retiredShare`. Sčítá opakující se kvóty po řádcích, včetně
  způsobilých ukončených nabídek. `rowSumSource` identifikuje zdroj nebo výpočet vydání.
  Chybějící nebo nepodporovaná metoda zdroje používá výpočet vydání. Klienti
  by měli zobrazovat součet řádků společně s `realTokens` pouze tehdy, když
  `rowSumSource` odpovídá `source.kind`.
- `priceReference` je `{ yearlyUsd, lifetimeUsd, checkedAt }`, pokud poskytovaný zdroj Radar
  obsahuje platnou referenci. Jinak je `null`. `checkedAt` používá formát
  `YYYY-MM-DD`.
- Každý řádek `perModel` obsahuje `inRelease` pro členství v dodaném katalogu bezplatných modelů
  a `routable` pro členství poskytovatele v lokálním registru.
- `activePromotions` poskytuje `{ tokens, count, nextExpiry, asOf }` z místní mezipaměti
  akcí. Je `null`, když je Radar deaktivován nebo mezipaměť není k dispozici.
  Pravidla způsobilosti jsou uvedena v části [Akce](#promotions).

### Jak odeslat tip na akci

Pomocí [formuláře pro tipy na akce Radar na GitHubu](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
nám dejte vědět o nabídce poskytovatele. Zadejte název poskytovatele, odkaz na nabídku na jeho vlastním webu a
co nabídka obsahuje. Pokud poskytovatel nemá stránku s nabídkou, uveďte odkaz na jeho domovskou stránku a v podrobnostech
vysvětlete, kde jste nabídku viděli.

Pokud znáte datum ukončení, uveďte ho, stejně jako místo, kde jste nabídku viděli, a samostatný zdrojový odkaz, pokud
ho máte. Vyplňte obě potvrzení. Zaškrtnutí odměny je volitelné.
Pole pro odkaz na doporučení i podmínky programu doporučení jsou volitelná a veřejná.

Každý tip před zveřejněním nabídky kontroluje člověk.

### Pravidla klubu nabídek

1. Příspěvek je tip, nikoli důkaz. Každou nabídku před zařazením do seznamu kontrolujeme. Pokud ji najdeme na vlastním webu poskytovatele, získá odznak „Ověřeno“ a datum, kdy jsme ji zkontrolovali. Pokud ji tam nenajdeme, stále ji můžeme zařadit do seznamu s označením, že nebyla ověřena.
2. Co přijímáme: kredity za registraci, opakující se kredity, časově omezené akce, modely, které jsou po omezenou dobu zdarma, bonusy z oficiálního programu doporučení poskytovatele a nabídky, které jsme sami vyjednali.
3. Co nikdy nepřijímáme: kódy třetích stran, sdílené klíče, zkrácené odkazy, odkazy mimo doménu poskytovatele, triky s více účty, obcházení fakturace, nabídky typu „připojte svou peněženku“ ani nic, co vyžaduje software třetích stran. Pouze skutečné nabídky. Žádné triky.
4. Některé odkazy jsou odkazy na doporučení. Většina z nich je naše. Pokud navrhnete nabídku, kterou schválíme, a spolu s ní odešlete vlastní odkaz na doporučení, zobrazíme váš odkaz u této nabídky po dobu 7 dnů, pokud podmínky programu umožňují veřejné zveřejnění. Poté se nabídka vrátí k našemu odkazu nebo na oficiální stránku. U každého odkazu na doporučení je vedle tlačítka uvedeno „Odkaz na doporučení“ a vedle něj oficiální odkaz. Uvádíme pouze programy doporučení, jejichž podmínky umožňují veřejné zveřejnění.
5. Akce nemění naše počty bezplatných tokenů. Dokud je akce aktivní, zobrazuje se jako označený doplněk k oficiálnímu počtu a po skončení akce zmizí. Do tohoto doplňku se započítávají pouze akce, u nichž poskytovatel uvádí počet tokenů. Kredity v dolarech zůstávají uvedeny v dolarech.
6. Boti pouze vyhledávají nabídky. Každou z nich schvaluje člověk, jednu po druhé. Bot odebere nabídku pouze tehdy, když vyprší nebo když je kontrolovaná stránka dvakrát za sebou nedostupná.
7. Ve výchozím nastavení neuchováváme jméno, přezdívku ani text osoby, která tip odeslala. Chcete odměnu? Zaškrtněte políčko ve formuláři pro tip, přidejte svůj odkaz na doporučení, nebo obojí. První osoba, která odešle nabídku, jež se ukáže jako platná, získá odměnu, jakmile bude nabídka zveřejněna. Odkaz na doporučení, který odešlete, zůstane u nabídky po dobu 7 dnů (viz bod 4) a odměna, kterou za registrace prostřednictvím něj program vyplácí, připadne vám. Obě pole týkající se doporučení jsou veřejná, stejně jako zbytek issue.
8. Nabídku může kdokoli označit jako „Funguje“ nebo „Skončilo“. Počty se zobrazují na kartě a při každé další kontrole nabídky se začínají počítat znovu. Tři nebo více hlasů „Skončilo“, pokud převyšují počet hlasů „Funguje“, přesunou nabídku na začátek našich kontrol a přidají poznámku „Prověřujeme“. Hlasování nabídku nikdy neodebere. Neuchováváme informace o tom, kdo hlasoval. Hlas uchovává pouze zkomolené ID a limit proti zneužití uchovává zkomolenou podobu vaší IP adresy po dobu 10 minut.

## Akce

Otevřete v Radar **Akce** a zobrazte nabídky z podepsaného feedu `GET /v1/promotions/latest`.
Stránka řídicího panelu je `/dashboard/radar/offers`. Skrývá položky po uplynutí jejich
času ukončení a zobrazuje data začátku a konce, pokud je feed poskytuje.

Každá karta uvádí podmínky včetně omezení, jako je požadovaná karta nebo telefonní číslo.
Nabídky dostupné pouze v nástroji poskytovatele mají odznak **Pouze v nástroji**.
Karty zobrazují **Ověřeno na stránce poskytovatele** nebo **Neověřeno** podle hodnoty `verified`.
Datum kontroly se zobrazuje samostatně za textem **Zkontrolováno na stránce poskytovatele dne** nebo
**Ručně zkontrolováno dne** v závislosti na metodě kontroly.
Kredity uvedené v dolarech se zobrazují v dolarech.
Pokud karta obsahuje odkaz pro doporučení, zobrazí se vedle **Zaregistrovat se** text **Odkaz pro doporučení**.
Vedle něj je také odkaz **Oficiální stránka (bez doporučení)**.

Prohlížeč načítá místní mezipaměť pomocí `GET /api/radar/promotions`. O obnovení může požádat pomocí
`POST /api/radar/promotions/sync`. `syncRadarPromotions()` po udělení souhlasu stáhne
feed a před analýzou a uložením dat do mezipaměti ověří podpis.
Hodinový plánovač obnoví mezipaměť akcí, jakmile je starší alespoň šest hodin.
Stejná verze feedu aktualizuje čas načtení. Neúspěšné obnovení ponechá mezipaměť dostupnou.

`GET /api/free-tier/summary` počítá aktivní akce samostatně v `activePromotions`.
Nabídka je způsobilá, pokud již začala, má budoucí datum ukončení, poskytuje tokeny API a nemá
žádná omezení. Součet zahrnuje denní, měsíční a jednorázová množství tokenů. Denní množství se
počítají jako 30 dní. U každého poskytovatele součet použije nejvyšší způsobilé množství.
Způsobilé mohou být oba stavy ověření. Opakující se hodnota, `rowSum` a `socialGatedTokens` se
počítají z katalogu bezplatné úrovně.

## Radar Intel, odznak podporovatele a CLI

Intel je podepsaný artefakt na adrese `GET /v1/intel/latest`. Uzavřené schéma `RadarIntelFeedSchema` přijímá
pouze hodnocení ELO vlastněná Radarem, odvozená soukromým kurátorem z potvrzených porovnání, a faktické
rozdíly ve stáří a počtu položek katalogu odvozené z podepsaných snímků katalogu. Metodika je pevně
nastavena na počáteční hodnocení 1000 a K=32. Prázdné pořadí je platné, pokud nebylo potvrzeno žádné
porovnání; klient žádné pořadí nevytváří.

`syncRadarIntel()` po aktivaci stáhne veřejný feed a před ověřením schématu ověří přesné bajty odpovědi
pomocí Ed25519. Novější verze nahradí místní snímek a stejná verze aktualizuje pouze čas načtení. Upstreamová
chyba `404` vrátí `{ status: "unpublished" }` a vymaže mezipaměť Intel. Ostatní chyby HTTP mezipaměť
zachovají. Hlavní stránka Radaru zobrazí odkaz na Intel, pokud místní stav hlásí dostupnou mezipaměť.
Přímé otevření stránky `/dashboard/radar/intel` zobrazí prázdný stav, pokud není k dispozici žádný snímek.

Odznak `radar-supporter` oceňuje první podporovatele Radaru. Stávající ocenění zůstávají zaznamenána.
Synchronizace Radaru již odznak neuděluje.

CLI zpřístupňuje `omniroute radar status` a `omniroute radar sync`. Oba příkazy komunikují s místním API
OmniRoute. `status` čte `GET /api/radar/status`. `sync` odešle jeden požadavek `POST /api/radar/sync-all`
a vypíše výsledek pro každý feed.

---

## Odkazující odkazy (bezplatné kredity)

Radar synchronizuje odkazující odkazy ze samostatného feedu `GET /v1/referrals/latest`
podle vlastního plánu. Feed je otevřený i bez hvězdičky GitHubu.

```ts
// Tělo odpovědi GET /v1/referrals/latest (podepsané pomocí Ed25519, se stejným
// připnutým klíčem jako katalogový feed):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministické: max(updatedAt) napříč odkazujícími
                                  // odkazy, takže dva identické požadavky vytvoří přesně
                                  // stejné podepsané bajty/podpis
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure rozšiřuje RadarReferral o volitelná pole pro zveřejnění.
```

Tělo neobsahuje pole `tier`. Zdrojovou hodnotou pro obsluhovanou úroveň je hlavička
odpovědi `x-omniroute-feed-tier`
(`referralsSync.ts::syncRadarReferrals`); chybějící nebo nerozpoznaná hlavička se
změní na `"community"`, což je předpoklad s nejnižšími oprávněními.
`RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) ověřuje celé tělo. Oba seznamy používají
`RadarReferralWithDisclosureSchema`, které rozšiřuje `RadarReferralSchema` o volitelná
pole `officialUrl`, `userBenefit`, `projectBenefit` a `termsUrl`. Analyzátor ignoruje
nesprávně formátované volitelné pole a zachová zbytek položky. Každá odkazující URL
musí používat HTTPS.

STARÉ pole `referrals` vložené do katalogu ve schématu `RadarFeedSchema`
(`feedSchema.ts`) zůstává kvůli zpětné kompatibilitě s již uloženými katalogovými
feedy, ale `getRadarReferrals()` jej už nečte — viz níže uvedený
[Accessor](#accessor).

### Synchronizace

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) je JEDINÝ modul, který
komunikuje po síti kvůli odkazujícím odkazům, a přesně kopíruje kontrakt
`syncRadar()`: příznak vypnutý → `disabled`; opt-in false → `opt_out`; stahuje
`${RADAR_FEED_URL}/v1/referrals/latest`
(stejná přepsání `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` pro fork jako u katalogu),
ověřuje podpis Ed25519 nad přesnými bajty odpovědi (`verifyFeedBytes`), ověřuje
data podle `RadarReferralsFeedSchema` a ukládá je do tabulky
`radar_referrals_cache` (migrace `142_radar_referrals_cache.sql`) — do tabulky zcela
oddělené od katalogové tabulky `radar_feed_cache`. Limit odpovědi 10 MB a dolní
mez `generatedAt` odmítnou příchozí feed starší než uložený feed, čímž chrání
před opětovným použitím staršího podepsaného artefaktu. Stejné časové razítko je
přijato: server záměrně přiděluje komunitní a živé variantě odkazů stejné
deterministické `generatedAt`, takže podepsaný obsah i obsluhovaná úroveň se mohou
změnit, aniž by se změnila samotná sada odkazů. Nikdy nevyvolá výjimku — vždy vrací
objekt se stavem; chyby v `reason` nikdy neobsahují trasování zásobníku.

Mezipaměť odkazujících odkazů udržují aktuální dva spouštěče, oba nezávislé na
vlastní 24hodinové periodě katalogu:

- **Synchronizace při čtení** — po udělení souhlasu volá `GET /api/radar/referrals`
  `syncRadarReferrals()` přímo, kdykoli mezipaměť chybí nebo je stará alespoň
  `REFERRALS_STALE_MS` (6 h, `shouldSyncReferralsOnRead()`), a teprve poté obslouží
  odpověď. Díky tomu jsou pevné odkazy „vždy aktuální“ hned při příštím načtení
  dashboardu, bez čekání na časovač na pozadí.
- **Boční synchronizace plánovače** — `radarSchedulerTick()` (`scheduler.ts`)
  samostatně vyhodnocuje zastaralost odkazujících odkazů při stejném hodinovém
  tiknutí používaném pro katalog a v případě potřeby volá
  `syncRadarReferrals()`. Spouští se bez ohledu na to, zda byl v daném tiknutí
  naplánován samotný katalog, a nikdy nemění tvar `RadarTickResult` (jde pouze
  o vedlejší efekt typu best-effort, jehož chyby jsou potlačeny).

### Přístupový objekt

`src/lib/radar/index.ts` exportuje dva přístupové objekty pouze pro čtení. Vrací
prázdné výsledky, když je příznak vypnutý, synchronizace nemá souhlas nebo
mezipaměť chybí či je neplatná.

- `getRadarReferrals()` čte pevné odkazy a kampaně z `radar_referrals_cache`
  a ověřuje je pomocí `RadarReferralsFeedSchema`. `filterLiveCampaigns()` zachová
  kampaně bez data ukončení a ty, jejichž `validUntil` leží v budoucnosti. Kampaň
  z odpovědi zmizí v okamžiku svého ukončení.
- `getDefaultReferralFor(provider)` → odkazující odkaz `fixed` s
  `isDefault: true` pro daného poskytovatele, nebo `null`. Vyhledává pouze ve
  `fixed` — kampaň se nikdy nepoužije jako „výchozí“ odkaz poskytovatele.

Skutečné pravidlo „který odkazující odkaz je pro poskytovatele výchozí“ je
v `findDefaultReferral()` (`src/lib/radar/referrals.ts`), malé čisté funkci
**bez importu DB** — lze ji bezpečně importovat do komponenty `"use client"`.
`getRadarReferrals`/`getDefaultReferralFor` (v `index.ts`) načítají
`@/lib/db/radar`, a proto zůstávají pouze na serveru; dashboard poskytovatelů
importuje přímo `referrals.ts` namísto `index.ts` (viz níže), aby se do prohlížeče
nebalil `better-sqlite3`.

### `GET /api/radar/referrals`

Dodržuje přesně stejné pořadí kontrol jako všechny ostatní trasy Radaru:
`RADAR_ENABLED` vypnuto → `404` (kontroluje se jako první, byte-identická
setrvačnost); neověřený uživatel → `401`; v opačném případě při zastaralé mezipaměti
spustí synchronizaci při čtení (viz výše) a poté vrátí `200` s hodnotou
`{ fixed, campaigns, tier }` — `tier` pochází přímo z řádku mezipaměti
(možná právě obnoveného) a má pouze informativní význam. Feed nikdy
nezprostředkovává přímo — vlastní zdroj trasy neobsahuje volání `fetch(`;
síťová komunikace probíhá výhradně uvnitř `syncRadarReferrals()`, podle stejného
principu používání pouze lokální mezipaměti jako u `/api/radar/catalog`.

### Uživatelské rozhraní dashboardu — karta „Bezplatné kredity“ na `/dashboard/radar`

Využívá existující stránku Radaru
(`src/app/(dashboard)/dashboard/radar/page.tsx`) jako druhou kartu namísto nové
trasy — menší rozsah routování a i18n pro funkci, která je variantou dat, jež
stránka již načítá. Po udělení souhlasu nabízí lišta karet **Katalog**
(stávající tabulka) a **Bezplatné kredity**:

- Karty, jejichž `requiredAction` začíná na `Referral link · Prefer no referral?`, zobrazují
  **Odkaz s doporučením** vedle **Zaregistrovat se** a současně vedle něj **Oficiální stránka (bez doporučení)**.
  Oficiální odkaz je primární, pokud `userBenefit` chybí nebo je `null`. Podmínky programu
  mají vlastní odkaz, pokud je k dispozici.
- Karty, jejichž akce začíná na `No referral ·`, zobrazují pouze oficiální odkaz. Starší
  karty zobrazují své stávající pokyny a odkaz **Uplatnit kredity**.
- Kampaně zobrazují datum ukončení, pokud je k dispozici. Odkazy se otevírají na nové kartě
  s `noopener noreferrer`.

### Hlavička poskytovatele

Název poskytovatele odkazuje na oficiální web. Pokud je k dispozici doporučení,
`ReferralDisclosure` zobrazuje **Odkaz s doporučením** vedle **Zaregistrovat se**. Oficiální stránka
je primární akcí. Podmínky programu mají vlastní odkaz, pokud je k dispozici.

`ProviderDetailPageClient` načítá pevný seznam z `GET /api/radar/referrals`.
Položka Radaru poskytuje odkazy v hlavičce, pokud její druh je `fixo`, `isDefault` je true,
`referralDisclosureOf(requiredAction)` vrací `"referral"` a `officialUrl`
je uvedeno. Její oficiální URL a doporučení mají přednost před odkazy v katalogu.

Pokud žádná položka Radaru nesplňuje podmínky, `resolveProviderHeaderLinks()` použije
`website` z katalogu a volitelné `referral`. To pokrývá vypnutý Radar, synchronizaci bez
souhlasu, prázdnou mezipaměť a poskytovatele bez výchozího doporučení.
Starší odkazy sponzorů používají URL z katalogu.

`ProviderSchema` ověřuje volitelné pole `referral` v konstantách poskytovatelů:

- `url` je HTTPS URL doporučení.
- `userBenefitKey` je klíč v anglických zprávách uživatelského rozhraní nebo `null`.
- `termsUrl` je povinná HTTPS URL s podmínkami programu.

## Jak samostatně hostit zdroj

Fork nebo self-hoster, který chce plnou kontrolu nad katalogem, může publikovat svůj vlastní zdroj, aniž by se dotkl kódu klienta. Může jej obsluhovat jakýkoli statický hostitel, který nastavuje záhlaví odpovědí pro každou cestu.

1. Vytvořte katalog JSON, který vyhovuje `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) s `schemaVersion: 2`. Dejte každému novému snímku vyšší `version` než tomu předchozímu. Viz [Podlaha verze](#version-floor).
2. Podepište přesné bajty souboru pomocí páru klíčů Ed25519. Poskytněte soubor na `GET /v1/catalog/latest` s podpisem base64 v hlavičce odpovědi `x-omniroute-feed-signature`. Publikujte soubor a jeho podpis společně, protože OmniRoute odmítne tělo, které neodpovídá jeho podpisu. Nastavte také `x-omniroute-feed-tier` na `community`. Bez této hlavičky OmniRoute použije pole `tier` podepsaného těla. OmniRoute odešle `x-omniroute-radar-schema: 2` s požadavkem katalogu a statický hostitel jej může ignorovat.
3. Nastavte `RADAR_FEED_URL` na nový základní URL a `RADAR_FEED_PUBKEY` na odpovídající veřejný klíč (base64-DER SPKI nebo PEM) — viz [odkaz env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. S povolenými obrazovkami radaru se přihlaste přes `POST /api/radar/settings` (`{ optIn: true }`).

Nejsou vyžadovány žádné další změny kódu. — `verifyFeedBytes()` automaticky převezme přepsání (`getFeedPublicKeys()` v `src/lib/radar/pinnedKeys.ts`) a porovnání verzí, ověření schématu a pravidla sloučení platí identicky pro samostatně hostovaný zdroj.

Odkazy na doporučení (viz [Odkazy na doporučení (bezplatné kredity)](#referral-links-free-credits) výše) jsou samostatným, volitelným artefaktem: vidlice, která slouží pouze `/v1/catalog/latest` stále plně funguje — `syncRadarReferrals()` degraduje na `{ status: "error" }` na `404` z `/v1/referrals/latest` a mezipaměť jednoduše zůstane prázdná, takže `GET /api/radar/referrals` neustále vrací `{ fixed: [], campaigns: [], tier: null }` místo toho, aby selhal zbytek stránky. Chcete-li také nabízet odkazy na doporučení, podávejte `GET /v1/referrals/latest` vyhovující `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) a podepište jej stejným párem klíčů Ed25519 jako katalogový zdroj.

Propagace využívají volitelný artefakt `GET /v1/promotions/latest`. Podávejte tvar přijatý `parseRadarPromotionsFeed()` v `src/lib/radar/promotionsSchema.ts`. Nastavte záhlaví odpovědi `x-omniroute-feed-tier` na `live` a podepište přesné bajty stejným klíčem.

Intel je volitelný stejným způsobem. Vlastní hostitel může obsluhovat `GET /v1/intel/latest` pomocí `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) a podepisovat přesné bajty pomocí sdíleného klíče Ed25519. `404` z tohoto koncového bodu vymaže místní mezipaměť Intel.

---

## Související dokumentace

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — vzor
  chybových odpovědí, který používají trasy `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — přehled `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

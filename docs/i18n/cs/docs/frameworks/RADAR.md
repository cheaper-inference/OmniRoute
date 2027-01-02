# Radar Free-Model Catalog (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Zdroj pravdy:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`** Hranice důkazů hostované služby:** pravidla na straně serveru popsaná zde byla ověřena 2026-12-18 proti záměrně soukromému serveru Radar v přesné revizi `main@13c768c1649439566a4979a67dc0b388df09d224`. Tato implementace není distribuována v tomto úložišti OSS ; hostovaná dostupnost zůstává samostatným provozním stavem.
>
> **Veřejná stránka:** [radar.omniroute.online](https://radar.omniroute.online/) zobrazuje živý katalog v angličtině, s úplnou tabulkou na [radar.omniroute.online/catalogo](https://radar.omniroute.online/catalogo). Portugalská stránka je [radar.omniroute.online/pt-br/](https://radar.omniroute.online/pt-br/).

Radar je** volitelný doplněk** který překrývá podepsaný, čerstvě upravený katalog bezplatných modelů nad základní linií vydání (`FREE_MODEL_BUDGETS` v `open-sse/config/freeModelCatalog.data.ts`). Existuje proto, že prostředí volné úrovně se pohybuje rychleji, než poskytovatelé kadence vydání — přidávají, zmenšují nebo přerušují bezplatné kvóty mezi vydáními a základní katalog lze aktualizovat pouze při dodání nové verze.

Katalog vydání je k dispozici bez hvězdičky GitHub. Radar obnovuje limity a stav v době čtení a může mezi vydáními přidávat nově objevené modely. Operátoři mohou skrýt a obnovit modely lokálně. Viz [Pravidla sloučení překryvných vrstev v době čtení](#read-time-overlay-merge-rules).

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

<a id="data-sync-is-a-separate-opt-in--the-privacy-promise"></a>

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

Užitná zátěž zdroje je podepsána s Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) ověřuje podpis nad** přesné bajty odezvy** přijaté po drátě — užitečné zatížení není před ověřením nikdy znovu serializováno, takže překódování bajtu po bajtu nemůže tiše zrušit nebo obejít kontrolu podpisu. Selhání ověření (`invalid_signature`) přeruší synchronizaci dříve, než bude datová část analyzována nebo uložena do mezipaměti.

### Připnutý veřejný klíč + rotace

Ověřovací veřejné klíče jsou připnuty v `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Klíč, který podepisuje dnes, je na prvním místě a za ním je již připnut offline rezervní klíč, takže rotace nečeká na vydání klienta. Zdroj ověří, když jakýkoli připnutý klíč přijme svůj podpis. Při rotaci se nový podpisový klíč přesune dopředu a starý zůstane, dokud nebudou znovu podepsány všechny kanály uložené v mezipaměti. `RADAR_FEED_PUBKEY` nahradí celé pole, takže vidlice nedědí rezervní klíč.

### Přepisy prostředí šetrné k vidlici

Dvě varianty env umožňují forky a self-hostery nasměrovat klienta na jejich vlastní zdroj namísto výchozí služby OmniRoute — viz [Jak samostatně hostovat zdroj](#how-to-self-host-a-feed) níže:

| Var                 | Účel                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Přepíše základ zdroje URL (výchozí `https://radar.omniroute.online`).                                   |
| `RADAR_FEED_PUBKEY` | Přepíše připnutý veřejný klíč (base64-DER SPKI nebo PEM) a nahradí vestavěné pole tímto jediným klíčem. |

### Verze podlaha

`syncRadar()` porovnává podepsaný `version` staženého katalogu s verzí uloženou v mezipaměti. `compareVersions()` čte `YYYY.MM.DD.n` po jedné číselné složce. Vyšší verze nahrazuje mezipaměť. Starší nebo stejná verze vrátí `{ status: "stale" }` a obsah uložený v mezipaměti zůstane. To zabrání kompromitovanému nebo nesprávně nakonfigurovanému koncovému bodu zdroje vrátit klienta zpět ke staršímu datovému obsahu. Stejná verze podávaná se stejnou úrovní stále obnovuje `fetchedAt`.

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

1. Kontrola před výstupem `Content-Length` zcela vynechá čtení těla, když záhlaví již deklaruje hodnotu přes čepici.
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

`GET /health` zdroje hlásí `starGate` se `mode` (`off` nebo `enforce`) a `enforceAfter` (časové razítko nebo `null`). Přístup se změní pouze tehdy, když informační server nastaví `mode` na `enforce` a bylo dosaženo jakéhokoli časového razítka `enforceAfter`. Pokud je `enforceAfter` nastaveno na `null`, vynucení začne okamžitě.

Jakmile začne prosazování, aktualizace živého katalogu, propagace, nabídky a Intel vyžadují hvězdičku na [úložišti OmniRoute GitHub](https://github.com/cheaper-inference/OmniRoute). Veřejné stránky, katalogové součty a metodika, doporučení a stav krmiva jsou otevřené bez hvězdičky. Katalog vydání také zůstává k dispozici. Směrování, `/v1/models` a `auto` používají katalog vydání.

### Autorizovat a ověřovat

1. Vybrat** Odemkněte pomocí GitHub** na řídicím panelu Radar nebo Free Tiers, když se objeví karta pro odemknutí. V terminálu spusťte `omniroute radar star`.
2. Zadejte zobrazený kód na [github.com/login/device](https://github.com/login/device) a autorizujte zařízení. Tok zařízení GitHub nevyžaduje žádné rozsahy OAuth.
3. OmniRoute odešle token na server radaru. Radar zkontroluje vaši hvězdu a vrátí podepsaný průkaz. Když je kontrola úspěšná a synchronizace je povolena, řídicí panel se znovu pokusí o synchronizaci. Pokud radar nemůže hvězdu najít, označte úložiště hvězdičkou a vyberte** Zkontrolujte znovu** nebo použijte `--recheck` k opětovnému použití uloženého tokenu.

Když poslední `GET /health` nahlásilo `mode` jako `off`, není potřeba žádná hvězdička. `omniroute radar star` a `--recheck` to řeknou a odejdou s kódem 0, bez přihlášení GitHub nebo požadavku na Radar.

OmniRoute volá `POST https://github.com/login/device/code` pro vyžádání kódu a `POST https://github.com/login/oauth/access_token` pro dotazování na token. Radar zpracovává hvězdicovou kontrolu úložiště na svém informačním serveru. Během synchronizace se OmniRoute pokusí obnovit průchod těsně před vypršením platnosti nebo poté, co zdroj hlásí, že vypršela.

### Skladování a odstraňování

OmniRoute ukládá průchod, token GitHub, přihlášení a vypršení platnosti průchodu v místní tabulce SQLite `radar_settings`. Při konfiguraci `STORAGE_ENCRYPTION_KEY` zašifruje průchod a token v klidu. Bez tohoto klíče je uloží jako prostý text. Informační server neuchová token ani předání.

Chcete-li odebrat autorizaci, spusťte `omniroute radar star --forget` nebo odešlete ověřené `DELETE /api/radar/star` na řídicí panel. Oba vymažou uložený průkaz a token spolu s přihlášením a vypršením platnosti průkazu. Vypnutím synchronizace radaru je také vymažete.

### možnosti CLI

| Volba       | Chování                                                        |
| ----------- | -------------------------------------------------------------- |
| `--status`  | Zobrazit aktuální stav odemknutí.                              |
| `--forget`  | Vymažte místní oprávnění.                                      |
| `--recheck` | Znovu ověřte hvězdu pomocí uloženého tokenu.                   |
| `--json`    | Výsledek zapište jako JSON. Odešlete výzvu zařízení na stderr. |

Pro každé vyvolání použijte jeden z `--status`, `--forget` nebo `--recheck`. `--json` lze kombinovat s kterýmkoli z nich.

### Trasy místního panelu

Tyto trasy vyžadují ověření a povolený příznak `RADAR_ENABLED`.

| Metoda   | Trasa                     | Chování                                               |
| -------- | ------------------------- | ----------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Spusťte autorizaci zařízení a vraťte uživatelský kód. |
| `POST`   | `/api/radar/star/poll`    | Vyžádejte si autorizaci a ověřte hvězdičku.           |
| `POST`   | `/api/radar/star/recheck` | Ověřte hvězdičku pomocí uloženého tokenu.             |
| `DELETE` | `/api/radar/star`         | Vymažte uloženou autorizaci.                          |

`start` a `recheck` odpoví `409` kódem `star_not_required` když poslední hlášené `mode` je `off`.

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

## Místní povrchy — nikdy nejsou proxy zdroje

Rodiny místních radarových tras pod UI pod `src/app/api/radar/`:

| Trasa                                 | Metoda | Účel                                                                                                                                  |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Vrátí sloučený katalog (`getRadarCatalog()`) z místní mezipaměti.                                                                     |
| `/api/radar/sync`                     | POST   | Spouští `syncRadar()` na straně serveru; vrátí výsledný stav.                                                                         |
| `/api/radar/settings`                 | GET    | Vrátí `{ optIn }`.                                                                                                                    |
| `/api/radar/settings`                 | POST   | Nastaví přihlášení ze `{ optIn: boolean }`.                                                                                           |
| `/api/radar/referrals`                | GET    | Vrátí `{ fixed, campaigns, tier }` z místní mezipaměti — viz [odkazy](#referral-links-free-credits) níže.                             |
| `/api/radar/promotions`               | GET    | Vrátí `{ promotions, meta }` z místní mezipaměti propagace.                                                                           |
| `/api/radar/promotions/sync`          | POST   | Po přihlášení spouští `syncRadarPromotions()` na straně serveru.                                                                      |
| `/api/radar/promotions/{id}/feedback` | POST   | Odešle anonymní hlas `works` nebo `ended` když je přihlášen k synchronizaci radaru.                                                   |
| `/api/radar/offers`                   | GET    | Vrátí aktivní položky z mezipaměti starších nabídek.                                                                                  |
| `/api/radar/offers/sync`              | POST   | Po přihlášení spouští `syncRadarOffers()` na straně serveru.                                                                          |
| `/api/radar/intel`                    | GET    | Vrátí ověřený místní Intel a metadata jeho mezipaměti.                                                                                |
| `/api/radar/intel/sync`               | POST   | Spustí `syncRadarIntel()` na straně serveru, když se přihlásíte.                                                                      |
| `/api/radar/status`                   | GET    | Vrátí místní stav settings/cache pouze pro čtení pro katalog, doporučení, nabídky a Intel bez tajemství.                              |
| `/api/radar/sync-all`                 | POST   | Spouští synchronizaci na straně serveru pro katalog, doporučení, starší nabídky, propagační akce a Intel. Vrátí stav pro každý zdroj. |
| `/api/radar/local-model-state`        | GET    | Seznamy přetrvávají přepisy a náhrobky pro ovládací prvky edit/restore.                                                               |
| `/api/radar/local-model-state`        | PATCH  | Nastaví nebo vymaže ověřená pole přepsání `displayName`/`enabled`.                                                                    |
| `/api/radar/local-model-state`        | PUT    | Vytvoří nebo odstraní náhrobek pomocí `{ provider, modelId, tombstoned }`.                                                            |
| `/api/radar/local-model-state`        | DELETE | Vymaže upravitelná pole přepsání a zachová všechny náhrobky.                                                                          |

Prohlížeč komunikuje s místním serverem OmniRoute. Stahování zdrojů probíhá na straně serveru v `src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` a `intelSync.ts`.

Všechny koncové body radaru vracejí `404` když je `RADAR_ENABLED` vypnuto (viz [příznak](#flag-radar_enabled-default-off) výše), a směrují chybové reakce přes `buildErrorBody()`/`sanitizeErrorMessage()` podle pravidla dezinfekce chyb celého úložiště (`docs/security/ERROR_SANITIZATION.md`).

### Autentizace

Všechny koncové body Radaru vyžadují ověření prostřednictvím `isAuthenticated()` (`src/shared/utils/apiAuth.ts`) — souboru cookie relace dashboardu nebo klíče API v rozsahu správy, stejné brány, která chrání zbytek `/api/settings/*`. Kontrola `404` s příznakem se vždy spustí** před** kontrola auth, takže instalace s vypnutým `RADAR_ENABLED` zůstane bajtově identická (žádná výzva k ověření jen proto, aby se zjistilo, že povrch neexistuje); jakmile je příznak zapnutý, neověřený požadavek získá `401` před čtením nebo zápisem DB.

`GET /api/free-tier/summary` obsluhuje katalog volné vrstvy používaný řídicím panelem. Aktuální překrytí radaru je dostupné každému volajícímu. Katalog verzí slouží jako záložní zdroj, když aktuální překryvná vrstva není k dispozici. Stávající součty a `perModel` ctí `?excludeTosAvoid=1`. Využití instance a zbývající tokeny jsou dostupné pouze s ověřením.

- `source` udává `kind` katalogu (`release` nebo `radar`), `version`, `generatedAt` a `servedAt` v UTC. Pro vydání je `version` `null` a `generatedAt` je datum úpravy katalogu vydání.
- `realTokens` počítá způsobilé opakující se tokeny s každou sdílenou kvótou započtenou jednou, s výjimkou položek ToS-`avoid`. `socialGatedTokens` hlásí samostatný součet za sociálními branami. Oba používají obsluhovaný katalog a aplikují pravidla veřejného nadpisu bez ohledu na filtr dotazu.
- `rowSum` obsahuje metodu `row-sum-v1`, `liveTokens`, `retiredTokens`, `totalTokens` a `retiredShare`. Přidává opakující se kvóty řádek po řádku, včetně vhodných ukončených nabídek. `rowSumSource` identifikuje výpočet feedu nebo vydání. Chybějící nebo nepodporovaná metoda zdroje používá výpočet vydání. Klienti by měli zobrazovat součet řádků vedle `realTokens` pouze v případě, že `rowSumSource` odpovídá `source.kind`.
- `priceReference` je `{ yearlyUsd, lifetimeUsd, checkedAt }` když podávaný radarový zdroj obsahuje platnou referenci. Jinak je to `null`. `checkedAt` používá `YYYY-MM-DD`.
- Každý řádek `perModel` obsahuje `inRelease` pro členství v dodávaném katalogu bezplatných modelů a `routable` pro členství poskytovatele v místním registru.
- `activePromotions` hlásí `{ tokens, count, nextExpiry, asOf }` z místní mezipaměti propagace. Je to `null`, když je radar vypnutý nebo není k dispozici mezipaměť. Pravidla způsobilosti jsou uvedena v části [Promo akce](#promotions).

### Jak poslat potenciálního zákazníka propagace

Chcete-li nám říci o nabídce poskytovatele, použijte [formulář pro zájemce o akci Radar na GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml). Zadejte název poskytovatele, odkaz na nabídku na jeho vlastním webu a co nabídka obsahuje. Pokud poskytovatel žádnou stránku s nabídkou nemá, uveďte odkaz na jeho domovskou stránku a v podrobnostech vysvětlete, kde jste nabídku viděli.

Přidejte datum ukončení, pokud jej znáte, kde jste nabídku viděli, a samostatný odkaz na zdroj, pokud jej máte. Vyplňte obě potvrzení. Zaškrtávací políčko odměny je volitelné. Pole odkaz na doporučení a podmínky programu doporučení jsou nepovinná i veřejná.

Osoba kontroluje každého potenciálního zákazníka před zveřejněním jakékoli nabídky.

### Nabídne klubovou politiku

1. Příspěvek je vodítko, ne důkaz. Každou nabídku kontrolujeme, než se dostane na seznam. Pokud jej najdeme na vlastním webu poskytovatele, získá odznak „Ověřeno“ a datum, které jsme zkontrolovali. Pokud ho tam nenajdeme, může být stále na seznamu označený jako neověřený.
2. Co získáte: kredity za registraci, opakující se kredity, časově omezené akce, modely, které jsou po omezenou dobu zdarma, bonusy z oficiálního programu doporučení poskytovatele a nabídky, které jsme si sami vyjednali.
3. Co se nikdy nedostane dovnitř: kódy třetích stran, sdílené klíče, zkrácené odkazy, odkazy mimo doménu poskytovatele, triky s více účty, mezery ve fakturaci, nabídky „připoj peněženku“ a vše, co potřebuje software třetích stran. Pouze skutečné nabídky. Žádné triky.
4. Některé odkazy jsou odkazy na doporučení. Většina je naše. Pokud navrhnete nabídku, kterou schválíme, a zašlete s ní váš vlastní odkaz na doporučení, zobrazíme váš odkaz v této nabídce po dobu 7 dnů, pokud podmínky programu umožňují veřejné zveřejňování. Poté se nabídka vrátí zpět na náš odkaz nebo na oficiální stránku. U každého odkazu je vedle tlačítka uvedeno „Odkaz na doporučení“ a vedle něj je oficiální odkaz. Uvádíme pouze programy doporučení, jejichž podmínky umožňují veřejné zveřejňování.
5. Propagace nemění naše bezplatná čísla. Když je promoakce aktivní, zobrazuje se jako označený doplněk nad oficiálním číslem a po skončení promo akce zmizí. Do tohoto navíc se započítávají pouze akce, které poskytovatel uvádí v tokenech. Dolarové kredity zůstávají v dolarech.
6. Boti najdou pouze nabídky. Každá osoba schvaluje jednu po druhé. Robot zruší nabídku pouze tehdy, když vyprší její platnost nebo když je stránka, kterou jsme zkontrolovali, nefunkční dvakrát za sebou.
7. Ve výchozím nastavení neuchováváme jméno, popisovač ani text toho, kdo poslal potenciálního zákazníka. Chcete odměnu? Zaškrtněte políčko ve formuláři pro zájemce, přidejte svůj doporučující odkaz nebo obojí. První osoba, která odešle nabídku, která se ukáže jako platná, získá odměnu, jakmile bude nabídka aktivní. Odkaz na doporučení, který zašlete, zůstane v nabídce po dobu 7 dní (viz bod 4) a vše, co program zaplatí za registraci, bude k vám. Obě pole doporučení jsou veřejná, stejně jako zbytek problému.
8. Kdokoli může označit nabídku jako „funguje“ nebo „ukončena“. Počty se objeví na kartě a resetují se, když se nabídka změní nebo ji člen týmu znovu schválí. Tři nebo více „ukončených“ hlasů, které převyšují „funguje“, přesunou nabídku na přední stranu našich šeků a přidejte poznámku „kontrolujeme“. Hlasy nikdy nepromítnou nabídku. Neukládáme, kdo hlasoval. Při hlasování zůstane pouze kódovaná ID a limit proti zneužití obsahuje kódovanou formu vaší adresy IP po dobu 10 minut.

---

## Propagační akce

OTEVŘENO** Propagační akce** v Radaru, abyste viděli nabídky z podepsaného kanálu `GET /v1/promotions/latest`. Stránka řídicího panelu je `/dashboard/radar/offers`. Skryje položky v čase jejich ukončení a zobrazí data zahájení a ukončení, když je zdroj dodává.

Na každé kartě jsou uvedeny podmínky, včetně bran, jako je požadovaná karta nebo telefonní číslo. Nabídky dostupné pouze v nástroji poskytovatele nesou** Pouze uvnitř nástroje** odznak. Karty ukazují** Ověřeno na stránce poskytovatele** nebo** Neověřeno** na základě `verified`. Datum kontroly se zobrazí samostatně po** Kontrolováno na stránce poskytovatele** nebo** Kontrolováno ručně** , v závislosti na metodě kontroly. Kredity uvedené v dolarech jsou zobrazeny v dolarech. Když má karta odkaz na doporučení,** Odkaz na doporučení** se objeví vedle** Zaregistrujte se** . The** Oficiální stránka (bez doporučení)** odkaz je vedle něj.

Prohlížeč přečte `GET /api/radar/promotions`, aby načetl místní mezipaměť. Může požádat o obnovení prostřednictvím `POST /api/radar/promotions/sync`. `syncRadarPromotions()` stáhne zdroj po přihlášení a před analýzou a uložením datové části do mezipaměti ověří podpis. Hodinový plánovač aktualizuje mezipaměť propagací, jakmile je stará alespoň šest hodin. Stejná verze zdroje aktualizuje čas načtení. Selhání aktualizace ponechá mezipaměť k dispozici.

`GET /api/free-tier/summary` počítá aktivní propagace samostatně v `activePromotions`. Nabídka se kvalifikuje, pokud začala, má budoucí datum ukončení, poskytuje tokeny API a nemá žádné brány. Součet akceptuje denní, měsíční a jednorázové tokenové částky. Denní množství použijte 30 dní. U každého poskytovatele je součtem nejvyšší způsobilá částka. Mohou se kvalifikovat oba stavy ověření. Opakující se číslo, `rowSum` a `socialGatedTokens` jsou vypočteny z katalogu volných vrstev.

Nabídky používají svůj vlastní podepsaný artefakt, `GET /v1/offers/latest` a samostatnou mezipaměť. `syncRadarOffers()` stáhne zdroj, když je povolen příznak funkce a operátor se přihlásil. Po ukončení bude zdroj také vyžadovat platný radarový průkaz.

---

## Radar Intel, odznak podporovatele a CLI

Intel je podepsaný artefakt na `GET /v1/intel/latest`. Uzavřený `RadarIntelFeedSchema` přijímá pouze hodnocení ELO vlastněná Radarem odvozená soukromým kurátorem z potvrzených srovnání a faktické katalogové delty age/count odvozené z podepsaných snímků katalogu. Metodika je pevně stanovena na počáteční rating 1000 a K = 32. Prázdné pořadí je platné, pokud nebylo potvrzeno žádné srovnání; klient nikdy žádnou nesyntetizuje.

`syncRadarIntel()` stáhne zdroj po přihlášení a před ověřením schématu ověří přesné bajty odezvy pomocí Ed25519. Po přerušení vyžaduje přenos také platný radarový průkaz. Novější verze nahradí místní snímek a stejná verze aktualizuje pouze čas načtení. Upstream `404` vrátí `{ status: "unpublished" }` a vymaže mezipaměť Intel. Jiné chyby HTTP zachovávají mezipaměť. Hlavní stránka Radar zobrazuje odkaz Intel, když místní stav hlásí dostupnou mezipaměť. Otevření `/dashboard/radar/intel` přímo zobrazí prázdný stav, když není k dispozici žádný snímek.

Odznak `radar-supporter` uznává rané příznivce radaru. Stávající ocenění zůstávají zaznamenána. Synchronizace radaru již nevydává odznak.

CLI odhaluje `omniroute radar status` a `omniroute radar sync`. Oba komunikují s místním OmniRoute API. `status` čte `GET /api/radar/status`. `sync` odešle jedno `POST /api/radar/sync-all` a vytiskne výsledek pro každý kanál.

---

## Odkazy na doporučení (kredity zdarma)

Radar synchronizuje odkazy na doporučení ze samostatného zdroje `GET /v1/referrals/latest` podle vlastního plánu. Zdroj je otevřený bez hvězdičky GitHub.

```ts
// GET /v1/referrals/latest response body (Ed25519-signed, same pinned key as
// the catalog feed):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — the time of the publication that wrote this file
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure extends RadarReferral with optional disclosure fields.
```

Tělo nenese žádné pole `tier`. Záhlaví odpovědi `x-omniroute-feed-tier` je zdrojem obsluhované vrstvy (`referralsSync.ts::syncRadarReferrals`); hlavička absent/unrecognized degraduje na `"community"`, což je nejméně privilegovaný předpoklad. `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) ověřuje celé tělo. Oba seznamy používají `RadarReferralWithDisclosureSchema`, které rozšiřuje `RadarReferralSchema` o volitelná pole `officialUrl`, `userBenefit`, `projectBenefit` a `termsUrl`. Analyzátor ignoruje chybně naformátované volitelné pole a ponechá zbytek položky. Každé doporučení URL musí používat HTTPS.

Pole `referrals` vložené do katalogu OLD na `RadarFeedSchema` (`feedSchema.ts`) je zachováno pro zpětnou kompataci s již uloženými kanály katalogu, ale `getRadarReferrals()` je již nečte — viz [Accessor](#accessor) níže.

### Synchronizovat

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) zpracovává síťové požadavky na doporučení. Vrací `disabled` když je příznak vypnutý, a `opt_out` když je vypnutá synchronizace. Stahuje `${RADAR_FEED_URL}/v1/referrals/latest` pomocí stejných přepsání větve `RADAR_FEED_URL` a `RADAR_FEED_PUBKEY` jako katalog. Zdroj doporučení zůstává otevřený bez radarového povolení. Klient ověří podpis Ed25519 přes přesné bajty odpovědi (`verifyFeedBytes`), ověří zdroj proti `RadarReferralsFeedSchema` a uloží jej do mezipaměti v tabulce `radar_referrals_cache` (migrace `142_radar_referrals_cache.sql`), odděleně od `radar_feed_cache`. Omezení odezvy 10 MB a podlaha `generatedAt` odmítají příchozí zdroj starší než ten uložený v mezipaměti a chrání před přehráním staršího podepsaného artefaktu. Je akceptováno stejné časové razítko: oficiální hostitel publikuje jeden soubor doporučení na publikaci, obslouží se úrovní `community` a razítkem `generatedAt` této publikace, takže opětovné načtení stejné publikace vrátí stejné časové razítko. Never throws — vždy vrátí objekt status; chyby nikdy nenesou trasování zásobníku v `reason`.

Dva spouštěče udržují mezipaměť doporučení teplou, obě nezávislé na vlastní 24hodinové kadenci katalogu:

- **Sync-on-read** — po přihlášení `GET /api/radar/referrals` zavolá `syncRadarReferrals()` inline, kdykoli mezipaměť chybí nebo je alespoň `REFERRALS_STALE_MS` stará (6h, `shouldSyncReferralsOnRead()`), před odesláním odpovědi. To je důvod, proč jsou pevná spojení „vždy aktuální“ pro další načtení řídicího panelu, aniž by bylo nutné čekat na jakýkoli časovač na pozadí.
- **Boční synchronizace plánovače** — `radarSchedulerTick()` (`scheduler.ts`) nezávisle vyhodnocuje stagnaci doporučení na stejném hodinovém ticku použitém pro katalog a volá `syncRadarReferrals()` když je splatný. Toto se spustí bez ohledu na to, zda byl daný katalog způsoben zaškrtnutím, a nikdy to neovlivní tvar `RadarTickResult`(pouze vedlejší efekt nejlepšího úsilí, spolknutý při chybě).

### Příslušenství

`src/lib/radar/index.ts` exportuje dva přístupové objekty pouze pro čtení. Vracejí prázdné výsledky, když je příznak vypnutý, synchronizace nemá souhlas nebo mezipaměť chybí nebo je neplatná.

- `getRadarReferrals()` čte pevné odkazy a kampaně ze `radar_referrals_cache` a ověřuje je pomocí `RadarReferralsFeedSchema`. `filterLiveCampaigns()` uchovává kampaně bez data ukončení a ty, jejichž `validUntil` je v budoucnosti. Kampaň odejde z odezvy v čase jejího ukončení.
- `getDefaultReferralFor(provider)` → doporučení `fixed` se `isDefault: true` pro daného poskytovatele nebo `null`. Kampaň se nikdy nepoužije jako „výchozí“ odkaz poskytovatele pouze při pohledu na `fixed` —.

Skutečné pravidlo „které doporučení je výchozí pro poskytovatele“ žije v `findDefaultReferral()` (`src/lib/radar/referrals.ts`), malé čisté funkci s** žádný import DB** — je bezpečné importovat do komponenty `"use client"`. `getRadarReferrals`/ `getDefaultReferralFor` (v `index.ts`) vtáhne `@/lib/db/radar`, a proto zůstane pouze server; dashboard poskytovatele importuje `referrals.ts` přímo místo `index.ts` (viz níže), aby se zabránilo sdružování `better-sqlite3` do prohlížeče.

### `GET /api/radar/referrals`

Dodržuje přesně stejné pořadí brány jako každá jiná trasa radaru: `RADAR_ENABLED` off → `404` (kontrolováno jako první, setrvačnost identická v bytech); neověřený → `401`; jinak spouští synchronizaci při čtení (viz výše), když je zastaralá, pak `200` s `{ fixed, campaigns, tier }` — `tier` přichází přímo z (pravděpodobně právě obnoveného) řádku mezipaměti a je čistě informativní. Nikdy nezastupuje přímo server zdroje — vlastní zdroj trasy neobsahuje žádné volání `fetch(` ; síť se vždy odehrává pouze uvnitř `syncRadarReferrals()`, stejný princip pouze místní mezipaměti jako `/api/radar/catalog`.

### Dashboard UI — karta „Kredity zdarma“ na `/dashboard/radar`

Znovu použije stávající stránku Radar (`src/app/(dashboard)/dashboard/radar/page.tsx`) jako druhou kartu místo nové trasy — less routing/i18n povrchu pro funkci, která je variací dat, která již stránka načítá. Jakmile se přihlásíte, lišta karet nabídne** Katalog** (stávající tabulka) a** Zdarma kredity** :

- Ukazují se karty, jejichž `requiredAction` začíná na `Referral link · Prefer no referral?`** Odkaz na doporučení** vedle** Zaregistrujte se** , s** Oficiální stránka (bez doporučení)** vedle ní. Oficiální odkaz je primární, když chybí `userBenefit` nebo `null`. Podmínky programu mají svůj vlastní odkaz, pokud jsou k dispozici.
- Karty, jejichž akce začíná `No referral ·` ukazují pouze oficiální odkaz. Starší karty zobrazují své stávající pokyny a a** Nárokujte si kredity** odkaz.
- Kampaně zobrazují datum ukončení, pokud jsou k dispozici. Odkazy se otevírají na nové kartě pomocí `noopener noreferrer`.

### Záhlaví poskytovatele

Název poskytovatele odkazuje na oficiální web. Když je k dispozici doporučení, zobrazí se `ReferralDisclosure`** Odkaz na doporučení** vedle** Zaregistrujte se** . Oficiální stránka je primární akcí. Podmínky programu mají svůj vlastní odkaz, pokud jsou k dispozici.

`ProviderDetailPageClient` čte pevný seznam z `GET /api/radar/referrals`. Záznam Radar poskytuje odkazy záhlaví, když je jeho druh `fixo`, `isDefault` je pravdivý, `referralDisclosureOf(requiredAction)` vrací `"referral"` a `officialUrl` je přítomen. Jeho oficiální URL a doporučení mají přednost před odkazy na katalog.

Pokud se žádná položka radaru nekvalifikuje, `resolveProviderHeaderLinks()` použije katalog `website` a volitelné `referral`. To zahrnuje deaktivovaný radar, synchronizaci bez souhlasu, prázdnou mezipaměť a poskytovatele bez výchozího doporučení. Odkazy starších sponzorů používají katalog URL.

`ProviderSchema` ověřuje volitelné pole `referral` na konstantách poskytovatele:

- `url` je doporučení HTTPS URL.
- `userBenefitKey` je klíč v anglických zprávách UI nebo `null`.
- `termsUrl` je požadovaný HTTPS URL pro podmínky programu.

---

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

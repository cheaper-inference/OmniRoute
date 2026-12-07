# Radar Free-Model Catalog (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Zdroj pravdy:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Hranica dôkazov pre hosťovanú službu:** pravidlá na strane servera opísané v tomto dokumente boli overené
> 2026-09-01 voči zámerne privátnemu serveru Radar na presnej revízii
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Táto implementácia nie je distribuovaná v
> tomto OSS repozitári; dostupnosť hosťovanej služby zostáva samostatným prevádzkovým stavom.

Radar je **voliteľný doplnok**, ktorý na základ vydania (`FREE_MODEL_BUDGETS` v
`open-sse/config/freeModelCatalog.data.ts`) vrství podpísaný, čerstvo kurátorovaný katalóg
bezplatných modelov. Existuje preto, že prostredie bezplatnej úrovne sa mení
rýchlejšie než frekvencia vydávaní — poskytovatelia medzi vydaniami pridávajú, zmenšujú
alebo rušia bezplatné kvóty a základný katalóg možno obnoviť iba pri vydaní novej verzie.

Katalóg vydania je dostupný bez označenia GitHubu hviezdičkou. Radar obnovuje limity a
stav v čase čítania a medzi vydaniami môže pridávať novo objavené modely. Prevádzkovatelia
môžu modely lokálne skryť a obnoviť. Pozrite si [Pravidlá zlúčenia prekrytia v čase čítania](#read-time-overlay-merge-rules).

---

## Stav doručenia

| Oblasť            | Správanie klienta                                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Podpísaný katalóg | `RADAR_ENABLED` sprístupňuje Radar. Aktivácia umožňuje sťahovanie zo servera s overením Ed25519, lokálnym ukladaním do vyrovnávacej pamäte a prepísaním modelu pri čítaní. |
| Referenčné odkazy | Samostatný podpísaný kanál poskytuje pevné odkazy a kampane podľa vlastného plánu obnovovania.                                                                             |
| Propagácie        | Podpísaný kanál poskytuje stránku Propagácie. Karty zobrazujú sumu, podmienky, dátumy a stav overenia.                                                                     |
| Intel             | Samostatný podpísaný kanál poskytuje rebríčky, aktuálnosť katalógu a pohyby v katalógu. Stránka Radar odkazuje na Intel, keď je k dispozícii vyrovnávacia pamäť.           |
| CLI               | Príkazy `omniroute radar status` a `omniroute radar sync` používajú lokálne API.                                                                                           |

---

## Čítačka verejných oznámení

Generická čítačka oznámení je oddelená od príznaku funkcie Radar. Domovská stránka informačného panela a
prehliadač Changelog načítavajú verejný súbor `news.json` z repozitára prostredníctvom obyčajnej požiadavky
`GET` na `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Neposielajú žiadne nastavenie Radaru, výzvu,
konfiguráciu poskytovateľa, záznam o použití ani stav lokálneho odmietnutia.

`news.json` používa uzavretú schému v2 implementovanú funkciou `parseNewsPayload()`:

- `schemaVersion: 2` a kolekciu `items[]` s obmedzenou veľkosťou;
- stabilné, jedinečné hodnoty `id` oznámení;
- explicitné polia `active` a `publishedAt` vo formáte ISO;
- povinný anglický text s voliteľným lokalizovaným textom;
- voliteľné odkazy HTTPS bez potreby poverení a ikonu zo zoznamu povolených;
- výber najnovšieho aktívneho oznámenia ako prvého, náhradný výber jazyka v angličtine a lokálne odmietnutie podľa ID.

Analyzátor dočasne prijíma bývalý jednotný tvar `{ active, title, message, ... }`, aby staršie forky mohli
vykonať migráciu bez nefunkčného zobrazenia Changelog. Neplatné informačné kanály sú neaktívne. Položka
spustenia Radaru sa dodáva s `active: false`; zmena na `true` je samostatnou akciou vydania po zlúčení a
nasadení a nemení `RADAR_ENABLED` ani nezávislé prihlásenie na synchronizáciu informačného kanála.

### Závažnosť a vypršanie platnosti (v3, voliteľné)

Keď je príznak funkcie `ANNOUNCEMENT_SEVERITY_ENABLED` zapnutý (predvolene je vypnutý), čítačka rozumie aj
reprezentácii v3 toho istého kanála, publikovanej v `public/announcements/v3.json`
(`NEWS_V3_JSON_URL` v `src/shared/utils/releaseNotes.ts`). Keď je príznak vypnutý, informačný panel číta
iba `news.json`, presne ako vyššie, a nikdy nepožaduje súbor v3.

`parseSeverityNewsPayload()` overuje uzavretú schému v3:

- `schemaVersion: 3`, rovnaké polia položiek ako vo v2, plus povinná `severity` s hodnotou `info`, `warning`
  alebo `critical` a voliteľné `expiresAt` (dátum a čas vo formáte ISO, po `publishedAt`);
- položka `critical` musí obsahovať `expiresAt`; neexistuje blokujúce modálne okno, kritická položka je
  zvýraznený banner, ktorý možno odmietnuť;
- rovnaké obmedzenia ako vo v2: jedinečné ID, odkazy HTTPS bez potreby poverení, ikona zo zoznamu
  povolených a povinný anglický text.

Pravidlá načítania (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- požiadavka v3 je požiadavka `GET` bez poverení s limitom veľkosti v bajtoch (64 KiB) a časovým limitom (5 s);
- platný informačný kanál v3 je nadradený vrátane prázdneho informačného kanála, takže odvolanie publikované
  vo v3 nevráti položku v2; nedostupný, príliš veľký alebo neplatný súbor v3 použije ako záložný zdroj
  `news.json`;
- v2 a bývalý jednotný tvar si zachovávajú svoje správanie a načítavajú sa ako `info`;
- položka je viditeľná, kým platí `publishedAt <= now < expiresAt`; informačný panel vykoná nové vyhodnotenie
  v nasledujúcom okamihu publikovania alebo vypršania platnosti (`nextNewsTransitionMs()`), takže časovo
  obmedzené oznámenie opustí otvorenú stránku bez obnovenia alebo novej požiadavky;
- Domov zobrazuje jedno oznámenie zoradené podľa závažnosti a potom podľa dátumu, pričom vynecháva odmietnuté
  ID (odmietnutie zostáva viazané na ID); karta noviniek v Changelog zachováva chronologické poradie a pri
  každej položke uvádza jej závažnosť.

Súbor v3 musí zachovávať rovnaké ID a stav aktivácie ako `news.json` (položky Radaru zostávajú
`active: false`); toto overuje `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Príznak: `RADAR_ENABLED` (obrazovky sú predvolene zapnuté; synchronizácia je voliteľná)

Príznak funkcie `RADAR_ENABLED` predvolene zobrazuje obrazovky Radaru
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategória `policies`,
`defaultValue: "true"`). Sťahovanie informačného kanála vyžaduje samostatný súhlas.

**Keď je príznak explicitne vypnutý:**

- Čítanie a zápis do rozhrania Radar API vracajú `404` ešte pred autentifikáciou vrátane koncových bodov lokálneho stavu modelu.
- Katalóg Radaru, kombinácie, ponuky a stránky Intel vykresľujú `notFound()`.
  Sprievodca nastavením zobrazí správu o vypnutom príznaku, keď sa pokúsi načítať poskytovateľa.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) vracia nezmenený základ —
  rovnaký počet položiek, rovnaké hodnoty, pričom každá položka je označená
  `origin: "baseline"` — a nikdy nečíta vyrovnávaciu pamäť informačného kanála.
- Každý synchronizačný modul vráti `{ status: "disabled" }` ešte pred kontaktovaním služby informačného kanála.

---

## Synchronizácia údajov je SAMOSTATNE voliteľná — záväzok ochrany súkromia

Voliteľná synchronizácia sa ukladá v `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migrácia `136_radar_cache_settings.sql`). `syncRadar()` kontroluje príznak a súhlas pred kontaktovaním služby feedov:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Pred aktiváciou voliteľnej synchronizácie zostáva plánovač nečinný, katalóg poskytuje základnú verziu vydania
a čítačky feedov neposkytujú údaje ani metadáta z vyrovnávacej pamäte.

Keď sú príznak aj voliteľná synchronizácia zapnuté, synchronizácia na strane servera sťahuje publikované feedy Radar
cez HTTPS. Požiadavka katalógu používa `x-omniroute-radar-schema: 2`. Prevádzkovatelia vlastných inštalácií môžu
publikovať samostatne podpísaný artefakt v1 pre klientov, ktorí vynechajú hlavičku schémy.

Služba feedov vidí zdrojovú IP adresu. Ak autorizujete [odomknutie hviezdičkou](#star-unlock),
OmniRoute odošle token GitHubu službe Radar iba na overenie hviezdičky. Pri každej synchronizácii katalógu,
akcií, ponúk alebo Intel odošle uložený preukaz, ktorý obsahuje vaše ID používateľa GitHubu a prihlasovacie meno.
Požiadavky na stav a odporúčania neobsahujú žiadny preukaz.

Synchronizácia Radar nikdy neodosiela prompty, odpovede, konverzácie, prihlasovacie údaje poskytovateľov,
prevádzku modelov, dostupnosť, latenciu ani lokálnu konfiguráciu poskytovateľov. OmniRoute overuje každú odpoveď
feedu pred uložením jej obsahu do vyrovnávacej pamäte. Pozrite si [bezpečnostný model](#security-model).

Plánovač kontroluje katalóg, staršie ponuky a Intel približne raz denne. Pri týchto feedoch môže zodpovedajúca
verzia obnoviť `fetchedAt` bez nahradenia obsahu uloženého vo vyrovnávacej pamäti.
Odporúčania a akcie majú šesťhodinové okná aktuálnosti. Odporúčania sa môžu obnoviť aj pri čítaní.
Vypnutím synchronizácie sa vymažú podpísané vyrovnávacie pamäte feedov, preukaz hviezdičky a token GitHubu.
Lokálne prepísania modelov zostanú zachované.

---

## Pravidlá prístupu a bezpečnosti zobrazené pred aktiváciou

Neaktívny ovládací panel zobrazuje pravidlá prístupu k synchronizácii a ochrany súkromia pred tlačidlom aktivácie. Pozrite si [Odomknutie hviezdou](#star-unlock), kde nájdete pravidlá prístupu servera feedu. Propagácie s dátumom ukončenia vypršia v čase uvedenom vo feede.

## Aktivácia od začiatku do konca a asistované nastavenie

1. Otvorte `/dashboard/radar` a vyberte **Udržiavať katalóg aktualizovaný**, alebo prijmite
   živé aktualizácie na `/dashboard/free-tiers`. Obe akcie uložia súhlas pomocou
   `POST /api/radar/settings` a `{ optIn: true }`.
2. Nechajte stránku synchronizovať katalóg alebo vyberte **Synchronizovať teraz**, potom potvrďte zobrazenú
   verziu a čas načítania. Autentifikované volanie `GET /api/radar/status` zobrazuje súhlas
   a stav vyrovnávacej pamäte pre každý informačný kanál. Volanie `POST /api/radar/sync-all` môže obnoviť všetky informačné kanály.
3. Otvorte `/dashboard/radar/setup?provider=<provider>` a postupujte podľa sprievodcu nastavením poskytovateľa. Uložte pripojenie prostredníctvom ovládacieho panela Providers, vráťte sa do Radaru a vyberte **Otestovať pripojenie**.
4. Otvorte `/dashboard/radar/combos`, keď budú aktívne pripojenia kompatibilných poskytovateľov.
   Skontrolujte navrhovanú rodinu a vytvorte kombináciu.
5. Znova načítajte Radar a stránku nastavenia, aby ste potvrdili, že súhlas, katalóg vo vyrovnávacej pamäti
   a pripojenie poskytovateľa pretrvali.

## Odkaz na súkromný panel správcu

`RADAR_ADMIN_URL` voliteľne pridá **Radar Admin ↗** bezprostredne za používateľsky viditeľnú
položku Radar v sekcii nákladov na bočnom paneli. Zámerne nemá predvolenú hodnotu: keď je
premenná nenastavená alebo neplatná, statický bočný panel, paleta príkazov ani obrazovka
prispôsobenia bočného panela neobsahujú položku správcu ani súkromnú URL.

Hodnota sa vyrieši na strane servera a prostredníctvom odpovede
`GET /api/settings` overenej správou sa odošle iba do autentifikovanej relácie dashboardu
alebo dôveryhodnému vlastníkovi loopbacku počas lokálnej inicializácie bez prihlásenia.
Autentifikácia CLI, interných služieb ani kľúčov API s rozsahom manage ju nedostane. Prehliadač
odpoveď pred vytvorením externého odkazu znova overí a odkaz sa otvorí s
`noopener noreferrer`.

Použite URL tunela alebo tailnetu HTTPS bez prihlasovacích údajov. Obyčajné HTTP sa akceptuje
iba pri SSH presmerovaní loopbacku, napríklad `http://127.0.0.1:9351`; ostatné schémy,
vložené prihlasovacie údaje, nesprávne URL a vzdialené ciele HTTP sa odmietnu a navigácia
zostane neaktívna.

---

## Bezpečnostný model

### Podpis Ed25519 cez presné bajty

Užitočné zaťaženie informačného kanála je podpísané s Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) overí podpis nad** presná odpoveď bajtov** prijaté po drôte — užitočné zaťaženie sa pred overením nikdy znovu nesériovo nerobí, takže opätovné kódovanie po bajtoch nemôže v tichosti zrušiť alebo obísť kontrolu podpisu. Zlyhanie overenia (`invalid_signature`) preruší synchronizáciu skôr, ako sa dáta analyzujú alebo uložia do vyrovnávacej pamäte.

### Pripnuté otočenie verejného kľúča +

Overovacie verejné kľúče sú pripnuté v `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Kľúč, ktorý sa podpisuje dnes, je na prvom mieste a za ním je už pripnutý offline rezervný kľúč, takže rotácia nečaká na vydanie klienta. Informačný kanál overí, keď ktorýkoľvek pripnutý kľúč prijme svoj podpis. Pri rotácii sa nový podpisový kľúč presunie dopredu a starý zostane, kým sa znova nepodpíše každý informačný kanál vo vyrovnávacej pamäti. `RADAR_FEED_PUBKEY` nahradí celé pole, takže vidlica nededí rezervný kľúč.

### Prepisy prostredia šetrné k vidliciam

Dve premenné env umožňujú forkom a vlastným hostiteľom nasmerovať klienta na ich vlastný informačný kanál namiesto predvolenej služby OmniRoute — pozrite si [časť Ako samostatne hostiť informačný kanál](#how-to-self-host-a-feed) nižšie:

| Var                 | Účel                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Prepíše základ informačného kanála URL (predvolené `https://radar.omniroute.online`).                         |
| `RADAR_FEED_PUBKEY` | Prepíše pripnutý verejný kľúč (base64-DER SPKI alebo PEM), pričom nahradí vstavané pole týmto jediným kľúčom. |

### Verzia podlaha

`syncRadar()` porovnáva podpísaný `version` prevzatého katalógu s verziou uloženou vo vyrovnávacej pamäti. `compareVersions()` číta `YYYY.MM.DD.n` jednu číselnú zložku naraz. Vyššia verzia nahrádza vyrovnávaciu pamäť. Staršia alebo rovnaká verzia vráti `{ status: "stale" }` a užitočné zaťaženie vo vyrovnávacej pamäti zostane. To zabraňuje napadnutému alebo nesprávne nakonfigurovanému koncovému bodu informačného kanála vrátiť klienta späť na staršiu užitočnú záťaž. Rovnaká verzia podávaná s rovnakou úrovňou stále obnovuje `fetchedAt`.

Dva prípady kompatibility nahradia vyrovnávaciu pamäť na podlahe alebo pod ňou:

- Katalóg slúžiaci ako `community` nahrádza katalóg `live` uložený vo vyrovnávacej pamäti, aj keď je jeho verzia staršia.
- Katalóg schémy v2 nahrádza katalóg schém v1 uložený vo vyrovnávacej pamäti rovnakou verziou a obsluhovanou vrstvou.

### Dva dátumy a prečo sa oba uchovávajú

Informačný kanál uložený vo vyrovnávacej pamäti obsahuje dva odlišné dátumy a ich zmätenie je základom uchovávania oboch:

| Pole          | Pochádza z              | Odpovede                                                    |
| ------------- | ----------------------- | ----------------------------------------------------------- |
| `generatedAt` | podpísané telo krmiva   | aký starý je** údajov** je                                  |
| `fetchedAt`   | hodiny tejto inštalácie | kedy táto inštalácia naposledy potvrdila vyrovnávaciu pamäť |

Informačný kanál načítaný pred minútami môže obsahovať niekoľko týždňov staré údaje, takže samotný `fetchedAt` nedokáže operátorovi povedať, či je prekrytie novšie ako základná línia, na ktorej sa nachádza. Obidve sú zachované v `radar_feed_cache`, vrátené `getRadarCatalog().meta` a hlásené samostatne pomocou `GET /api/radar/status`. Riadok uložený do vyrovnávacej pamäte predtým, ako existoval stĺpec `generated_at` (migrácia 163), sa číta späť, pretože `null` — neznáme zostáva neznáme, a nie požičiava si čas načítania. `radar_referrals_cache` si ponechal svoj vlastný `generated_at` od migrácie 142.

Verzia o poschodí vyššie porovnáva `version`, nie žiadny dátum.

Na prístrojovej doske sa zobrazuje `Last fetched`. Ponuky a vyrovnávacie pamäte Intel ukladajú iba `fetchedAt`, takže ich položky v `GET /api/radar/status` vynechávajú `generatedAt`.

### Overenie schémy

Stiahnuté bajty sú analyzované a overené podľa `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, schéma Zod )** po** overenie podpisu. Nesúlad schémy vráti `{ status: "invalid_schema" }` a vyrovnávacia pamäť zostane nedotknutá. Užitočné zaťaženie uložené vo vyrovnávacej pamäti sa znova defenzívne overí pri každom čítaní (`getRadarCatalog()`) — poškodený alebo ručne upravený riadok vyrovnávacej pamäte sa vráti späť na základnú líniu namiesto toho, aby bol obsluhovaný.

### Obmedzenie veľkosti odozvy (10 MB)

`syncRadar()` presadzuje a** 10 MB tvrdá čiapka** v tele odpovede informačného kanála — je podpísaný informačný kanál dokumentom JSON s veľkosťou KB, takže všetko, čo je mimo tohto bodu, poukazuje na nesprávne nakonfigurované alebo nepriateľské `RADAR_FEED_URL` (alebo na odpadky slúžiace proti prúdu), nie na legitímny katalóg. Vymáhanie je dvojvrstvové:

1. Kontrola pred výstupom `Content-Length` úplne preskočí čítanie tela, keď hlavička už deklaruje hodnotu nad čiapkou.
2. Priebežná celková kontrola pri čítaní tela presadzuje obmedzenie, aj keď `Content-Length` chýba alebo je podhodnotená skutočná veľkosť — hlavička sama o sebe nikdy nie je dôveryhodná. Reťazením nahromadených kúskov sa zachovajú presné bajty potrebné na následnú kontrolu podpisu Ed25519.

Prekročenie limitu vráti `{ status: "too_large" }` a ponechá vyrovnávaciu pamäť nedotknutú podľa rovnakého nedeštruktívneho vzoru ako pri každom inom zlyhaní synchronizácie (`invalid_signature`, `invalid_schema`, `stale`).

---

## Zmluva o hosťovaní a krmive

Oficiálny hostiteľ radaru je statická stránka. Zverejňuje podpísané súbory JSON a neprijíma žiadne rozhodnutie o ich obsahu na základe žiadosti. OmniRoute overuje podpis Ed25519 cez presné bajty odpovede predtým, ako analyzuje alebo ukladá informačný kanál do vyrovnávacej pamäte. Pozrite si [časť Bezpečnostný model](#security-model).

Hostiteľ informačného kanála odpovedá na tieto požiadavky. Vyžaduje sa iba katalóg.

| Žiadosť                     | Čo číta OmniRoute                                                 |
| --------------------------- | ----------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Podpísaný katalóg bezplatných modelov.                            |
| `GET /v1/referrals/latest`  | Informačný kanál podpísaných odkazov na sprostredkovanie.         |
| `GET /v1/promotions/latest` | Podpísaný informačný kanál propagačných akcií.                    |
| `GET /v1/offers/latest`     | Podpísané dedičstvo ponúka informačný kanál.                      |
| `GET /v1/intel/latest`      | Podpísaný informačný kanál Intel.                                 |
| `GET /health`               | Stav hviezdnej brány v `starGate`. Táto odpoveď nie je podpísaná. |

Zmluva používa tri hlavičky.

| Hlavička                     | Smer                  | Zmluva                                                                                            |
| ---------------------------- | --------------------- | ------------------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | odpoveď               | Base64 Ed25519 podpis presných bajtov tela na každom podpísanom kanáli.                           |
| `x-omniroute-feed-tier`      | odpoveď               | Štítok kompatibility. Pozrite si [úrovne](#tiers-community-and-live).                             |
| `x-omniroute-radar-schema`   | Požiadavka na katalóg | OmniRoute posiela `2`. Oficiálny hostiteľ poskytuje rovnaký súbor schémy v2 s ním alebo bez neho. |

### Verzie a kadencia publikácie

Oficiálny vydavateľ odvodzuje katalóg `version` z minúty vydania UTC. Formát je `YYYY.MM.DD.n`, kde `n` je 100 plus minúty uplynuté od polnoci UTC. Neskoršia minúta poskytuje vyššiu verziu, takže každá publikácia prejde [hranicou verzie,](#version-floor) aj keď sa údaje katalógu nezmenili. Oficiálny hostiteľ publikuje aspoň raz denne.

Po prihlásení OmniRoute každú hodinu kontroluje vek svojich vyrovnávacích pamätí. Stiahne katalóg, staršie ponuky a Intel znova po 24 hodinách. Odporúčania a propagácie majú šesťhodinové okno.

### Prídavné katalógové polia

`totals.rowSum`, `totals.socialGatedTokensPerMonth` a `priceReference` sú voliteľné doplnky do katalógu. Ak jeden z nich zlyhá pri overení, klient ho považuje za neprítomný a informačný kanál stále prijme. `priceReference` je objekt s dvoma kladnými číslami, `yearlyUsd` a `lifetimeUsd` a dátumom `checkedAt` vo formáte `YYYY-MM-DD`.

### Riadky s bránami

Oficiálny vydavateľ uvádza riadok katalógu, ktorý uvádza `gates` a `budget.kind` `rate_only`, ktorý nemá žiadne mesačné prídely. Keď je ohraničená kvóta známa, riadok ju uvádza samostatne v `gatedTokensPerMonth`, s voliteľným `gatedPoolId`. OmniRoute použije túto sumu iba vtedy, ak má riadok inú bránu ako `new-accounts-only`.

---

## Úrovne: `community` a `live`

Statický hostiteľ publikuje jeden podpísaný súbor na informačný kanál. Každý klient, ktorý môže načítať informačný kanál, dostane rovnaký obsah. Úroveň je označenie kompatibility. Hostiteľ posiela `community` s katalógom a odporúčaniami a `live` s akciami, staršími ponukami a Intel. Katalógová schéma stále akceptuje obe hodnoty.

Keď je aktívne presadzovanie hviezdičkami, žiadosť o informačný kanál s hviezdičkou vyžaduje platný prístup. Ak služba odmietne požiadavku z dôvodu chýbajúceho platného preukazu, synchronizácia môže vrátiť `star_required` a ponechať existujúcu vyrovnávaciu pamäť.

### Ako OmniRoute číta obsluhovanú vrstvu

Obsluhovaná vrstva pochádza z hlavičky odpovede `x-omniroute-feed-tier`. Na oficiálnom hostiteľovi je podpísaný text katalógu `live` a hlavička `community`. OmniRoute verí hlavičke.

Pre katalóg a odporúčania `parseServedTierHeader()` akceptuje `community` alebo `live`. Ak hlavička chýba alebo je neplatná, čítačka katalógu použije pole `tier` podpísaného tela a čítačka odkazov `community`. OmniRoute uloží vyriešenú hodnotu do vyrovnávacej pamäte a zobrazí ju na paneli.

Promá vyžadujú `live` v hlavičke a vrátia `wrong_tier` pre akúkoľvek inú hodnotu. Legacy ponúka a Intel nečíta hlavičku. Uložia `live` keď prijmú podpísaný informačný kanál.

---

## Odomknutie hviezdičkou

Kanál `GET /health` uvádza `starGate` s hodnotami `mode` (`off` alebo `enforce`) a
`enforceAfter` (časová pečiatka alebo `null`). Brána je momentálne `off`. Prístup sa
zmení až vtedy, keď server kanála nastaví `mode` na `enforce` a nastane časová
pečiatka `enforceAfter`. Ak je `enforceAfter` nastavené na `null`, vynucovanie sa
začne okamžite.

Po začatí vynucovania vyžadujú živé aktualizácie katalógu, propagačné akcie, ponuky
a Intel hviezdičku pri [repozitári OmniRoute na GitHube](https://github.com/cheaper-inference/OmniRoute).
Verejné stránky, súhrny katalógu a metodika, odporúčania a stav kanála sú dostupné
bez hviezdičky. Katalóg vydania zostáva tiež dostupný. Smerovanie,
`/v1/models` a `auto` používajú katalóg vydania.

### Autorizácia a overenie

1. Keď sa zobrazí karta odomknutia, vyberte **Unlock with GitHub** na paneli Radar alebo Free Tiers. V termináli spustite `omniroute radar star`.
2. Zadajte zobrazený kód na [github.com/login/device](https://github.com/login/device)
   a autorizujte zariadenie. Proces zariadenia GitHub nevyžaduje žiadne rozsahy OAuth.
3. OmniRoute odošle token na server kanála Radar. Radar skontroluje vašu hviezdičku
   a vráti podpísaný prístup. Panel zopakuje synchronizáciu, keď kontrola uspeje
   a synchronizácia je povolená. Ak Radar hviezdičku nenájde, pridajte hviezdičku
   repozitáru a vyberte **Check again** alebo použite `--recheck`, aby ste znova
   použili uložený token.

OmniRoute volá `POST https://github.com/login/device/code` na vyžiadanie kódu a
`POST https://github.com/login/oauth/access_token` na získanie tokenu. Radar
vykonáva kontrolu hviezdičky repozitára na svojom serveri kanála. Počas
synchronizácie sa OmniRoute pokúsi obnoviť prístup v prípade blížiaceho sa
vypršania alebo po tom, ako kanál oznámi jeho vypršanie.

### Ukladanie a odstránenie

OmniRoute ukladá prístup, token GitHubu, prihlasovacie meno a čas vypršania prístupu
do lokálnej tabuľky SQLite `radar_settings`. Ak je nakonfigurovaný
`STORAGE_ENCRYPTION_KEY`, prístup a token šifruje pri uložení. Bez tohto kľúča ich
ukladá ako obyčajný text. Server kanála token ani prístup neuchováva.

Ak chcete odstrániť autorizáciu, spustite `omniroute radar star --forget` alebo
odošlite autentifikovanú požiadavku `DELETE /api/radar/star` na panel. Obe možnosti
vymažú uložený prístup a token spolu s prihlasovacím menom a časom vypršania
prístupu. Ich vymazanie spôsobí aj vypnutie synchronizácie Radar.

### Možnosti CLI

| Option      | Behavior                                                     |
| ----------- | ------------------------------------------------------------ |
| `--status`  | Zobrazí aktuálny stav odomknutia.                            |
| `--forget`  | Vymaže lokálnu autorizáciu.                                  |
| `--recheck` | Znova overí hviezdičku pomocou uloženého tokenu.             |
| `--json`    | Zapíše výsledok ako JSON. Výzvu zariadenia odošle na stderr. |

Pri jednom spustení použite jednu z možností `--status`, `--forget` alebo
`--recheck`. `--json` možno kombinovať s ktoroukoľvek z nich.

### Lokálne trasy panela

Tieto trasy vyžadujú autentifikáciu a povolený príznak `RADAR_ENABLED`.

| Method   | Route                     | Behavior                                               |
| -------- | ------------------------- | ------------------------------------------------------ |
| `POST`   | `/api/radar/star/start`   | Spustí autorizáciu zariadenia a vráti kód používateľa. |
| `POST`   | `/api/radar/star/poll`    | Zisťuje stav autorizácie a overí hviezdičku.           |
| `POST`   | `/api/radar/star/recheck` | Overí hviezdičku pomocou uloženého tokenu.             |
| `DELETE` | `/api/radar/star`         | Vymaže uloženú autorizáciu.                            |

---

## Pravidlá zlúčenia prekrytia pri čítaní

`applyFeed()` (`src/lib/radar/applyFeed.ts`) zlučuje uložený feed **nad**
statickým základom **pri čítaní**, vnútri `getRadarCatalog()`. Základné pole
(`FREE_MODEL_BUDGETS`) sa nikdy nemení — pri každom volaní sa nanovo vypočíta
`MergedEntry[]`.

Štyri pravidlá v poradí priority:

1. **Feed nikdy neprepíše lokálne prepísanie.** Po jednotlivých poliach: ak operátor
   prispôsobil pole položky (mapa `localOverrides`, ktorej kľúčom je
   `provider:modelId`), hodnota feedu pre toto konkrétne pole sa preskočí —
   platí hodnota operátora.
2. **`enabled: false` deaktivuje položku s uvedením pôvodu.** Položka feedu, ktorá
   deaktivuje položku, nastaví vo výsledku zlúčenia `enabled: false` a
   `disabledBy: "radar"`, aby UI mohlo vysvetliť, _prečo_ sa položka zmenila z
   dostupnej na deaktivovanú.
3. **Používateľom pridaná položka, ktorá nie je vo feede, zostane nezmenená.** Položky,
   ktoré existujú iba v základe (alebo boli pridané lokálne) a nemajú zodpovedajúcu
   položku vo feede, prejdú bez zmien.
4. **Položka označená ako odstránená sa nikdy neobnoví.** Ak operátor explicitne
   odstránil položku (množina `tombstones`), feed, ktorý v neskoršej verzii znova
   pridá dané `provider:modelId`, ju nevráti späť.

Upraviteľné polia a označenia odstránenia sa ukladajú do
`radar_local_model_state` (migrácia `153_radar_local_model_state.sql`). Verejný
adaptér databázy (`src/lib/db/radar.ts`) konvertuje tieto riadky na mapu
`localOverrides` a množinu `tombstones`, ktoré používa `applyFeed()`; produkčný
`getRadarCatalog()` načíta tento stav po úspešnom prechode kontrolami príznaku,
cache a schémy. Operátor môže upravovať iba `displayName` a `enabled`. Identitu
poskytovateľa/modelu, pôvod feedu, kvótu, možnosti, podmienky používania a údaje
nastavenia nemožno zapisovať prostredníctvom tohto rozhrania.

Dashboard poskytuje štyri lokálne akcie:

- **Upraviť** zmení lokálny zobrazovaný názov a stav enabled.
- **Obnoviť lokálne zmeny** vymaže obe upraviteľné polia bez zmeny označenia
  odstránenia.
- **Skryť** vytvorí označenie odstránenia, takže neskoršie aktualizácie feedu
  nemôžu riadok znova vytvoriť.
- **Obnoviť** odstráni označenie odstránenia; samostatne uložené prepísanie zostane
  naďalej účinné.

Položka feedu s `enabled: false` zostáva bezpečnostnou výnimkou: má prednosť pred
zastaraným lokálnym `enabled: true`, zachová zlúčenú položku ako deaktivovanú a
zaznamená `disabledBy: "radar"`.

Publikácie katalógu používajú `schemaVersion: 2`. `contextWindow` a každá z položiek
`tools`, `vision` a `thinking` sú nezávisle typu `number | null` / `boolean | null`:
`null` znamená neznáme, zatiaľ čo `false` znamená, že oficiálny zdroj poskytovateľa
potvrdený systémom D16 výslovne uvádza, že daná možnosť chýba. Interné príznaky
registra/modelovej špecifikácie OmniRoute sa nikdy priamo nepovyšujú na fakty
feedu. Klient stále prijíma snímky v1; keďže starý builder používal `false` ako
zástupnú hodnotu pre neprítomnosť, hodnota `false` vo v1 sa normalizuje na neznámu,
zatiaľ čo `true` vo v1 zostáva faktická. Neznáme verzie schémy zlyhajú v bezpečnom
režime a posledná platná cache zostane k dispozícii. Každý model v2 s nenulovým
kontextom/možnosťou musí obsahovať `metadataEvidenceUrls[]` s HTTPS adresami
dostupnými bez poverení; v opačnom prípade validácia schémy zlyhá a cache sa
nenahradí. Tabuľka katalógu zobrazuje všetky tri stavy ako `✓`, `✕` a `?`.

### Riadené kombinácie a prístup MCP

Potvrdené hodnoty `familyId` sa zachovajú pri prekrytí pri čítaní a riadia čistý
modul `buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Rodina
sa navrhne iba vtedy, keď aspoň dvaja odlišní poskytovatelia majú aktívne
pripojenia a sprístupňujú presné kurátorované ID modelu. Deaktivované modely,
neaktívni poskytovatelia, chýbajúce ID modelov, jednoprvkové rodiny a nejednoznačné
zhody aliasov/prefixov zlyhajú v bezpečnom režime. Návrhy používajú existujúcu
stratégiu `priority` a zoradia najväčší opakujúci sa mesačný rozpočet ako prvý; UI
ich vytvára iba prostredníctvom `POST /api/combos`.

Riadené UI sa nachádza na `/dashboard/radar/combos`. Číta iba lokálne endpointy
`GET /api/radar/catalog` a `GET /api/combos/builder/options`. Nikdy nespúšťa
synchronizáciu Radar, nečíta poverenia poskytovateľov ani nezapisuje priamo do
databázy kombinácií.

Klienti MCP môžu čítať rovnakú lokálnu projekciu pomocou
`omniroute_radar_catalog` (`read:radar`). Voliteľné filtre `provider`, `familyId` a
`enabledOnly` sa vyhodnocujú po jednom lokálnom načítaní
`GET /api/radar/catalog`. Jeho uzavretý výstup obsahuje metadáta katalógu a tiež
poskytovateľa/model, zobrazovaný názov, `familyId`, kvótu, možnosti, stav enabled,
pôvod a `disabledBy`; adresy URL nastavenia, kroky, pripojenia, e-mailové adresy,
kľúče a údaje o odporúčaniach sa nikdy nevracajú. Tento nástroj je iba na čítanie a
nikdy nevolá `/api/radar/sync`.
Keď uložený feed predchádza nainštalovanému katalógu, `meta.olderThanRelease` je
`true` a nástroj vráti modely z nainštalovaného katalógu s uplatnenými lokálnymi
prepísaniami a označeniami odstránenia.

### Značky pôvodu

Každá zlúčená položka obsahuje pole `origin`, ktoré UI zobrazuje ako odznak:

- `"baseline"` — nezmenené zo statického katalógu vydania.
- `"radar"` — jedno alebo viac polí bolo obnovených feedom.
- `"local"` — operátor má pre túto položku aspoň jedno lokálne prepísanie (lokálne
  prepísania majú vždy prednosť pred feedom podľa pravidla 1 bez ohľadu na to, čo
  feed uvádza).

---

## Lokálne rozhrania — nikdy nie proxy pre feedy

Nasledujúce rodiny lokálnych trás Radar zabezpečujú používateľské rozhranie v `src/app/api/radar/`:

| Route                                 | Method | Purpose                                                                                                                                    |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `/api/radar/catalog`                  | GET    | Vráti zlúčený katalóg (`getRadarCatalog()`) z lokálnej vyrovnávacej pamäte.                                                                |
| `/api/radar/sync`                     | POST   | Na strane servera spustí `syncRadar()`; vráti výsledný stav.                                                                               |
| `/api/radar/settings`                 | GET    | Vráti `{ optIn }`.                                                                                                                         |
| `/api/radar/settings`                 | POST   | Nastaví súhlas z `{ optIn: boolean }`.                                                                                                     |
| `/api/radar/referrals`                | GET    | Vráti `{ fixed, campaigns, tier }` z lokálnej vyrovnávacej pamäte — pozrite si časť [Referral links](#referral-links-free-credits) nižšie. |
| `/api/radar/promotions`               | GET    | Vráti `{ promotions, meta }` z lokálnej vyrovnávacej pamäte akcií.                                                                         |
| `/api/radar/promotions/sync`          | POST   | Na strane servera spustí `syncRadarPromotions()`, ak používateľ udelil súhlas.                                                             |
| `/api/radar/promotions/{id}/feedback` | POST   | Odošle anonymné hlasovanie `works` alebo `ended`, ak používateľ udelil súhlas so synchronizáciou Radar.                                    |
| `/api/radar/offers`                   | GET    | Vráti aktívne položky zo staršej vyrovnávacej pamäte ponúk.                                                                                |
| `/api/radar/offers/sync`              | POST   | Na strane servera spustí `syncRadarOffers()`, ak používateľ udelil súhlas.                                                                 |
| `/api/radar/intel`                    | GET    | Vráti overené lokálne informácie Intel a metadáta ich vyrovnávacej pamäte.                                                                 |
| `/api/radar/intel/sync`               | POST   | Na strane servera spustí `syncRadarIntel()`, ak používateľ udelil súhlas.                                                                  |
| `/api/radar/status`                   | GET    | Vráti stav lokálnych nastavení/vyrovnávacej pamäte iba na čítanie pre katalóg, odporúčania, ponuky a Intel, bez tajných údajov.            |
| `/api/radar/sync-all`                 | POST   | Na strane servera spustí synchronizáciu katalógu, odporúčaní, starších ponúk, akcií a Intel. Vráti stav pre každý feed.                    |
| `/api/radar/local-model-state`        | GET    | Zobrazí trvalé prepísania a tombstone záznamy pre ovládacie prvky úprav/obnovenia.                                                         |
| `/api/radar/local-model-state`        | PATCH  | Nastaví alebo vymaže overené polia prepísania `displayName`/`enabled`.                                                                     |
| `/api/radar/local-model-state`        | PUT    | Vytvorí alebo odstráni tombstone záznam pomocou `{ provider, modelId, tombstoned }`.                                                       |
| `/api/radar/local-model-state`        | DELETE | Vymaže upraviteľné polia prepísania a zároveň zachová prípadný tombstone záznam.                                                           |

Prehliadač komunikuje s lokálnym serverom OmniRoute. Sťahovanie feedov prebieha na strane servera v súboroch
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` a
`intelSync.ts`.

Všetky koncové body Radar vracajú `404`, keď je `RADAR_ENABLED` vypnuté (pozrite si
časť [Flag](#flag-radar_enabled-default-off) vyššie), a smerujú chybové odpovede cez
`buildErrorBody()`/`sanitizeErrorMessage()` podľa pravidla sanitizácie chýb platného pre celé
repozitár (`docs/security/ERROR_SANITIZATION.md`).

### Autentifikácia

Všetky koncové body Radar vyžadujú autentifikáciu prostredníctvom `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — súbor cookie relácie dashboardu alebo kľúč API s rozsahom
správy, teda rovnakú kontrolu, ktorá chráni zvyšok `/api/settings/*`. Kontrola `404` pri vypnutom
príznaku sa vždy vykoná **pred** kontrolou autentifikácie, takže inštalácia s vypnutým
`RADAR_ENABLED` zostane bajtovo identická (bez výzvy na autentifikáciu len preto, aby sa zistilo,
že toto rozhranie neexistuje); po zapnutí príznaku dostane neautentifikovaná požiadavka
`401` ešte pred akýmkoľvek čítaním alebo zápisom do databázy.

`GET /api/free-tier/summary` poskytuje katalóg bezplatnej úrovne používaný dashboardom.
Aktuálne prekrytie Radar je dostupné každému volajúcemu. Katalóg vydania slúži ako záložná
možnosť, keď aktuálne prekrytie nie je k dispozícii.
Existujúce súčty a `perModel` zohľadňujú `?excludeTosAvoid=1`. Využitie inštancie
a zostávajúce tokeny sú dostupné iba po autentifikácii.

- `source` poskytuje `kind` katalógu (`release` alebo `radar`), `version`,
  `generatedAt` a `servedAt` v UTC. Pri vydaní je `version` `null` a
  `generatedAt` je dátum spracovania katalógu vydania.
- `realTokens` počíta oprávnené opakované tokeny, pričom každá zdieľaná kvóta sa počíta raz,
  s vylúčením položiek ToS-`avoid`. `socialGatedTokens` uvádza samostatný počet
  tokenov za sociálnymi bránami. Obe hodnoty používajú obsluhovaný katalóg a uplatňujú verejné
  pravidlá nadpisov bez ohľadu na filter dotazu.
- `rowSum` obsahuje metódu `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` a `retiredShare`. Sčítava opakované kvóty po riadkoch vrátane
  oprávnených ukončených ponúk. `rowSumSource` identifikuje zdroj alebo výpočet vydania.
  Chýbajúca alebo nepodporovaná metóda zdroja používa výpočet vydania. Klienti
  by mali súčet riadkov zobrazovať vedľa `realTokens` iba vtedy, keď sa `rowSumSource`
  zhoduje s `source.kind`.
- `priceReference` má podobu `{ yearlyUsd, lifetimeUsd, checkedAt }`, keď obsluhovaný zdroj Radar
  obsahuje platnú referenciu. V opačnom prípade je `null`. `checkedAt` používa formát
  `YYYY-MM-DD`.
- Každý riadok `perModel` obsahuje `inRelease` pre členstvo v dodanom katalógu bezplatných modelov
  a `routable` pre členstvo poskytovateľa v lokálnom registri.
- `activePromotions` uvádza `{ tokens, count, nextExpiry, asOf }` z lokálnej vyrovnávacej pamäte
  akcií. Je `null`, keď je Radar vypnutý alebo vyrovnávacia pamäť nie je dostupná.
  Pravidlá oprávnenosti sú uvedené v časti [Akcie](#promotions).

### Ako odoslať tip na akciu

Použite [formulár na odoslanie tipu na akciu Radar na GitHube](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
a informujte nás o ponuke poskytovateľa. Zadajte názov poskytovateľa, odkaz na ponuku na jeho vlastnej stránke
a informáciu o tom, čo ponuka zahŕňa. Ak poskytovateľ nemá stránku s ponukou, uveďte odkaz na jeho domovskú stránku
a v podrobnostiach vysvetlite, kde ste ponuku videli.

Ak poznáte dátum ukončenia, uveďte ho spolu s informáciou, kde ste ponuku videli, a ak máte samostatný zdrojový odkaz,
pridajte aj ten. Vyplňte obe potvrdenia. Začiarkavacie políčko odmeny je voliteľné.
Polia s odkazom na odporúčanie a podmienkami programu odporúčaní sú obe voliteľné a verejné.

Každý tip skontroluje človek ešte pred zverejnením akejkoľvek ponuky.

### Pravidlá klubu ponúk

1. Príspevok je tip, nie dôkaz. Každú ponuku skontrolujeme pred jej zaradením do zoznamu. Ak ju nájdeme na vlastnej stránke poskytovateľa, dostane odznak „Overené“ a dátum našej kontroly. Ak ju tam nenájdeme, stále ju môžeme zaradiť do zoznamu s označením, že nebola overená.
2. Čo sa zaraďuje: kredity za registráciu, opakované kredity, časovo obmedzené akcie, modely, ktoré sú po obmedzený čas bezplatné, bonusy z oficiálneho programu odporúčaní poskytovateľa a ponuky, ktoré sme sami vyjednali.
3. Čo sa nikdy nezaraďuje: kódy tretích strán, zdieľané kľúče, skrátené odkazy, odkazy mimo domény poskytovateľa, triky s viacerými účtami, medzery vo fakturácii, ponuky typu „pripojte svoju peňaženku“ a čokoľvek, čo vyžaduje softvér tretej strany. Iba skutočné ponuky. Žiadne triky.
4. Niektoré odkazy sú odkazy na odporúčanie. Väčšina patrí nám. Ak navrhnete ponuku, ktorú schválime, a spolu s ňou pošlete vlastný odkaz na odporúčanie, zobrazíme váš odkaz pri tejto ponuke 7 dní, pokiaľ podmienky programu povoľujú verejné zverejnenie. Potom sa ponuka vráti k nášmu odkazu alebo na oficiálnu stránku. Pri každom odkaze na odporúčanie je vedľa tlačidla uvedené „Odkaz na odporúčanie“ a vedľa neho sa nachádza oficiálny odkaz. Uvádzame iba programy odporúčaní, ktorých podmienky povoľujú verejné zverejnenie.
5. Akcie nemenia naše počty bezplatných tokenov. Kým je akcia aktívna, zobrazuje sa ako označený doplnok k oficiálnemu počtu a po skončení akcie zmizne. Do tohto doplnku sa započítavajú iba akcie, pri ktorých poskytovateľ uvádza počet tokenov. Dolárové kredity zostávajú v dolároch.
6. Boti iba vyhľadávajú ponuky. Každú z nich schvaľuje človek, jednu po druhej. Bot odstráni ponuku iba vtedy, keď jej platnosť vyprší alebo keď je kontrolovaná stránka dvakrát po sebe nedostupná.
7. Predvolene neuchovávame meno, prezývku ani text osoby, ktorá tip odoslala. Chcete odmenu? Začiarknite políčko vo formulári tipu, pridajte svoj odkaz na odporúčanie alebo urobte oboje. Prvá osoba, ktorá odošle ponuku, ktorá sa ukáže ako platná, dostane odmenu po zverejnení ponuky. Vami odoslaný odkaz na odporúčanie zostane pri ponuke 7 dní (pozri bod 4) a akúkoľvek odmenu, ktorú program vypláca za registrácie prostredníctvom tohto odkazu, dostanete vy. Obe polia odporúčaní sú verejné, rovnako ako zvyšok problému.
8. Ktokoľvek môže ponuku označiť ako „Funguje“ alebo „Skončila“. Počty sa zobrazujú na karte a pri každej opätovnej kontrole ponuky sa začínajú odznova. Tri alebo viac hlasov „Skončila“, ktoré prevyšujú počet hlasov „Funguje“, presunú ponuku na začiatok našich kontrol a pridajú poznámku „Kontrolujeme“. Hlasy nikdy nespôsobia odstránenie ponuky. Neuchovávame informácie o tom, kto hlasoval. Hlas uchováva iba skomolené ID a limit proti zneužitiu uchováva skomolenú podobu vašej IP adresy 10 minút.

## Propagácie

Otvorte **Propagácie** v Radar a zobrazte si ponuky z podpísaného feedu
`GET /v1/promotions/latest`. Stránka nástenky je `/dashboard/radar/offers`. Skryje
záznamy po uplynutí ich času ukončenia a zobrazí dátumy začiatku a konca, ak ich feed
poskytuje.

Každá karta uvádza podmienky vrátane požiadaviek, ako je povinná karta alebo telefónne číslo.
Ponuky dostupné iba v nástroji poskytovateľa obsahujú odznak
**Iba v nástroji**. Karty zobrazujú **Overené na stránke poskytovateľa** alebo
**Neoverené** podľa hodnoty `verified`.
Dátum kontroly sa zobrazuje samostatne za textom **Skontrolované na stránke
poskytovateľa dňa** alebo **Skontrolované manuálne dňa** v závislosti od spôsobu
kontroly.
Kredity uvedené v dolároch sa zobrazujú v dolároch.
Ak karta obsahuje odkaz na odporúčanie, vedľa položky **Zaregistrovať sa** sa zobrazí
**Odkaz na odporúčanie**.
Odkaz **Oficiálna stránka (bez odporúčania)** sa nachádza vedľa neho.

Prehliadač načítava lokálnu vyrovnávaciu pamäť prostredníctvom `GET /api/radar/promotions`.
Obnovenie môže vyžiadať prostredníctvom `POST /api/radar/promotions/sync`.
`syncRadarPromotions()` po aktivácii stiahne feed a pred analýzou a uložením payloadu do
vyrovnávacej pamäte overí podpis.
Hodinový plánovač obnoví vyrovnávaciu pamäť propagácií, keď je stará aspoň šesť hodín.
Rovnaká verzia feedu aktualizuje čas načítania. Neúspešné obnovenie ponechá vyrovnávaciu
pamäť k dispozícii.

`GET /api/free-tier/summary` počíta aktívne propagácie samostatne v poli
`activePromotions`.
Ponuka sa kvalifikuje, ak sa už začala, má budúci dátum ukončenia, poskytuje tokeny API a
nemá žiadne požiadavky.
Súčet zahŕňa denné, mesačné a jednorazové množstvá tokenov.
Denné množstvá používajú 30 dní.
Pre každého poskytovateľa súčet použije najväčšie oprávnené množstvo.
Kvalifikovať sa môžu oba stavy overenia.
Opakovaná hodnota, `rowSum` a `socialGatedTokens` sa vypočítavajú z katalógu bezplatnej
úrovne.

## Radar Intel, odznak podporovateľa a CLI

Intel je podpísaný artefakt na adrese `GET /v1/intel/latest`. Uzavretá schéma `RadarIntelFeedSchema` prijíma
iba hodnotenia ELO vlastnené Radarom, odvodené súkromným kurátorom z potvrdených porovnaní, a faktické
rozdiely vo veku/počte katalógu odvodené z podpísaných snímok katalógu. Metodika je pevne stanovená na počiatočné
hodnotenie 1000 a K=32. Prázdne hodnotenie je platné, ak nebolo potvrdené žiadne porovnanie; klient ho nikdy
nevytvára.

`syncRadarIntel()` po aktivácii stiahne verejný kanál a pred overením schémy overí presné
bajty odpovede pomocou Ed25519. Novšia verzia nahradí lokálnu snímku a verzia s rovnakým číslom aktualizuje iba čas
načítania. Odpoveď `404` z nadradeného zdroja vráti `{ status: "unpublished" }` a vymaže vyrovnávaciu pamäť Intel. Iné
chyby HTTP zachovajú vyrovnávaciu pamäť. Hlavná stránka Radar zobrazuje odkaz Intel, keď lokálny stav
hlási dostupnú vyrovnávaciu pamäť. Pri priamom otvorení `/dashboard/radar/intel` sa zobrazí prázdny stav, ak nie je k dispozícii
žiadna snímka.

Odznak `radar-supporter` rozpoznáva skorých podporovateľov Radaru. Existujúce ocenenia zostávajú zaznamenané. Synchronizácia Radaru už odznak nevydáva.

CLI sprístupňuje `omniroute radar status` a `omniroute radar sync`. Obe komunikujú s lokálnym API OmniRoute.
`status` načíta `GET /api/radar/status`. `sync` odošle jednu požiadavku `POST /api/radar/sync-all` a vypíše výsledok pre každý kanál.

---

## Odkazujúce odkazy (bezplatné kredity)

Radar synchronizuje odkazujúce odkazy zo samostatného informačného kanála
`GET /v1/referrals/latest` podľa vlastného plánu. Informačný kanál je otvorený aj bez
hviezdičky GitHubu.

```ts
// Telo odpovede GET /v1/referrals/latest (podpísané Ed25519, rovnaký pripnutý kľúč ako
// katalógový informačný kanál):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministické: max(updatedAt) naprieč odkazmi
                                  // so sprostredkovaním, takže dve identické požiadavky vytvoria
                                  // presne rovnaké podpísané bajty/podpis
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure rozširuje RadarReferral o voliteľné polia na zverejnenie.
```

Telo neobsahuje pole `tier`. Hlavička odpovede `x-omniroute-feed-tier` je zdrojom
poskytovanej úrovne
(`referralsSync.ts::syncRadarReferrals`); chýbajúca alebo nerozpoznaná hlavička sa
zníži na `"community"`, teda predpoklad s najmenšími oprávneniami.
`RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) overuje celé telo. Oba zoznamy používajú
`RadarReferralWithDisclosureSchema`, ktoré rozširuje `RadarReferralSchema` o voliteľné
polia `officialUrl`, `userBenefit`, `projectBenefit` a `termsUrl`. Analyzátor ignoruje
nesprávne voliteľné pole a zachováva zvyšok záznamu. Každý odkaz na sprostredkovanie
musí používať HTTPS.

Pole `referrals` vložené do STARÉHO katalógu v `RadarFeedSchema`
(`feedSchema.ts`) sa ponecháva kvôli spätnej kompatibilite s už uloženými
katalógovými informačnými kanálmi, ale `getRadarReferrals()`
ho už nečíta — pozrite si časť [Accessor](#accessor) nižšie.

### Synchronizácia

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) je JEDINÝ modul, ktorý
komunikuje so sieťou v súvislosti s odkazmi na sprostredkovanie, pričom presne
zrkadlí kontrakt `syncRadar()`: príznak vypnutý → `disabled`; nesúhlas s povolením →
`opt_out`; stiahne `${RADAR_FEED_URL}/v1/referrals/latest`
(rovnaké prepisy `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` pre fork ako pri katalógu),
overí podpis Ed25519 nad presnými bajtmi odpovede (`verifyFeedBytes`), overí údaje
podľa `RadarReferralsFeedSchema` a uloží ich do tabuľky
`radar_referrals_cache` (migrácia `142_radar_referrals_cache.sql`) — do tabuľky
úplne oddelenej od katalógovej tabuľky `radar_feed_cache`. Limit odpovede 10 MB a
dolná hranica `generatedAt` odmietnu prichádzajúci informačný kanál starší než
uložený, čím chránia pred opakovaným použitím staršieho podpísaného artefaktu.
Rovnaká časová pečiatka je akceptovaná: server zámerne prideľuje komunitnej aj
živej verzii odkazov rovnakú deterministickú hodnotu `generatedAt`, takže podpísaný
obsah aj poskytovaná úroveň sa môžu zmeniť bez zmeny samotnej množiny odkazov.
Nikdy nevyvolá výnimku — vždy vráti objekt so stavom; chyby v `reason` nikdy
neobsahujú trasovanie zásobníka.

Dva spúšťače udržiavajú vyrovnávaciu pamäť odkazov aktuálnu, pričom oba sú nezávislé
od vlastnej 24-hodinovej periodicity katalógu:

- **Synchronizácia pri čítaní** — po udelení súhlasu volá `GET /api/radar/referrals`
  `syncRadarReferrals()` priamo vždy, keď vyrovnávacia pamäť chýba alebo je stará
  aspoň `REFERRALS_STALE_MS` (6 h, `shouldSyncReferralsOnRead()`), ešte pred
  poskytnutím odpovede. Vďaka tomu sú pevné odkazy „vždy aktuálne“ pri
  bezprostredne nasledujúcom načítaní nástenky bez čakania na časovač na pozadí.
- **Bočná synchronizácia plánovača** — `radarSchedulerTick()` (`scheduler.ts`)
  nezávisle vyhodnocuje zastaranosť odkazov na rovnakom hodinovom intervale
  používanom pre katalóg a v prípade potreby volá `syncRadarReferrals()`. Spúšťa sa
  bez ohľadu na to, či bol v danom intervale naplánovaný aj samotný katalóg, a nikdy
  neovplyvňuje tvar `RadarTickResult` (iba najlepšie úsilie s vedľajším účinkom,
  ktorý sa pri chybe potlačí).

### Prístupový objekt

`src/lib/radar/index.ts` exportuje dva prístupové objekty iba na čítanie. Vracajú
prázdne výsledky, keď je príznak vypnutý, synchronizácia nemá súhlas alebo
vyrovnávacia pamäť chýba či je neplatná.

- `getRadarReferrals()` načíta pevné odkazy a kampane z `radar_referrals_cache`
  a overí ich pomocou `RadarReferralsFeedSchema`. `filterLiveCampaigns()` ponecháva
  kampane bez dátumu ukončenia a kampane, ktorých `validUntil` je v budúcnosti.
  Kampaň sa z odpovede odstráni v čase svojho ukončenia.
- `getDefaultReferralFor(provider)` → odkaz `fixed` s `isDefault: true` pre daného
  poskytovateľa alebo `null`. Zohľadňuje iba `fixed` — kampaň sa nikdy nepoužíva ako
  „predvolený“ odkaz poskytovateľa.

Skutočné pravidlo určujúce, „ktorý odkaz je predvolený pre poskytovateľa“, sa
nachádza vo funkcii `findDefaultReferral()` (`src/lib/radar/referrals.ts`), čo je
malá čistá funkcia **bez importu DB** — je bezpečné importovať ju do komponentu
`"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (v `index.ts`) načítavajú `@/lib/db/radar`, a preto zostávajú
výhradne na serveri; nástenka poskytovateľov importuje priamo `referrals.ts`
namiesto `index.ts` (pozrite nižšie), aby sa `better-sqlite3` nezabalil do
prehliadača.

### `GET /api/radar/referrals`

Používa presne rovnaké poradie kontrol ako všetky ostatné trasy Radar: vypnuté
`RADAR_ENABLED` → `404` (kontroluje sa ako prvé, s identickým správaním na úrovni
bajtov); bez overenia → `401`; v opačnom prípade pri zastaraní spustí
synchronizáciu pri čítaní (pozrite vyššie) a následne vráti `200` s hodnotou
`{ fixed, campaigns, tier }` — `tier` pochádza priamo z (prípadne práve
aktualizovaného) riadku vyrovnávacej pamäte a má iba informatívny charakter. Nikdy
nesprostredkúva informačný kanál priamo zo servera — vlastný zdroj trasy neobsahuje
žiadne volanie `fetch(`; sieťová komunikácia prebieha výhradne vnútri
`syncRadarReferrals()`, podľa rovnakého princípu používania iba miestnej
vyrovnávacej pamäte ako pri `/api/radar/catalog`.

### Používateľské rozhranie nástenky — karta „Bezplatné kredity“ na `/dashboard/radar`

Opätovne používa existujúcu stránku Radar
(`src/app/(dashboard)/dashboard/radar/page.tsx`) ako druhú kartu namiesto novej
trasy — pre funkciu, ktorá je obmenou údajov, ktoré stránka už načítava, to znamená
menší rozsah zmien v routovaní a i18n. Po udelení súhlasu ponúka panel kariet
**Katalóg** (existujúca tabuľka) a **Bezplatné kredity**:

- Karty, ktorých `requiredAction` začína na `Referral link · Prefer no referral?`, zobrazujú
  **Odkaz na odporúčanie** vedľa **Registrácia** a zároveň vedľa neho **Oficiálna stránka (bez odporúčania)**.
  Oficiálny odkaz je primárny, keď `userBenefit` chýba alebo má hodnotu `null`. Podmienky
  programu majú v prípade dostupnosti vlastný odkaz.
- Karty, ktorých akcia začína na `No referral ·`, zobrazujú iba oficiálny odkaz. Staršie
  karty zobrazujú svoje existujúce pokyny a odkaz **Získať kredity**.
- Kampane zobrazujú dátum ukončenia, ak je k dispozícii. Odkazy sa otvárajú na novej karte s `noopener noreferrer`.

### Hlavička poskytovateľa

Názov poskytovateľa odkazuje na oficiálnu webovú stránku. Ak je k dispozícii odporúčanie,
`ReferralDisclosure` zobrazuje **Odkaz na odporúčanie** vedľa **Registrácia**. Oficiálna stránka
je primárna akcia. Podmienky programu majú v prípade dostupnosti vlastný odkaz.

`ProviderDetailPageClient` načítava pevný zoznam z `GET /api/radar/referrals`.
Položka Radar poskytuje odkazy v hlavičke, ak je jej druh `fixo`, `isDefault` je true,
`referralDisclosureOf(requiredAction)` vráti `"referral"` a `officialUrl` je prítomná.
Jej oficiálna URL a odporúčanie majú prednosť pred odkazmi z katalógu.

Ak žiadna položka Radar nespĺňa podmienky, `resolveProviderHeaderLinks()` použije
`website` z katalógu a voliteľné `referral`. Tým sa pokrýva vypnutý Radar, synchronizácia
bez súhlasu, prázdna vyrovnávacia pamäť a poskytovateľ bez predvoleného odporúčania.
Staršie sponzorské odkazy používajú URL katalógu.

`ProviderSchema` overuje voliteľné pole `referral` v konštantách poskytovateľov:

- `url` je HTTPS URL odporúčania.
- `userBenefitKey` je kľúč v anglických správach používateľského rozhrania alebo `null`.
- `termsUrl` je požadovaná HTTPS URL s podmienkami programu.

---

## Ako samostatne hostiť informačný kanál

Fork alebo self-hoster, ktorý chce plnú kontrolu nad katalógom, môže publikovať svoj vlastný informačný kanál bez toho, aby sa dotkol kódu klienta. Môže ho obsluhovať každý statický hostiteľ, ktorý nastavuje hlavičky odpovede na cestu.

1. Vytvorte katalóg JSON, ktorý vyhovuje `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) s `schemaVersion: 2`. Dajte každej novej snímke vyššie `version` ako predchádzajúcej snímke. Pozri [Verzia podlaha](#version-floor).
2. Podpíšte presné bajty súboru pomocou páru kľúčov Ed25519. Podávajte súbor na `GET /v1/catalog/latest` s podpisom base64 v hlavičke odpovede `x-omniroute-feed-signature`. Zverejnite súbor a jeho podpis spoločne, pretože OmniRoute odmietne telo, ktoré sa nezhoduje s jeho podpisom. Nastavte tiež `x-omniroute-feed-tier` na `community`. Bez tejto hlavičky OmniRoute používa pole `tier` podpísaného tela. OmniRoute odošle `x-omniroute-radar-schema: 2` s požiadavkou katalógu a statický hostiteľ to môže ignorovať.
3. Nastavte `RADAR_FEED_URL` na nový základ URL a `RADAR_FEED_PUBKEY` na zodpovedajúci verejný kľúč (base64-DER SPKI alebo PEM) — pozrite si [referenciu env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Pri aktivovaných radarových obrazovkách sa prihláste cez `POST /api/radar/settings` (`{ optIn: true }`).

Nevyžadujú sa žiadne ďalšie zmeny kódu. — `verifyFeedBytes()` prevezme prepísanie automaticky (`getFeedPublicKeys()` v `src/lib/radar/pinnedKeys.ts`) a porovnanie verzií, overenie schémy a pravidlá zlúčenia platia identicky pre informačný kanál, ktorý je hosťovaný vo vlastnej réžii.

Odkazy na sprostredkovanie (pozri [Odkazy na sprostredkovanie (bezplatné kredity)](#referral-links-free-credits) vyššie) sú samostatným, voliteľným artefaktom: vidlica, ktorá slúži len `/v1/catalog/latest` stále plne funguje — `syncRadarReferrals()` sa degraduje na `{ status: "error" }` na `404` z `/v1/referrals/latest` a vyrovnávacia pamäť jednoducho zostáva prázdna, takže `GET /api/radar/referrals` neustále vracia `{ fixed: [], campaigns: [], tier: null }` namiesto zlyhania zvyšku stránky. Ak chcete ponúkať aj odkazy na sprostredkovanie, podávajte `GET /v1/referrals/latest` uspokojujúce `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) a podpíšte ho rovnakým párom kľúčov Ed25519 ako katalógový informačný kanál.

Propagácie používajú voliteľný artefakt `GET /v1/promotions/latest`. Podávajte tvar akceptovaný `parseRadarPromotionsFeed()` v `src/lib/radar/promotionsSchema.ts`. Nastavte hlavičku odpovede `x-omniroute-feed-tier` na `live` a podpíšte presné bajty rovnakým kľúčom.

Intel je voliteľný rovnakým spôsobom. Vlastný hostiteľ môže obsluhovať `GET /v1/intel/latest` pomocou `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) a podpísať presné bajty pomocou zdieľaného kľúča Ed25519. `404` z tohto koncového bodu vymaže lokálnu vyrovnávaciu pamäť Intel.

---

## Súvisiaca dokumentácia

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — vzor
  chybových odpovedí, ktorý používajú trasy `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — referencia pre `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

# Radar Free-Model Catalog (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Sanningens källa:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`** Bevisgräns för värdtjänst:** regler på serversidan som beskrivs här verifierades 2026-12-18 mot den avsiktligt privata radarservern vid exakt revision `main@13c768c1649439566a4979a67dc0b388df09d224`. Den implementeringen distribueras inte i detta OSS förråd; värdtillgänglighet förblir ett separat drifttillstånd.
>
> **Offentlig sida:** [radar.omniroute.online](https://radar.omniroute.online/) visar livekatalogen på engelska, med hela tabellen på [radar.omniroute.online/catalogo](https://radar.omniroute.online/catalogo). Den portugisiska sidan är [radar.omniroute.online/pt-br/](https://radar.omniroute.online/pt-br/).

Radar är en** valfritt tillägg** som överlagrar en signerad, nyligen kurerad frimodellkatalog ovanpå releasebaslinjen (`FREE_MODEL_BUDGETS` in `open-sse/config/freeModelCatalog.data.ts`). Det existerar eftersom det fria landskapet rör sig snabbare än släppkadens — leverantörer lägger till, förminskar eller avbryter gratiskvoter mellan releaser, och baslinjekatalogen kan bara uppdateras när en ny version skickas.

Utgivningskatalogen är tillgänglig utan en GitHub -stjärna. Radar uppdaterar gränser och status vid läsningstidpunkten och kan lägga till nyupptäckta modeller mellan releaser. Operatörer kan dölja och återställa modeller lokalt. Se [Sammanfogningsregler för lästid överlagring](#read-time-overlay-merge-rules).

---

## Leveransstatus

| Område            | Klientbeteende                                                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Signerad katalog  | `RADAR_ENABLED` exponerar Radar. Opt-in startar serverbaserade nedladdningar med Ed25519-verifiering, lokal cachning och modellöverskrivningar vid läsning.          |
| Hänvisningslänkar | Ett separat signerat flöde tillhandahåller fasta länkar och kampanjer enligt sitt eget uppdateringsschema.                                                           |
| Kampanjer         | Ett signerat flöde tillhandahåller kampanjsidan. Korten visar belopp, villkor, datum och verifieringsstatus.                                                         |
| Intel             | Ett separat signerat flöde tillhandahåller rankningar, katalogens aktualitet och katalogens förändringar. Radar-sidan länkar till Intel när en cache är tillgänglig. |
| CLI               | Kommandona `omniroute radar status` och `omniroute radar sync` använder det lokala API:et.                                                                           |

---

## Läsare för offentliga meddelanden

Den generiska meddelandeläsaren är separat från Radar-featureflaggan. Dashboardens startsida och
ändringsloggsvisaren hämtar repots offentliga `news.json` genom en vanlig `GET` till
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). De skickar ingen Radar-inställning, prompt,
leverantörskonfiguration, användningspost eller lokal avvisningsstatus.

`news.json` använder det slutna v2-schemat som implementeras av `parseNewsPayload()`:

- `schemaVersion: 2` och en begränsad `items[]`-samling;
- stabila, unika meddelandevärden för `id`;
- explicita fälten `active` och `publishedAt` i ISO-format;
- obligatorisk engelsk text med valfri lokaliserad text;
- valfria HTTPS-länkar utan autentiseringsuppgifter och en ikon från tillåtelselistan;
- urval med de nyaste aktiva först, språkreserv till engelska och lokal avvisning per ID.

Parsern accepterar tillfälligt den tidigare singularformen `{ active, title, message, ... }` så att
äldre forks kan migrera utan en trasig ändringsloggsvy. Ogiltiga flöden är inaktiva. Radar-
lanseringsposten levereras med `active: false`; att ändra detta till `true` är en separat åtgärd
efter merge och driftsättning och ändrar inte `RADAR_ENABLED` eller det fristående opt-in-valet för
flödessynkronisering.

### Allvarlighetsgrad och förfallodatum (v3, valfritt)

När featureflaggan `ANNOUNCEMENT_SEVERITY_ENABLED` är aktiverad (avstängd som standard) förstår
läsaren även en v3-representation av samma kanal, publicerad på
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` i `src/shared/utils/releaseNotes.ts`). När
flaggan är avstängd läser dashboarden endast `news.json`, precis som ovan, och begär aldrig v3-
filen.

`parseSeverityNewsPayload()` validerar det slutna v3-schemat:

- `schemaVersion: 3`, samma fält för poster som i v2, plus en obligatorisk `severity` på
  `info`, `warning` eller `critical` och ett valfritt `expiresAt` (datum och tid i ISO-format, efter
  `publishedAt`);
- en `critical`-post måste ha `expiresAt`; det finns ingen blockerande modal, utan en kritisk post är
  en markerad banner som kan avvisas;
- samma begränsningar som i v2: unika ID:n, HTTPS-länkar utan autentiseringsuppgifter, en ikon från
  tillåtelselistan och obligatorisk engelsk text.

Läsregler (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3-begäran är en `GET` utan autentiseringsuppgifter, med en bytegräns (64 KiB) och en tidsgräns
  (5 s);
- ett giltigt v3-flöde är auktoritativt, även om det är tomt, så en återkallelse som publiceras i v3
  gör inte att en v2-post kommer tillbaka; en otillgänglig, för stor eller ogiltig v3-fil faller
  tillbaka till `news.json`;
- v2 och den tidigare singularformen behåller sitt beteende och läses som `info`;
- en post är synlig när `publishedAt <= now < expiresAt`; dashboarden omvärderar vid nästa
  publicerings- eller förfallotidpunkt (`nextNewsTransitionMs()`), så ett tidsbegränsat meddelande
  försvinner från en öppen sida utan omladdning eller en ny begäran;
- startsidan visar ett meddelande, rangordnat efter allvarlighetsgrad och sedan datum, och hoppar
  över avvisade ID:n (avvisningen gäller fortfarande per ID); ändringsloggens nyhetsflik behåller
  kronologisk ordning och anger allvarlighetsgraden för varje post.

V3-filen måste behålla samma ID:n och aktiveringsstatus som `news.json` (Radar-posterna förblir
`active: false`); detta fastställs av `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Flagga: `RADAR_ENABLED` (skärmar aktiverade som standard; synkronisering kräver aktivt val)

Funktionsflaggan `RADAR_ENABLED` visar Radar-skärmarna som standard
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategorin `policies`,
`defaultValue: "true"`). Nedladdningar av feeden kräver separat samtycke.

**När flaggan uttryckligen är avstängd:**

- Radar API-läsningar och -skrivningar returnerar `404` före autentisering, inklusive
  de lokala modellstatus-endpointarna.
- Radar-katalogen, kombinationerna, erbjudandena och Intel-sidorna renderar
  `notFound()`. Guidad konfiguration visar ett meddelande om att flaggan är
  inaktiverad när den försöker läsa in en leverantör.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) returnerar den orörda baslinjen —
  samma antal poster, samma värden, där varje post är märkt med `origin: "baseline"` —
  och läser aldrig feed-cachen.
- Varje synkroniseringsmodul returnerar `{ status: "disabled" }` innan den kontaktar feed-tjänsten.

---

<a id="data-sync-is-a-separate-opt-in--the-privacy-promise"></a>

## Datasynkronisering är ett SEPARAT aktivt val — integritetslöftet

Det aktiva valet för synkronisering lagras i `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migreringen `136_radar_cache_settings.sql`). `syncRadar()` kontrollerar flaggan och medgivandet innan feed-tjänsten kontaktas:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Före det aktiva valet förblir schemaläggaren inaktiv, katalogen levererar releasebaslinjen och feedläsarna håller tillbaka cachade data och metadata.

När flaggan och det aktiva valet är aktiverade laddar synkronisering på serversidan ner de publicerade Radar-feeden via HTTPS. Katalogförfrågan använder `x-omniroute-radar-schema: 2`. De som driftar själva kan publicera en separat signerad v1-artefakt för klienter som utelämnar schemahuvudet.

Feed-tjänsten ser käll-IP-adressen. Om du auktoriserar [stjärnupplåsning](#star-unlock) skickar OmniRoute GitHub-token till Radar endast för att verifiera stjärnan. Det skickar det lagrade passet, som innehåller ditt GitHub-användar-ID och din inloggning, med varje synkronisering av katalogen, kampanjer, erbjudanden eller Intel. Hälso- och hänvisningsförfrågningar innehåller inget pass.

Radar-synkronisering skickar aldrig prompter, svar, konversationer, leverantörsautentiseringsuppgifter, modelltrafik, drifttid, latens eller lokal leverantörskonfiguration. OmniRoute verifierar varje feed-svar innan dess nyttolast cachas. Se [säkerhetsmodellen](#security-model).

Schemaläggaren kontrollerar katalogen, äldre erbjudanden och Intel ungefär en gång om dagen. För dessa feedar kan en matchande version förnya `fetchedAt` utan att ersätta den cachade nyttolasten. Hänvisningar och kampanjer har sex timmars färskhetsfönster. Hänvisningar kan även uppdateras vid läsning. Om synkronisering stängs av rensas de signerade feed-cacharna, stjärnpasset och GitHub-token. Lokala modellöverskridningar bevaras.

---

## Åtkomst- och säkerhetsregler som visas före valet att delta

Den inaktiva instrumentpanelen visar reglerna för synkroniseringsåtkomst och sekretess före
knappen för att välja att delta. Se [Star unlock](#star-unlock) för feedserverns åtkomstregler.
Kampanjer med ett slutdatum löper ut vid den tidpunkt som anges i feeden.

---

## End-to-end-aktivering och guidad konfiguration

1. Öppna `/dashboard/radar` och välj **Håll katalogen uppdaterad**, eller godkänn
   liveuppdateringar på `/dashboard/free-tiers`. Båda åtgärderna sparar samtycke med
   `POST /api/radar/settings` och `{ optIn: true }`.
2. Låt sidan synkronisera katalogen eller välj **Synkronisera nu**, och bekräfta den visade
   versionen och hämtningstiden. En autentiserad `GET /api/radar/status` visar opt-in-status
   och cachetillståndet för varje feed. `POST /api/radar/sync-all` kan uppdatera alla feeds.
3. Öppna `/dashboard/radar/setup?provider=<provider>` och följ leverantörens
   konfigurationsguide. Spara din anslutning via instrumentpanelen Providers, återgå till
   Radar och välj **Testa anslutning**.
4. Öppna `/dashboard/radar/combos` när kompatibla leverantörsanslutningar är aktiva.
   Granska den föreslagna familjen och skapa en kombination.
5. Läs in Radar och konfigurationssidan igen för att bekräfta att opt-in-statusen, den
   cachade katalogen och leverantörsanslutningen finns kvar.

## Privat länk till adminpanelen

`RADAR_ADMIN_URL` lägger valfritt till **Radar Admin ↗** omedelbart efter det användarsynliga
Radar-objektet i sidofältssektionen Costs. Den har avsiktligt inget standardvärde: när variabeln är
osatt eller ogiltig innehåller det statiska sidofältet, kommandopaletten och skärmen för anpassning av
sidofältet inget adminobjekt och ingen privat URL.

Värdet löses på serversidan och vidarebefordras endast via svaret från den management-autentiserade
`GET /api/settings` till en autentiserad dashboard-session eller till den betrodda
loopback-ägaren under en lokal bootstrap utan inloggning. CLI-, intern tjänst- och manage-scope API-nyckelautentisering
får inte värdet. Webbläsaren validerar svaret igen innan den externa länken skapas, som öppnas med
`noopener noreferrer`.

Använd en HTTPS-URL till en tunnel eller tailnet utan autentiseringsuppgifter. Vanlig HTTP accepteras endast för
en loopback-SSH-vidarebefordran som `http://127.0.0.1:9351`; andra scheman, inbäddade autentiseringsuppgifter, felaktigt
formaterade URL:er och fjärrdestinationer över HTTP nekas säkert och lämnar navigeringen inaktiv.

---

## Säkerhetsmodell

### Ed25519 signatur över exakta bytes

Flödesnyttolasten är signerad med Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) verifierar signaturen över** exakta svarsbytes** mottas över tråden — nyttolasten serialiseras aldrig innan verifiering, så en byte-för-byte-omkodning kan inte tyst ogiltigförklara eller kringgå signaturkontrollen. Verifieringsfel (`invalid_signature`) avbryter synkroniseringen innan nyttolasten någonsin analyseras eller cachelagras.

### Fäst offentlig nyckel + rotation

De offentliga verifieringsnycklarna är fästa i `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Nyckeln som signeras idag kommer först, och en offline-reservnyckel är redan fäst efter den, så en rotation väntar inte på en klientsläpp. En feed verifierar när någon fäst nyckel accepterar sin signatur. Vid rotation flyttas den nya signeringsnyckeln till fronten och den gamla stannar tills varje cachad feed har signerats om. `RADAR_FEED_PUBKEY` ersätter hela arrayen, så en gaffel ärver inte reservnyckeln.

### Gaffelvänliga env åsidosätter

Två env vars låter forks och self-hosters peka klienten på sitt eget flöde istället för standard OmniRoute tjänsten — se [Hur man själv är värd för ett flöde](#how-to-self-host-a-feed) nedan:

| Var                 | Ändamål                                                                                                                     |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Åsidosätter matningsbasen URL (standard `https://radar.omniroute.online`).                                                  |
| `RADAR_FEED_PUBKEY` | Åsidosätter den fästa publika nyckeln (base64-DER SPKI eller PEM), och ersätter den inbyggda arrayen med denna enda nyckel. |

### Version golv

`syncRadar()` jämför den signerade `version` från en nedladdad katalog med den cachade versionen. `compareVersions()` läser `YYYY.MM.DD.n` en numerisk komponent i taget. En högre version ersätter cachen. En äldre eller likvärdig version returnerar `{ status: "stale" }` och den cachade nyttolasten stannar. Det hindrar en komprometterad eller felkonfigurerad flödesslutpunkt från att rulla tillbaka en klient till en äldre nyttolast. En lika version som serveras med samma nivå förnyar fortfarande `fetchedAt`.

Två kompatibilitetsfall ersätter cachen vid eller under golvet:

- En katalog som används som `community` ersätter en cachad `live` katalog, även när dess version är äldre.
- En schema v2-katalog ersätter en cachad schema v1-katalog med samma version och serverade nivå.

### Två datum, och varför båda hålls

Ett cachat flöde har två distinkta datum, och att blanda ihop dem är hela poängen med att behålla båda:

| Fält          | Kommer från                | Svar                                            |
| ------------- | -------------------------- | ----------------------------------------------- |
| `generatedAt` | den signerade foderkroppen | hur gammal** data** är                          |
| `fetchedAt`   | denna installations klocka | när denna installation senast bekräftade cachen |

Ett flöde som hämtades för minuter sedan kan innehålla veckor gamla siffror, så `fetchedAt` ensam kan inte berätta för en operatör om överlagringen är fräschare än baslinjen den sitter på. Båda finns kvar i `radar_feed_cache`, returneras av `getRadarCatalog().meta` och rapporteras separat av `GET /api/radar/status`. En rad cachad innan `generated_at` kolumnen existerade (migrering 163) läses tillbaka som `null` — unknown förblir okänd snarare än att låna hämtningstiden. `radar_referrals_cache` har behållit sin egen `generated_at` sedan migration 142.

Versionsvåningen ovan jämför `version`, inte något av datumen.

Instrumentpanelen visar `Last fetched`. Erbjudandena och Intel-cachar lagrar endast `fetchedAt`, så deras poster i `GET /api/radar/status` utesluter `generatedAt`.

### Schemavalidering

De nedladdade byten tolkas och valideras mot `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, ett Zod schema)** efter** signaturverifiering. En schemafelmatchning returnerar `{ status: "invalid_schema" }` och cachen lämnas orörd. Den cachelagrade nyttolasten valideras defensivt igen vid varje läsning (`getRadarCatalog()`) — en skadad eller handredigerad cacherad faller tillbaka till baslinjen istället för att betjänas.

### Svarsstorlekstak (10 MB)

`syncRadar()` upprätthåller en** 10 MB hård keps** på flödessvarskroppen — är det signerade flödet ett JSON dokument i KB-skala, så allt förbi detta pekar på en felkonfigurerad eller fientlig `RADAR_FEED_URL` (eller en uppströms betjänande sopor), inte en legitim katalog. Verkställigheten är tvåskiktad:

1. En `Content-Length` preflight-kontroll hoppar över att läsa texten helt när rubriken redan deklarerar ett värde över taket.
2. En totalkontroll när du läser texten framtvingar locket även när `Content-Length` är frånvarande eller underskattar den verkliga storleken — headern är aldrig pålitlig på egen hand. Sammanfogning av de ackumulerade bitarna bevarar de exakta byte som behövs för Ed25519-signaturkontrollen efteråt.

Att överskrida taket returnerar `{ status: "too_large" }` och lämnar cachen orörd, enligt samma oförstörande mönster som alla andra synkroniseringsfel (`invalid_signature`, `invalid_schema`, `stale`).

---

## Hosting och foderkontrakt

Den officiella radarvärden är en statisk webbplats. Den publicerar signerade JSON filer och tar inget beslut per begäran om deras innehåll. OmniRoute verifierar Ed25519-signaturen över de exakta svarsbyten innan den analyserar eller cachar en feed. Se [Säkerhetsmodell](#security-model).

En feedvärd svarar på dessa förfrågningar. Endast katalogen krävs.

| Begäran                     | Vad OmniRoute läser                                             |
| --------------------------- | --------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Den signerade gratismodellkatalogen.                            |
| `GET /v1/referrals/latest`  | Det undertecknade hänvisningslänkflödet.                        |
| `GET /v1/promotions/latest` | Det undertecknade kampanjflödet.                                |
| `GET /v1/offers/latest`     | Det undertecknade arvet erbjuder flöde.                         |
| `GET /v1/intel/latest`      | Det signerade Intel-flödet.                                     |
| `GET /health`               | Stjärnportens status i `starGate`. Detta svar är inte signerat. |

Kontraktet använder tre rubriker.

| Rubrik                       | Riktning         | Kontrakt                                                                                      |
| ---------------------------- | ---------------- | --------------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Svar             | Base64 Ed25519 signatur för de exakta bodybytes, på varje signerad feed.                      |
| `x-omniroute-feed-tier`      | Svar             | Kompatibilitetsetikett. Se [Nivåer](#tiers-community-and-live).                               |
| `x-omniroute-radar-schema`   | Katalogförfrågan | OmniRoute skickar `2`. Den officiella värden serverar samma schema v2-fil med eller utan den. |

### Versioner och publiceringskadens

Den officiella utgivaren hämtar katalogen `version` från UTC minuten för publicering. Formatet är `YYYY.MM.DD.n`, där `n` är 100 plus minuterna som förflutit sedan midnatt UTC. En senare minut ger en högre version, så varje publikation passerar [versionsgolvet](#version-floor) även när katalogdata inte ändrades. Den officiella värden publicerar minst en gång om dagen.

Efter opt-in kontrollerar OmniRoute åldern på sina cachar varje timme. Den laddar ner katalogen, äldre erbjudanden och Intel igen efter 24 timmar. Hänvisningar och kampanjer har en sextimmarsperiod.

### Tilläggskatalogfält

`totals.rowSum`, `totals.socialGatedTokensPerMonth` och `priceReference` är valfria tillägg till katalogen. Om en av dem misslyckas med valideringen, behandlar klienten den som frånvarande och accepterar fortfarande flödet. `priceReference` är ett objekt med två positiva tal, `yearlyUsd` och `lifetimeUsd`, och ett `checkedAt` datum i `YYYY-MM-DD` format.

### Rader med grindar

Den officiella utgivaren ger en katalograd som listar `gates` a `budget.kind` av `rate_only`, som inte har någon månatlig tilldelning. När den grindade kvoten är känd bär raden den separat i `gatedTokensPerMonth`, med en valfri `gatedPoolId`. OmniRoute använder det beloppet endast när raden har en annan grind än `new-accounts-only`.

---

## Nivåer: `community` och `live`

Den statiska värden publicerar en signerad fil per feed. Varje klient som kan hämta ett flöde får samma innehåll. Nivån är en kompatibilitetsetikett. Värden skickar `community` med katalogen och hänvisningar, och `live` med kampanjer, äldre erbjudanden och Intel. Katalogschemat accepterar fortfarande båda värdena.

Med stjärntillämpning aktiv behöver en begäran till ett stjärnskyddat flöde ett giltigt pass. Om tjänsten avvisar begäran på grund av avsaknad av ett giltigt pass, kan sync returnera `star_required` och behålla den befintliga cachen.

### Hur OmniRoute läser den serverade nivån

Den serverade nivån kommer från `x-omniroute-feed-tier` -svarsrubriken. På den officiella värden säger den undertecknade katalogtexten `live` och rubriken säger `community`. OmniRoute litar på rubriken.

För katalogen och hänvisningarna accepterar `parseServedTierHeader()` `community` eller `live`. Om rubriken saknas eller är ogiltig använder katalogläsaren den signerade kroppens `tier` -fält och referensläsaren använder `community`. OmniRoute cachar det lösta värdet och visar det i instrumentpanelen.

Kampanjer kräver `live` i rubriken och returnerar `wrong_tier` för något annat värde. Äldre erbjudanden och Intel läser inte rubriken. De lagrar `live` när de accepterar det signerade flödet.

---

## Lås upp stjärnan

Flödets `GET /health` rapporterar `starGate` med `mode` (`off` eller `enforce`) och `enforceAfter` (en tidsstämpel eller `null`). Åtkomsten ändras endast när flödesservern ställer in `mode` till `enforce` och någon tidsstämpel `enforceAfter` har uppnåtts. Med `enforceAfter` inställt på `null` startar verkställigheten omedelbart.

När verkställigheten startar kräver livekataloguppdateringar, kampanjer, erbjudanden och Intel en stjärna på [OmniRoute GitHub förrådet](https://github.com/cheaper-inference/OmniRoute). De offentliga sidorna, katalogsummor och metodik, hänvisningar och foderhälsa är öppna utan stjärna. Releasekatalogen förblir också tillgänglig. Routing, `/v1/models` och `auto` använder releasekatalogen.

### Auktorisera och verifiera

1. Välja** Lås upp med GitHub** på radar- eller Free Tiers-instrumentpanelen när upplåsningskortet visas. Kör `omniroute radar star` i en terminal.
2. Ange den visade koden vid [github.com/login/device](https://github.com/login/device) och auktorisera enheten. GitHub-enhetsflödet begär inga OAuth omfång.
3. OmniRoute skickar token till radarflödesservern. Radar kontrollerar din stjärna och returnerar ett signerat pass. Instrumentpanelen försöker synkronisera igen när kontrollen lyckas och synkronisering är aktiverad. Om Radar inte kan hitta stjärnan, stjärnmarkera förvaret och välj** Kontrollera igen** eller använd `--recheck` för att återanvända den lagrade token.

När den sista `GET /health` rapporterade `mode` som `off` behövs ingen stjärna. `omniroute radar star` och `--recheck` säger det och avslutar med kod 0, utan en GitHub inloggning eller en begäran till Radar.

OmniRoute anropar `POST https://github.com/login/device/code` för att begära koden och `POST https://github.com/login/oauth/access_token` för att fråga efter token. Radar hanterar repository-star-kontrollen på sin feedserver. Under synkronisering försöker OmniRoute förnya ett pass nära utgången eller efter att flödet rapporterar att det har löpt ut.

### Förvaring och borttagning

OmniRoute lagrar passet, GitHub tokenet, inloggningen och passets utgång i den lokala SQLite `radar_settings` tabellen. Den krypterar passet och token i vila när `STORAGE_ENCRYPTION_KEY` är konfigurerat. Utan den nyckeln lagrar den dem som klartext. Flödesservern behåller inte token eller passerar.

För att ta bort auktoriseringen, kör `omniroute radar star --forget` eller skicka en autentiserad `DELETE /api/radar/star` till instrumentpanelen. Båda rensar det lagrade passet och token, tillsammans med inloggningen och passets utgång. Om du stänger av radarsynkronisering rensas de också.

### CLI alternativ

| Alternativ  | Beteende                                                         |
| ----------- | ---------------------------------------------------------------- |
| `--status`  | Visa aktuell upplåsningsstatus.                                  |
| `--forget`  | Rensa den lokala behörigheten.                                   |
| `--recheck` | Verifiera stjärnan igen med den lagrade token.                   |
| `--json`    | Skriv resultatet som JSON. Skicka enhetsuppmaningen till stderr. |

Använd en av `--status`, `--forget` eller `--recheck` per anrop. `--json` kan kombineras med vilken som helst av dem.

### Lokala instrumentpanelsrutter

Dessa rutter kräver autentisering och en aktiverad `RADAR_ENABLED` flagga.

| Metod    | Rutt                      | Beteende                                                |
| -------- | ------------------------- | ------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Starta enhetsauktorisering och returnera användarkoden. |
| `POST`   | `/api/radar/star/poll`    | Fråga efter auktorisering och verifiera stjärnan.       |
| `POST`   | `/api/radar/star/recheck` | Verifiera stjärnan med den sparade token.               |
| `DELETE` | `/api/radar/star`         | Rensa den sparade auktoriseringen.                      |

`start` och `recheck` svarar `409` med koden `star_not_required` när den senast rapporterade `mode` är `off`.

---

## Regler för overlay-sammanslagning vid läsning

`applyFeed()` (`src/lib/radar/applyFeed.ts`) sammanfogar det cachade feedet **över**
den statiska baslinjen **vid läsning**, inuti `getRadarCatalog()`. Baslinjearrayen
(`FREE_MODEL_BUDGETS`) ändras aldrig — en `MergedEntry[]` beräknas på nytt vid varje anrop.

Fyra regler, i prioritetsordning:

1. **Feedet skriver aldrig över en lokal åsidosättning.** Per fält: om operatören har
   anpassat ett fält för en post (`localOverrides`-map, med nyckeln `provider:modelId`),
   hoppas feedets värde för just det fältet över — operatörens värde gäller.
2. **`enabled: false` inaktiverar posten, med proveniens.** En feed-post som stänger av
   en post sätter `enabled: false` och `disabledBy: "radar"` i det sammanslagna resultatet,
   så att UI:t kan förklara _varför_ en post gick från tillgänglig till inaktiverad.
3. **En användartillagd post som inte finns i feedet finns kvar oförändrad.** Poster som
   bara finns i baslinjen (eller lades till lokalt) och inte har någon motsvarande feed-post
   skickas vidare oförändrade.
4. **En tombstonad post återupplivas aldrig.** Om operatören uttryckligen har tagit bort en
   post (`tombstones`-mängden) återställer inte feedet posten om samma
   `provider:modelId` läggs till igen i en senare version.

De redigerbara fälten och tombstones sparas i
`radar_local_model_state` (migreringen `153_radar_local_model_state.sql`). Den publika DB-adaptern
(`src/lib/db/radar.ts`) omvandlar dessa rader till den `localOverrides`-map och den
`tombstones`-mängd som används av `applyFeed()`; i produktion läser `getRadarCatalog()` in detta
tillstånd efter att flagg-, cache- och schemagates har passerats. Endast `displayName` och `enabled`
kan redigeras av operatören. Provider-/modellidentitet, feedproveniens, kvot, funktioner, ToS
och konfigurationsdata kan inte skrivas via detta gränssnitt.

Dashboarden exponerar fyra lokala åtgärder:

- **Redigera** ändrar det lokala visningsnamnet och det aktiverade tillståndet.
- **Återställ lokala ändringar** rensar båda redigerbara fälten utan att ändra en tombstone.
- **Dölj** skapar en tombstone, så att senare feeduppdateringar inte kan återskapa raden.
- **Återställ** tar bort tombstonen; en separat sparad åsidosättning fortsätter att gälla.

Ett feed med `enabled: false` är fortfarande säkerhetsundantaget: det vinner över ett
inaktuellt lokalt `enabled: true`, håller den sammanslagna posten inaktiverad och
registrerar `disabledBy: "radar"`.

Katalogpublikationer använder `schemaVersion: 2`. `contextWindow` och var och en av `tools`, `vision` och
`thinking` är oberoende av varandra `number | null` / `boolean | null`: `null` betyder okänt, medan
`false` betyder att en officiell providerkälla som uttryckligen bekräftats av D16 anger att funktionen saknas.
Interna OmniRoute-register-/modellspecifikationsflaggor befordras aldrig direkt till fakta i feedet. Klienten
accepterar fortfarande v1-ögonblicksbilder; eftersom den gamla byggaren använde `false` som platshållare för
frånvaro normaliseras v1 `false` till okänt, medan v1 `true` fortsätter att vara ett faktum. Okända
schemaversioner stängs säkert, och den senaste giltiga cachen förblir tillgänglig. Varje v2-modell med ett
icke-null-värde för kontext/funktion måste innehålla en autentiseringsuppgiftsfri HTTPS
`metadataEvidenceUrls[]`; annars misslyckas schemavalideringen och cachen ersätts inte. Katalogtabellen
visar alla tre tillstånden som `✓`, `✕` och `?`.

### Guidade kombinationer och MCP-åtkomst

Bekräftade `familyId`-värden överlever overlay-sammanslagningen vid läsning och styr den rena
modulen `buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). En familj föreslås
endast när minst två distinkta providers har aktiva anslutningar och exponerar det exakt kurerade
modell-ID:t. Inaktiverade modeller, inaktiva providers, saknade modell-ID:n, ensamstående familjer
och tvetydiga alias-/prefixmatchningar stängs säkert. Förslag använder den befintliga strategin
`priority` och sorterar det största återkommande månadsbeloppet först; UI:t skapar dem endast via
`POST /api/combos`.

Det guidade UI:t finns på `/dashboard/radar/combos`. Det läser endast de lokala
`GET /api/radar/catalog`- och `GET /api/combos/builder/options`-endpoints. Det initierar aldrig
Radar-synkronisering, läser aldrig provideruppgifter och skriver aldrig direkt till kombinationsdatabasen.

MCP-klienter kan läsa samma lokala projektion med `omniroute_radar_catalog` (`read:radar`). De
valfria filtren `provider`, `familyId` och `enabledOnly` utvärderas efter en lokal
`GET /api/radar/catalog`-läsning. Dess slutna output innehåller katalogmetadata samt provider/modell,
visningsnamn, `familyId`, kvot, funktioner, aktiverat tillstånd, ursprung och `disabledBy`; konfigurations-URL:er,
steg, anslutningar, e-postadresser, nycklar och hänvisningsdata returneras aldrig. Detta verktyg är
skrivskyddat och anropar aldrig `/api/radar/sync`.
När det cachade feedet är äldre än den installerade katalogen är `meta.olderThanRelease` `true` och
verktyget returnerar modeller från den installerade katalogen med lokala åsidosättningar och tombstones tillämpade.

### Proveniensmarkörer

Varje sammanslagen post innehåller ett `origin`-fält som UI:t visar som en etikett:

- `"baseline"` — oförändrad från den statiska releasekatalogen.
- `"radar"` — ett eller flera fält har uppdaterats av feedet.
- `"local"` — operatören har minst en lokal åsidosättning för denna post (lokala
  åsidosättningar vinner alltid över feedet enligt regel 1, oavsett vad feedet anger).

---

## Lokala ytor — aldrig en feed proxy

De lokala radarruttfamiljerna nedan backar UI under `src/app/api/radar/`:

| Rutt                                  | Metod  | Ändamål                                                                                                                                      |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Returnerar den sammanslagna katalogen (`getRadarCatalog()`) från den lokala cachen.                                                          |
| `/api/radar/sync`                     | POST   | Utlöser `syncRadar()` -serversidan; returnerar den resulterande statusen.                                                                    |
| `/api/radar/settings`                 | GET    | Returnerar `{ optIn }`.                                                                                                                      |
| `/api/radar/settings`                 | POST   | Ställer in opt-in från `{ optIn: boolean }`.                                                                                                 |
| `/api/radar/referrals`                | GET    | Returnerar `{ fixed, campaigns, tier }` från den lokala cachen — se [referenslänkar](#referral-links-free-credits) nedan.                    |
| `/api/radar/promotions`               | GET    | Returnerar `{ promotions, meta }` från den lokala kampanjens cache.                                                                          |
| `/api/radar/promotions/sync`          | POST   | Kör `syncRadarPromotions()` -serversidan när du har valt in.                                                                                 |
| `/api/radar/promotions/{id}/feedback` | POST   | Skickar en anonym `works` eller `ended` -röst när du har valt radarsynkronisering.                                                           |
| `/api/radar/offers`                   | GET    | Returnerar aktiva poster från äldre erbjudandens cache.                                                                                      |
| `/api/radar/offers/sync`              | POST   | Kör `syncRadarOffers()` -serversidan när du har valt in.                                                                                     |
| `/api/radar/intel`                    | GET    | Returnerar verifierade lokala Intel och dess cache-metadata.                                                                                 |
| `/api/radar/intel/sync`               | POST   | Utlöser `syncRadarIntel()` -serversidan när den är med.                                                                                      |
| `/api/radar/status`                   | GET    | Returnerar skrivskyddad lokal settings/cache -status för katalog, hänvisningar, erbjudanden och Intel, utan hemligheter.                     |
| `/api/radar/sync-all`                 | POST   | Kör synkronisering på serversidan för kataloger, hänvisningar, äldre erbjudanden, kampanjer och Intel. Returnerar en status för varje flöde. |
| `/api/radar/local-model-state`        | GET    | Listar kvarstående åsidosättningar och gravstenar för edit/restore kontroller.                                                               |
| `/api/radar/local-model-state`        | PATCH  | Ställer in eller rensar de validerade `displayName`/`enabled` åsidosättningsfälten.                                                          |
| `/api/radar/local-model-state`        | PUT    | Skapar eller tar bort en gravsten med `{ provider, modelId, tombstoned }`.                                                                   |
| `/api/radar/local-model-state`        | DELETE | Rensar redigerbara åsidosättande fält samtidigt som eventuell gravsten bevaras.                                                              |

Webbläsaren pratar med den lokala OmniRoute servern. Flödesnedladdningar körs på serversidan i `src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` och `intelSync.ts`.

Alla radarändpunkter returnerar `404` när `RADAR_ENABLED` är avstängd (se [flaggan](#flag-radar_enabled-default-off) ovan), och dirigerar felsvar genom `buildErrorBody()`/`sanitizeErrorMessage()` enligt repo-omfattande felsaneringsregel (`docs/security/ERROR_SANITIZATION.md`).

### Autentisering

Alla Radar-slutpunkter kräver autentisering via `isAuthenticated()` (`src/shared/utils/apiAuth.ts`) — en dashboard-sessionscookie eller en management-scoped API nyckel, samma gate som skyddar resten av `/api/settings/*`. Den avlagda `404` kontrollen körs alltid** före** auth-kontrollen, så en installation med `RADAR_ENABLED` av förblir byte-identisk (ingen auth-prompt bara för att ta reda på att ytan inte existerar); när flaggan väl är på får en oautentiserad begäran `401` innan någon DB läser eller skriver.

`GET /api/free-tier/summary` betjänar den fria katalogen som används av instrumentpanelen. En aktuell radaröverlagring är tillgänglig för alla som ringer. Utgivningskatalogen fungerar som reserv när en aktuell överlagring inte är tillgänglig. De befintliga summorna och `perModel` hedrar `?excludeTosAvoid=1`. Instansens användning och återstående tokens är endast tillgängliga med autentisering.

- `source` ger katalogens `kind` (`release` eller `radar`), `version`, `generatedAt` och `servedAt` i UTC. För en release är `version` `null` och `generatedAt` är releasekatalogens kurationsdatum.
- `realTokens` räknar kvalificerade återkommande tokens med varje delad kvot räknad en gång, exklusive ToS-`avoid` -poster. `socialGatedTokens` rapporterar den separata summan bakom sociala grindar. Båda använder den visade katalogen och tillämpar de offentliga rubrikreglerna oavsett frågefiltret.
- `rowSum` innehåller `row-sum-v1` metoden, `liveTokens`, `retiredTokens`, `totalTokens` och `retiredShare`. Den lägger till återkommande kvoter rad för rad, inklusive kvalificerade avslutade erbjudanden. `rowSumSource` identifierar foder- eller utsläppsberäkningen. En matningsmetod som saknas eller inte stöds använder frisättningsberäkningen. Klienter bör endast visa radsumman bredvid `realTokens` när `rowSumSource` matchar `source.kind`.
- `priceReference` är `{ yearlyUsd, lifetimeUsd, checkedAt }` när det serverade radarflödet innehåller en giltig referens. Det är `null` annars. `checkedAt` använder `YYYY-MM-DD`.
- Varje `perModel` rad inkluderar `inRelease` för medlemskap i den levererade gratismodellkatalogen och `routable` för leverantörsmedlemskap i det lokala registret.
- `activePromotions` rapporterar `{ tokens, count, nextExpiry, asOf }` från den lokala kampanjens cache. Det är `null` när Radar är inaktiverat eller cachen är otillgänglig. Behörighetsreglerna listas under [Kampanjer](#promotions).

### Hur man skickar en kampanjledning

Använd [formuläret för potentiella kunder för Radar-kampanj på GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml) för att berätta om ett leverantörserbjudande. Ange leverantörens namn, erbjudandelänken på den egna webbplatsen och vad erbjudandet innehåller. Om leverantören inte har någon erbjudandesida, länka till dess hemsida och förklara var du såg erbjudandet i detaljerna.

Lägg till slutdatumet om du vet det, var du såg erbjudandet och en separat källlänk om du har en. Fyll i båda bekräftelserna. Kryssrutan för belöning är valfri. Fälten för hänvisningslänk och villkor för hänvisningsprogram är både valfria och offentliga.

En person kontrollerar varje lead innan något erbjudande publiceras.

### Erbjuder klubbpolicy

1. Ett inlägg är en ledtråd, inte ett bevis. Vi kontrollerar varje erbjudande innan det hamnar på listan. Om vi hittar den på leverantörens egen sida får den ett "Verified"-märke och det datum vi kontrollerade. Om vi inte kan hitta den där, kan den fortfarande hamna på listan, markerad som ej verifierad.
2. Vad kommer in: registreringskrediter, återkommande krediter, tidsbegränsade kampanjer, modeller som är gratis under en begränsad tid, bonusar från en leverantörs officiella hänvisningsprogram och erbjudanden vi själva har förhandlat fram.
3. Det som aldrig kommer in: tredjepartskoder, delade nycklar, förkortade länkar, länkar utanför leverantörens domän, knep för flera konton, kryphål för fakturering, "anslut din plånbok"-erbjudanden och allt som behöver programvara från tredje part. Endast riktiga erbjudanden. Inga knep.
4. Vissa länkar är hänvisningslänkar. De flesta är våra. Om du föreslår ett erbjudande som vi godkänner och skickar din egen remisslänk med det, visar vi din länk på det erbjudandet i 7 dagar, så länge som programmets villkor tillåter offentliga inlägg. Efter det går erbjudandet tillbaka till vår länk eller till den officiella sidan. Varje referenslänk säger "Referral link" bredvid knappen, med den officiella länken bredvid. Vi listar endast hänvisningsprogram vars villkor tillåter offentliga inlägg.
5. Kampanjer ändrar inte våra gratis-token-nummer. Medan en kampanj är aktiv visas den som en extra märkt ovanpå det officiella numret, och den försvinner när kampanjen slutar. Endast kampanjer som leverantören anger i tokens räknas mot det extra. Dollarkrediter stannar i dollar.
6. Bots hittar bara erbjudanden. En person godkänner var och en, en i taget. En bot tar bara ner ett erbjudande när det går ut eller när sidan vi kollade är nere två gånger i rad.
7. Som standard behåller vi inte namnet, handtaget eller texten för den som skickade en lead. Vill du ha en belöning? Markera rutan i formuläret för potentiella kunder, lägg till din hänvisningslänk eller båda. Den första personen som skickar ett erbjudande som visar sig vara giltigt får en belöning när erbjudandet går live. En hänvisningslänk som du skickar stannar kvar på erbjudandet i 7 dagar (se punkt 4), och vad programmet än betalar för registreringar genom den går till dig. Båda remissfälten är offentliga, liksom resten av frågan.
8. Vem som helst kan markera ett erbjudande som "Works" eller "Ended". Antalet visas på kortet och återställs när erbjudandet ändras eller en gruppmedlem godkänner det igen. Tre eller fler "Avslutade" röster, fler än "Works", flytta erbjudandet till framsidan av våra checkar och lägg till en "Vi kontrollerar"-anteckning. Röster tar aldrig ner ett erbjudande. Vi lagrar inte vem som röstade. En röst behåller bara en kodad ID, och gränsen mot missbruk håller en kodad form av din IP adress i 10 minuter.

---

## Kampanjer

Öppna** Kampanjer** i Radar för att se erbjudanden från det signerade `GET /v1/promotions/latest` flödet. Dashboardsidan är `/dashboard/radar/offers`. Den döljer poster vid deras sluttid och visar start- och slutdatum när flödet levererar dem.

Varje kort listar villkoren, inklusive grindar som ett obligatoriskt kort eller telefonnummer. Erbjudanden som endast är tillgängliga i en leverantörs verktyg bär** Endast inuti verktyget** emblem. Kort visar** Verifierad på leverantörens sida** eller** Ej verifierad** baserat på `verified`. Kontrolldatumet visas separat efter** Kontrolleras på leverantörens sida på** eller** Kontrolleras manuellt på** , beroende på kontrollmetoden. Krediter angivna i dollar visas i dollar. När ett kort har en hänvisningslänk,** Remisslänk** visas bredvid** Anmäl dig** . De** Officiell sida (ingen remiss)** länken sitter bredvid den.

Webbläsaren läser `GET /api/radar/promotions` för att ladda den lokala cachen. Den kan begära en uppdatering genom `POST /api/radar/promotions/sync`. `syncRadarPromotions()` laddar ner flödet efter opt-in och verifierar signaturen innan nyttolasten analyseras och cachelagras. Timschemaläggaren uppdaterar kampanjcachen när den är minst sex timmar gammal. En version med samma flöde uppdaterar hämtningstiden. En misslyckad uppdatering lämnar cachen tillgänglig.

`GET /api/free-tier/summary` räknar aktiva kampanjer separat i `activePromotions`. Ett erbjudande kvalificerar sig om det har startat, har ett framtida slutdatum, tillhandahåller API tokens och inte har några grindar. Summan accepterar dagliga, månatliga och engångsbelopp. Dagliga mängder använder 30 dagar. För varje leverantör tar summan det största berättigade beloppet. Båda verifieringstillstånden kan kvalificera sig. Den återkommande siffran, `rowSum` och `socialGatedTokens` beräknas från den fria katalogen.

Erbjudanden använder sin egen signerade artefakt, `GET /v1/offers/latest` och en separat cache. `syncRadarOffers()` laddar ner flödet när funktionsflaggan är aktiverad och operatören har valt in. Efter cutoff kräver flödet också ett giltigt radarpass.

---

## Radar Intel, supportermärke och CLI

Intel är en signerad artefakt hos `GET /v1/intel/latest`. Den stängda `RadarIntelFeedSchema` accepterar endast radarägda ELO rankningar som härleds av den privata kuratorn från bekräftade jämförelser och faktakatalogens age/count deltas härledda från signerade katalogöversiktsbilder. Metodiken är fixerad till initial rating 1000 och K = 32. En tom ranking är giltig när ingen jämförelse har bekräftats; klienten syntetiserar aldrig en.

`syncRadarIntel()` laddar ner flödet efter opt-in och verifierar de exakta svarsbytena med Ed25519 före schemavalidering. Efter cutoff kräver matningen även ett giltigt radarpass. En nyare version ersätter den lokala ögonblicksbilden, och en likvärdig version uppdaterar endast sin hämtningstid. En uppströms `404` returnerar `{ status: "unpublished" }` och rensar Intels cache. Andra HTTP fel bevarar cachen. Radarhuvudsidan visar Intel-länken när lokal status rapporterar en tillgänglig cache. Att öppna `/dashboard/radar/intel` visar det tomma tillståndet direkt när ingen ögonblicksbild är tillgänglig.

`radar-supporter` -märket känner igen tidiga Radar-supportrar. Befintliga utmärkelser förblir registrerade. Radarsynkronisering utfärdar inte längre märket.

CLI exponerar `omniroute radar status` och `omniroute radar sync`. Båda kommunicerar med den lokala OmniRoute API. `status` läser `GET /api/radar/status`. `sync` skickar en `POST /api/radar/sync-all` och skriver ut resultatet för varje feed.

---

## Remisslänkar (gratis krediter)

Radar synkroniserar hänvisningslänkar från det fristående `GET /v1/referrals/latest` flödet enligt sitt eget schema. Flödet är öppet utan en GitHub stjärna.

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

Kroppen bär inget `tier` fält. `x-omniroute-feed-tier` -svarshuvudet är källan för den serverade nivån (`referralsSync.ts::syncRadarReferrals`); en absent/unrecognized header försämras till `"community"`, det minst privilegierade antagandet. `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) validerar hela kroppen. Båda listorna använder `RadarReferralWithDisclosureSchema`, som utökar `RadarReferralSchema` med valfria `officialUrl`, `userBenefit`, `projectBenefit` och `termsUrl` fält. Parsern ignorerar ett felaktigt valfritt fält och behåller resten av posten. Varje hänvisning URL måste använda HTTPS.

Det OLD -kataloginbäddade `referrals` fältet på `RadarFeedSchema` (`feedSchema.ts`) hålls för bakåtkompatibelt med redan cachade katalogflöden, men `getRadarReferrals()` läser det inte längre — se [Accessor](#accessor) nedan.

### Synkronisera

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) hanterar nätverksförfrågningar om hänvisningar. Den returnerar `disabled` när flaggan är avstängd och `opt_out` när sync är avstängd. Den laddar ner `${RADAR_FEED_URL}/v1/referrals/latest` med samma `RADAR_FEED_URL` och `RADAR_FEED_PUBKEY` -gaffelöverstyrningar som katalogen. Remissflödet förblir öppet utan ett radarpass. Klienten verifierar Ed25519-signaturen över de exakta svarsbytena (`verifyFeedBytes`), validerar flödet mot `RadarReferralsFeedSchema` och cachar det i `radar_referrals_cache` tabellen (migrering `142_radar_referrals_cache.sql`), separat från `radar_feed_cache`. Ett svarslock på 10 MB och ett `generatedAt` -golv avvisar ett inkommande flöde som är äldre än det cachade, vilket skyddar mot uppspelning av en äldre signerad artefakt. En lika tidsstämpel accepteras: den officiella värden publicerar en referensfil per publikation, serverad med `community` nivån och stämplad med den publikationens `generatedAt`, så att hämta samma publikation igen returnerar samma tidsstämpel. Kastar aldrig — returnerar alltid ett statusobjekt; fel har aldrig en stackspårning i `reason`.

Två triggers håller hänvisningscachen varm, båda oberoende av katalogens egen 24h-kadens:

- **Synkronisera vid läsning** — efter opt-in anropar `GET /api/radar/referrals` `syncRadarReferrals()` inline när cachen saknas eller minst `REFERRALS_STALE_MS` gammal (6h, `shouldSyncReferralsOnRead()`), innan svaret visas. Det är detta som gör fasta länkar "alltid aktuella" för nästa laddning av instrumentpanelen, utan att vänta på någon bakgrundstimer.
- **Schemaläggare sidosynkronisering** — `radarSchedulerTick()` (`scheduler.ts`) utvärderar självständigt hänvisningarnas inaktuella på samma timmes bock som används för katalogen, och anropar `syncRadarReferrals()` vid förfallodagen. Detta körs oavsett om själva katalogen var på grund av den bocken, och påverkar aldrig `RadarTickResult` form (endast biverkningar av bästa ansträngning, sväljs vid fel).

### Tillbehör

`src/lib/radar/index.ts` exporterar två skrivskyddade accessorer. De returnerar tomma resultat när flaggan är avstängd, synkroniseringen inte har något samtycke eller cachen saknas eller är ogiltig.

- `getRadarReferrals()` läser fasta länkar och kampanjer från `radar_referrals_cache` och validerar dem med `RadarReferralsFeedSchema`. `filterLiveCampaigns()` håller kampanjer utan ett slutdatum och de vars `validUntil` ligger i framtiden. En kampanj försvinner från svaret vid dess sluttid.
- `getDefaultReferralFor(provider)` → `fixed` -hänvisningen med `isDefault: true` för den leverantören, eller `null`. Tittar bara på `fixed` — en kampanj används aldrig som en leverantörs "standard" länk.

Själva "vilken hänvisning är standard för en leverantör"-regeln finns i `findDefaultReferral()` (`src/lib/radar/referrals.ts`), en liten ren funktion med** ingen DB import** — är det säkert att importera till en `"use client"` -komponent. `getRadarReferrals`/ `getDefaultReferralFor` (i `index.ts`) drar in `@/lib/db/radar` och förblir därför endast server; leverantörens instrumentpanel importerar `referrals.ts` direkt istället för `index.ts` (se nedan) för att undvika buntning av `better-sqlite3` i webbläsaren.

### `GET /api/radar/referrals`

Följer exakt samma grindordning som alla andra radarvägar: `RADAR_ENABLED` off → `404` (markerad först, byte-identisk tröghet); oautentiserad → `401`; annars utlöser en sync-on-read (se ovan) när det är inaktuellt, då kommer `200` med `{ fixed, campaigns, tier }` — `tier` direkt från (möjligen nyss uppdaterade) cache-raden och är rent informativt. Proxa aldrig feedservern direkt — ruttens egen källa innehåller inget `fetch(` -anrop; nätverket händer bara i `syncRadarReferrals()`, samma princip för endast lokal cache som `/api/radar/catalog`.

### Dashboard UI — Fliken "Gratis krediter" på `/dashboard/radar`

Återanvänder den befintliga radarsidan (`src/app/(dashboard)/dashboard/radar/page.tsx`) som en andra flik istället för en ny rutt — mindre routing/i18n -yta för en funktion som är en variant av data som sidan redan hämtar. När du har valt in, erbjuder flikfältet** Katalog** (befintlig tabell) och** Gratis krediter** :

- Kort vars `requiredAction` börjar med `Referral link · Prefer no referral?` show** Remisslänk** bredvid** Anmäl dig** , med** Officiell sida (ingen remiss)** bredvid den. Den officiella länken är primär när `userBenefit` saknas eller `null`. Programvillkor har sin egen länk när de är tillgängliga.
- Kort vars handling börjar med `No referral ·` visar bara den officiella länken. Äldre kort visar sina befintliga instruktioner och en** Gör anspråk på krediter** länk.
- Kampanjer visar slutdatum när de finns. Länkar öppnas i en ny flik med `noopener noreferrer`.

### Leverantörshuvud

Leverantörens namn länkar till den officiella webbplatsen. När en remiss finns tillgänglig visas `ReferralDisclosure`** Remisslänk** bredvid** Anmäl dig** . Den officiella sidan är den primära åtgärden. Programvillkor har sin egen länk när de är tillgängliga.

`ProviderDetailPageClient` läser den fasta listan från `GET /api/radar/referrals`. En radarpost tillhandahåller rubriklänkarna när dess typ är `fixo`, `isDefault` är sant, `referralDisclosureOf(requiredAction)` returnerar `"referral"` och `officialUrl` är närvarande. Dess officiella URL och hänvisning har företräde framför kataloglänkarna.

Om ingen radarpost kvalificerar sig använder `resolveProviderHeaderLinks()` katalogen `website` och valfri `referral`. Detta täcker en inaktiverad radar, synkronisering utan samtycke, en tom cache och en leverantör utan standardhänvisning. Äldre sponsorlänkar använder katalogen URL.

`ProviderSchema` validerar det valfria `referral` -fältet på leverantörskonstanter:

- `url` är HTTPS -hänvisningen URL.
- `userBenefitKey` är en nyckel i engelska UI -meddelanden eller `null`.
- `termsUrl` är den obligatoriska HTTPS URL för programvillkoren.

---

## Hur man själv är värd för ett flöde

En gaffel eller självvärd som vill ha full kontroll över katalogen kan publicera sitt eget flöde utan att röra klientkoden. Vilken statisk värd som helst som ställer in svarsrubriker per sökväg kan betjäna den.

1. Bygg en JSON katalog som uppfyller `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) med `schemaVersion: 2`. Ge varje ny ögonblicksbild en högre `version` än den tidigare. Se [versionsgolvet](#version-floor).
2. Signera de exakta filbytena med ett Ed25519-nyckelpar. Servera filen på `GET /v1/catalog/latest` med base64-signaturen i `x-omniroute-feed-signature` svarshuvudet. Publicera filen och dess signatur tillsammans, eftersom OmniRoute avvisar en text som inte matchar dess signatur. Ställ in `x-omniroute-feed-tier` till `community` också. Utan den rubriken använder OmniRoute `tier` -fältet för den signerade kroppen. OmniRoute skickar `x-omniroute-radar-schema: 2` med katalogförfrågan, och en statisk värd kan ignorera den.
3. Ställ `RADAR_FEED_URL` till den nya basen URL och `RADAR_FEED_PUBKEY` till den matchande publika nyckeln (base64-DER SPKI eller PEM) — se [env var-referensen](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Med radarskärmarna aktiverade, välj in via `POST /api/radar/settings` (`{ optIn: true }`).

Inga andra kodändringar krävs — `verifyFeedBytes()` plockar upp åsidosättningen automatiskt (`getFeedPublicKeys()` in `src/lib/radar/pinnedKeys.ts`), och versionsjämförelse, schemavalidering och sammanslagningsreglerna gäller identiskt för ett självvärderat flöde.

Remisslänkar (se [Remisslänkar (gratis krediter)](#referral-links-free-credits) ovan) är en separat, valfri artefakt: en gaffel som bara tjänar `/v1/catalog/latest` fungerar fortfarande fullt ut — `syncRadarReferrals()` degraderas till `{ status: "error" }` på en `404` från `/v1/referrals/latest` och cachen förblir helt enkelt tom, så `GET /api/radar/referrals` fortsätter att returnera `{ fixed: [], campaigns: [], tier: null }` istället för att misslyckas med resten av sidan. För att även erbjuda hänvisningslänkar, servera `GET /v1/referrals/latest` satisfying `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) och signera den med samma Ed25519 nyckelpar som katalogflödet.

Kampanjer använder den valfria `GET /v1/promotions/latest` artefakten. Servera formen som accepteras av `parseRadarPromotionsFeed()` i `src/lib/radar/promotionsSchema.ts`. Ställ in `x-omniroute-feed-tier` svarshuvudet till `live` och signera de exakta byten med samma nyckel.

Intel är valfritt på samma sätt. En självvärd kan betjäna `GET /v1/intel/latest` med `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) och signera de exakta byten med den delade Ed25519-nyckeln. En `404` från denna slutpunkt rensar den lokala Intel-cachen.

---

## Relaterad dokumentation

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — mönstret för
  felsvar som `/api/radar/*`-rutterna följer.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — referens för `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

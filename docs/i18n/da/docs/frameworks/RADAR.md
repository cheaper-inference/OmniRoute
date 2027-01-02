# Radar Free-Model Catalog (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Sandhedens kilde:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`** Hosted-service bevisgrænse:** server-side regler beskrevet her blev verificeret 2026-12-18 mod den bevidst private Radar-server ved nøjagtig revision `main@13c768c1649439566a4979a67dc0b388df09d224`. Den implementering er ikke distribueret i dette OSS lager; hostet tilgængelighed forbliver en separat driftstilstand.
>
> **Offentlig side:** [radar.omniroute.online](https://radar.omniroute.online/) viser live-kataloget på engelsk med den fulde tabel på [radar.omniroute.online/catalogo](https://radar.omniroute.online/catalogo). Den portugisiske side er [radar.omniroute.online/pt-br/](https://radar.omniroute.online/pt-br/).

Radar er en** valgfri tilføjelse** der overlejrer et underskrevet, nykurateret fri-modelkatalog oven på udgivelsens baseline (`FREE_MODEL_BUDGETS` in `open-sse/config/freeModelCatalog.data.ts`). Det eksisterer, fordi det frie lag-landskab bevæger sig hurtigere end udgivelseskadence — -udbydere tilføjer, formindsker eller afbryder gratis kvoter mellem udgivelser, og basiskataloget kan kun opdateres, når en ny version sendes.

Udgivelseskataloget er tilgængeligt uden en GitHub stjerne. Radar opdaterer grænser og status på læsetidspunktet og kan tilføje nyopdagede modeller mellem udgivelser. Operatører kan skjule og gendanne modeller lokalt. Se [regler for fletning af overlejring af læsetid](#read-time-overlay-merge-rules).

---

## Leveringsstatus

| Område           | Klientadfærd                                                                                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Signeret katalog | `RADAR_ENABLED` eksponerer Radar. Tilvalg starter downloads på serversiden med Ed25519-verifikation, lokal caching og modeltilsidesættelser ved læsning. |
| Henvisningslinks | Et separat signeret feed leverer faste links og kampagner efter sin egen opdateringsplan.                                                                |
| Kampagner        | Et signeret feed leverer siden Kampagner. Kort viser beløb, betingelser, datoer og verifikationsstatus.                                                  |
| Intel            | Et separat signeret feed leverer ranglister, katalogets aktualitet og katalogets bevægelser. Radar-siden linker til Intel, når en cache er tilgængelig.  |
| CLI              | Kommandoerne `omniroute radar status` og `omniroute radar sync` bruger den lokale API.                                                                   |

---

## Læser til offentlige meddelelser

Den generiske meddelelseslæser er separat fra Radar-featureflaget. Dashboardets Home og
Changelog-fremviseren henter repositoryets offentlige `news.json` via en almindelig `GET` til
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). De sender ingen Radar-indstilling, prompt,
udbyderkonfiguration, brugsregistrering eller lokal afvisningstilstand.

`news.json` bruger det lukkede v2-skema, der implementeres af `parseNewsPayload()`:

- `schemaVersion: 2` og en begrænset `items[]`-samling;
- stabile, entydige meddelelsesværdier for `id`;
- eksplicitte felter for `active` og ISO-`publishedAt`;
- påkrævet engelsk tekst med valgfri lokaliseret tekst;
- valgfri HTTPS-links uden legitimationsoplysninger og et ikon på tilladelseslisten;
- udvælgelse af de nyeste aktive først, lokalitetsfallback til engelsk og lokal afvisning pr. id.

Parseren accepterer midlertidigt den tidligere enkeltstående `{ active, title, message, ... }`-form, så
ældre forks kan migrere uden en ødelagt Changelog-visning. Ugyldige feeds er inaktive. Radar-launchposten
leveres med `active: false`; ændring til `true` er en separat releasehandling efter merge og deployment
og ændrer ikke `RADAR_ENABLED` eller den uafhængige opt-in til feed-synkronisering.

### Alvorlighed og udløb (v3, opt-in)

Når featureflaget `ANNOUNCEMENT_SEVERITY_ENABLED` er slået til (deaktiveret som standard), forstår
læseren også en v3-repræsentation af den samme kanal, publiceret på
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` i `src/shared/utils/releaseNotes.ts`). Når flaget er
slået fra, læser dashboardet kun `news.json`, præcis som ovenfor, og anmoder aldrig om v3-filen.

`parseSeverityNewsPayload()` validerer det lukkede v3-skema:

- `schemaVersion: 3`, de samme elementfelter som i v2 samt en påkrævet `severity` på `info`, `warning`
  eller `critical` og et valgfrit `expiresAt` (ISO-dato-tidspunkt efter `publishedAt`);
- et `critical`-element skal have `expiresAt`; der er ingen blokerende modal, og et kritisk element er
  et fremhævet banner, der kan afvises;
- de samme begrænsninger som i v2: entydige id'er, HTTPS-links uden legitimationsoplysninger, et ikon
  på tilladelseslisten og påkrævet engelsk tekst.

Læsningsregler (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3-anmodningen er en `GET` uden legitimationsoplysninger med en bytegrænse (64 KiB) og en tidsgrænse
  (5 s);
- et gyldigt v3-feed er autoritativt, også når det er tomt, så en tilbagetrækning publiceret i v3
  ikke får et v2-element til at blive vist igen; en utilgængelig, for stor eller ugyldig v3-fil falder
  tilbage til `news.json`;
- v2 og den tidligere enkeltstående form bevarer deres adfærd og læses som `info`;
- et element er synligt, mens `publishedAt <= now < expiresAt`; dashboardet evaluerer igen ved det næste
  publicerings- eller udløbstidspunkt (`nextNewsTransitionMs()`), så en tidsbegrænset meddelelse forlader
  en åben side uden en genindlæsning eller en ny anmodning;
- Home viser én meddelelse, rangeret efter alvorlighed og derefter dato, og springer afviste id'er over
  (afvisningen forbliver knyttet til det enkelte id); Changelog-nyhedsfanen bevarer den kronologiske
  rækkefølge og angiver alvorligheden for hvert element.

V3-filen skal bevare de samme id'er og den samme aktiveringstilstand som `news.json` (Radar-elementerne
forbliver `active: false`); `tests/unit/news-feed-contract.test.ts` fastlåser dette.

---

<a id="flag-radar_enabled-default-off"></a>

## Flag: `RADAR_ENABLED` (skærme aktiveret som standard; synkronisering tilvælges)

Funktionsflaget `RADAR_ENABLED` viser Radar-skærmene som standard
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategorien `policies`,
`defaultValue: "true"`). Feed-downloads kræver separat samtykke.

**Når flaget eksplicit er deaktiveret:**

- Radar-API-læsninger og -skrivninger returnerer `404` før godkendelse, inklusive
  endpoints til lokal modeltilstand.
- Radar-kataloget, kombinationerne, tilbuddene og Intel-siderne gengiver
  `notFound()`. Guidet opsætning viser en meddelelse om, at flaget er deaktiveret,
  når den forsøger at indlæse en udbyder.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) returnerer det uberørte grundlag —
  samme antal poster, samme værdier, og hver post er mærket med
  `origin: "baseline"` — og læser aldrig feed-cachen.
- Hvert synkroniseringsmodul returnerer `{ status: "disabled" }`, før det kontakter feed-tjenesten.

---

<a id="data-sync-is-a-separate-opt-in--the-privacy-promise"></a>

## Datasynkronisering er et SEPARAT tilvalg — løftet om privatliv

Tilvalget til synkronisering gemmes i `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migreringen `136_radar_cache_settings.sql`). `syncRadar()` kontrollerer flaget og samtykket, før den kontakter feed-tjenesten:

```
Flag slået fra      → { status: "disabled" }   — intet netværkskald
Opt-in false        → { status: "opt_out" }    — intet netværkskald
```

Før tilvalget er aktiveret, forbliver planlæggeren inaktiv, kataloget leverer udgivelsesgrundlaget,
og feed-læserne tilbageholder cachede data og metadata.

Når flaget og tilvalget er aktiveret, downloader synkronisering på serversiden de publicerede Radar-feeds
via HTTPS. Kataloganmodningen bruger `x-omniroute-radar-schema: 2`. Self-hostere kan
publicere et separat signeret v1-artefakt til klienter, der udelader skemahovedet.

Feed-tjenesten kan se kilde-IP-adressen. Hvis du godkender [Star unlock](#star-unlock),
sender OmniRoute GitHub-tokenet til Radar udelukkende for at bekræfte stjernen. Den sender det
gemte pass, som indeholder dit GitHub-bruger-id og login, med hver synkronisering af katalog,
kampagner, tilbud eller Intel. Anmodninger om status og henvisninger indeholder intet pass.

Radar-synkronisering sender aldrig prompts, svar, samtaler, udbyderlegitimationsoplysninger,
modeltrafik, oppetid, latenstid eller lokal udbyderkonfiguration. OmniRoute verificerer hvert feed-svar,
før dets indhold caches. Se [Sikkerhedsmodel](#security-model).

Planlæggeren kontrollerer kataloget, ældre tilbud og Intel cirka én gang om dagen. For disse
feeds kan en matchende version forny `fetchedAt` uden at erstatte det cachede indhold.
Henvisninger og kampagner har seks timers friskhedsvinduer. Henvisninger kan også opdateres ved læsning.
Hvis synkronisering slås fra, ryddes de signerede feed-caches, stjernepasset og GitHub-tokenet.
Lokale modeltilsidesættelser bevares.

---

## Adgangs- og sikkerhedsregler, der vises før tilmelding

Det inaktive dashboard viser reglerne for synkroniseringsadgang og beskyttelse af personlige oplysninger før tilmeldingsknappen. Se [Stjerneoplåsning](#star-unlock) for feedserverens adgangsregler. Kampagner med en slutdato udløber på det tidspunkt, der er angivet i feedet.

---

## Aktivering fra ende til ende og guidet opsætning

1. Åbn `/dashboard/radar`, og vælg **Hold kataloget opdateret**, eller acceptér
   liveopdateringer på `/dashboard/free-tiers`. Begge handlinger gemmer samtykke med
   `POST /api/radar/settings` og `{ optIn: true }`.
2. Lad siden synkronisere kataloget, eller vælg **Synkronisér nu**, og bekræft den viste
   version og hentetidspunktet. En godkendt `GET /api/radar/status` viser tilmelding
   og cachens tilstand for hvert feed. `POST /api/radar/sync-all` kan opdatere alle feeds.
3. Åbn `/dashboard/radar/setup?provider=<provider>`, og følg udbyderens
   opsætningsvejledning. Gem din forbindelse via dashboardet Providers, vend tilbage til
   Radar, og vælg **Test forbindelse**.
4. Åbn `/dashboard/radar/combos`, når forbindelser til kompatible udbydere er aktive.
   Gennemgå den foreslåede familie, og opret en kombination.
5. Genindlæs Radar og opsætningssiden for at bekræfte, at tilmeldingen, det cachede katalog
   og forbindelsen til udbyderen fortsat er gemt.

## Privat link til administratorkontrolpanel

`RADAR_ADMIN_URL` tilføjer valgfrit **Radar Admin ↗** umiddelbart efter det brugerrettede
Radar-element i sektionen Omkostninger i sidepanelet. Den har bevidst ingen standardværdi: Når variablen
ikke er angivet eller er ugyldig, indeholder det statiske sidepanel, kommandopaletten og skærmen til
tilpasning af sidepanelet intet administratorelement og ingen privat URL.

Værdien opløses på serversiden og videresendes via svaret fra den management-godkendte
`GET /api/settings` kun til en godkendt dashboardsession eller til den betroede
loopback-ejer under en lokal bootstrap uden login. CLI-, intern tjeneste- og manage-scope API-nøglegodkendelse
modtager den ikke. Browseren validerer svaret igen, før det eksterne link oprettes, og åbner det med
`noopener noreferrer`.

Brug en HTTPS-URL til en tunnel eller tailnet uden legitimationsoplysninger. Almindelig HTTP accepteres kun
for en loopback-SSH-videresendelse som `http://127.0.0.1:9351`; andre skemaer, indlejrede legitimationsoplysninger,
misdannede URL'er og eksterne HTTP-destinationer afvises sikkert, og navigationen forbliver inaktiv.

---

## Sikkerhedsmodel

### Ed25519 signatur over nøjagtige bytes

Feednyttelasten er signeret med Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) verificerer signaturen over** nøjagtige svarbytes** modtaget over ledningen — bliver nyttelasten aldrig gen-serialiseret før verifikation, så en byte-for-byte-omkodning kan ikke ugyldigt ugyldiggøre eller omgå signaturkontrollen. Verifikationsfejl (`invalid_signature`) afbryder synkroniseringen, før nyttelasten nogensinde parses eller cachelagres.

### Fastgjort offentlig nøgle + rotation

De offentlige bekræftende nøgler er fastgjort i `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Nøglen, der signerer i dag, kommer først, og en offline reservenøgle er allerede fastgjort efter den, så en rotation venter ikke på en klientfrigivelse. Et feed verificerer, når en fastgjort nøgle accepterer sin signatur. Ved rotation flyttes den nye signeringsnøgle til fronten, og den gamle forbliver, indtil hvert cachelagret feed er blevet gensigneret. `RADAR_FEED_PUBKEY` erstatter hele arrayet, så en gaffel arver ikke reservenøglen.

### Gaffelvenlige env-tilsidesættelser

To env vars lader gafler og selvhostere pege klienten på deres eget feed i stedet for standard OmniRoute tjenesten — se [Sådan hoster du selv et feed](#how-to-self-host-a-feed) nedenfor:

| Var                 | Formål                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Tilsidesætter feedbasen URL (standard `https://radar.omniroute.online`).                                                              |
| `RADAR_FEED_PUBKEY` | Tilsidesætter den fastgjorte offentlige nøgle (base64-DER SPKI eller PEM), og erstatter det indbyggede array med denne enkelte nøgle. |

### Version gulv

`syncRadar()` sammenligner den signerede `version` i et downloadet katalog med den cachelagrede version. `compareVersions()` læser `YYYY.MM.DD.n` én numerisk komponent ad gangen. En højere version erstatter cachen. En ældre eller tilsvarende version returnerer `{ status: "stale" }`, og den cachelagrede nyttelast forbliver. Det forhindrer et kompromitteret eller forkert konfigureret feedslutpunkt i at rulle en klient tilbage til en ældre nyttelast. En lige version serveret med samme niveau fornyer stadig `fetchedAt`.

To kompatibilitetstilfælde erstatter cachen ved eller under gulvet:

- Et katalog tjent som `community` erstatter et cachelagret `live` katalog, selv når dets version er ældre.
- Et skema v2-katalog erstatter et cachelagret skema v1-katalog med samme version og serverede niveau.

### To datoer, og hvorfor begge holdes

Et cachelagret feed har to forskellige datoer, og at forveksle dem er hele pointen med at beholde begge:

| Felt          | Kommer fra                | Svar                                          |
| ------------- | ------------------------- | --------------------------------------------- |
| `generatedAt` | det signerede foderlegeme | hvor gammel** data** er                       |
| `fetchedAt`   | denne installations ur    | da denne installation sidst bekræftede cachen |

Et feed hentet for minutter siden kan indeholde uger gamle figurer, så `fetchedAt` alene kan ikke fortælle en operatør, om overlejringen er friskere end den baseline, den sidder på. Begge er persisteret i `radar_feed_cache`, returneret af `getRadarCatalog().meta` og rapporteret separat af `GET /api/radar/status`. En række, der blev gemt i cachen, før `generated_at` kolonnen eksisterede (migrering 163), læses tilbage, som `null` — unknown forbliver ukendt i stedet for at låne hentetidspunktet. `radar_referrals_cache` har beholdt sin egen `generated_at` siden migration 142.

Versionsgulvet ovenfor sammenligner `version`, ikke nogen af datoen.

Dashboardet viser `Last fetched`. Tilbuddene og Intel-caches gemmer kun `fetchedAt`, så deres indtastninger i `GET /api/radar/status` udelader `generatedAt`.

### Skema validering

De downloadede bytes parses og valideres mod `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, et Zod -skema)** efter** signaturbekræftelse. Et skemamismatch returnerer `{ status: "invalid_schema" }`, og cachen forbliver uberørt. Den cachelagrede nyttelast valideres defensivt igen ved hver læst (`getRadarCatalog()`) — en korrupt eller håndredigeret cacherække falder tilbage til basislinjen i stedet for at blive serveret.

### Svarstørrelsesgrænse (10 MB)

`syncRadar()` håndhæver en** 10 MB hård kasket** på feed-svar-legemet — er det signerede feed et JSON dokument i KB-skala, så alt forbi dette peger på en forkert konfigureret eller fjendtlig `RADAR_FEED_URL` (eller en opstrøms servering af skrald), ikke et legitimt katalog. Håndhævelsen er to-lags:

1. Et `Content-Length` preflight-tjek springer helt over at læse brødteksten, når headeren allerede erklærer en værdi over hætten.
2. En løbende kontrol, mens du læser brødteksten, håndhæver hætten, selv når `Content-Length` er fraværende eller undervurderer den rigtige størrelse — headeren er aldrig tillid til alene. Sammenkædning af de akkumulerede bidder bevarer de nøjagtige bytes, der er nødvendige for Ed25519-signaturkontrollen efterfølgende.

Overskridelse af grænsen returnerer `{ status: "too_large" }` og efterlader cachen urørt, efter det samme ikke-destruktive mønster som enhver anden synkroniseringsfejl (`invalid_signature`, `invalid_schema`, `stale`).

---

## Hosting og foderkontrakt

Den officielle Radar-vært er et statisk websted. Den udgiver signerede JSON filer og tager ingen beslutning om deres indhold pr. anmodning. OmniRoute verificerer Ed25519-signaturen over de nøjagtige svarbytes, før den analyserer eller cacher et feed. Se [Sikkerhedsmodel](#security-model).

En feed-vært besvarer disse anmodninger. Kun kataloget er påkrævet.

| Anmodning                   | Hvad OmniRoute læser                                                 |
| --------------------------- | -------------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Det underskrevne gratis modelkatalog.                                |
| `GET /v1/referrals/latest`  | Det signerede henvisningslink-feed.                                  |
| `GET /v1/promotions/latest` | Det underskrevne kampagnefeed.                                       |
| `GET /v1/offers/latest`     | Den underskrevne arv tilbyder feed.                                  |
| `GET /v1/intel/latest`      | Det signerede Intel-feed.                                            |
| `GET /health`               | Stjerneportens status i `starGate`. Dette svar er ikke underskrevet. |

Kontrakten bruger tre overskrifter.

| Overskrift                   | Retning          | Kontrakt                                                                                      |
| ---------------------------- | ---------------- | --------------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Svar             | Base64 Ed25519 signatur af de nøjagtige body-bytes, på hvert signeret feed.                   |
| `x-omniroute-feed-tier`      | Svar             | Kompatibilitetsmærke. Se [niveauer](#tiers-community-and-live).                               |
| `x-omniroute-radar-schema`   | Kataloganmodning | OmniRoute sender `2`. Den officielle vært serverer den samme skema v2-fil med eller uden den. |

### Versioner og udgivelseskadence

Den officielle udgiver udleder kataloget `version` fra UTC minuttet efter offentliggørelsen. Formatet er `YYYY.MM.DD.n`, hvor `n` er 100 plus minutter, der er forløbet siden midnat UTC. Et senere minut giver en højere version, så hver publikation passerer [versionsgulvet,](#version-floor) selv når katalogdataene ikke ændrede sig. Den officielle vært udgiver mindst én gang om dagen.

Efter opt-in tjekker OmniRoute alderen på sine caches hver time. Den downloader kataloget, ældre tilbud og Intel igen efter 24 timer. Henvisninger og kampagner har et tidsrum på seks timer.

### Additive katalogfelter

`totals.rowSum`, `totals.socialGatedTokensPerMonth` og `priceReference` er valgfri tilføjelser til kataloget. Hvis en af dem mislykkes med valideringen, behandler klienten den som fraværende og accepterer stadig feedet. `priceReference` er et objekt med to positive tal, `yearlyUsd` og `lifetimeUsd`, og en `checkedAt` dato i `YYYY-MM-DD` format.

### Rækker med låger

Den officielle udgiver giver en katalogrække, der viser `gates` en `budget.kind` af `rate_only`, som ikke har nogen månedlig tildeling. Når den lukkede kvote er kendt, bærer rækken den separat i `gatedTokensPerMonth`, med en valgfri `gatedPoolId`. OmniRoute bruger kun dette beløb, når rækken har en anden gate end `new-accounts-only`.

---

## Niveauer: `community` og `live`

Den statiske vært udgiver én signeret fil pr. feed. Hver klient, der kan hente et feed, modtager det samme indhold. Laget er et kompatibilitetsmærke. Værten sender `community` med kataloget og henvisninger, og `live` med kampagner, ældre tilbud og Intel. Katalogskemaet accepterer stadig begge værdier.

Når stjernehåndhævelse er aktiv, skal en anmodning til et stjernestyret feed have et gyldigt pass. Hvis tjenesten afviser anmodningen på grund af mangel på et gyldigt pas, kan sync returnere `star_required` og beholde den eksisterende cache.

### Hvordan OmniRoute læser den serverede tier

Det serverede niveau kommer fra `x-omniroute-feed-tier` -svar-headeren. På den officielle vært siger den underskrevne katalogtekst `live`, og overskriften siger `community`. OmniRoute stoler på headeren.

For kataloget og henvisningerne accepterer `parseServedTierHeader()` `community` eller `live`. Hvis overskriften mangler eller er ugyldig, bruger kataloglæseren den signerede krops `tier` felt, og henvisningslæseren bruger `community`. OmniRoute cacherer den løste værdi og viser den i dashboardet.

Kampagner kræver `live` i overskriften og returnerer `wrong_tier` for enhver anden værdi. Ældre tilbud og Intel læser ikke overskriften. De gemmer `live` når de accepterer det signerede feed.

---

## Lås op med stjerne

Feedets `GET /health` rapporterer `starGate` med `mode` (`off` eller `enforce`) og `enforceAfter` (et tidsstempel eller `null`). Adgang ændres kun, når feed-serveren indstiller `mode` til `enforce`, og ethvert `enforceAfter` tidsstempel er nået. Med `enforceAfter` sat til `null` starter håndhævelsen med det samme.

Når håndhævelsen starter, kræver live katalogopdateringer, kampagner, tilbud og Intel en stjerne på [OmniRoute GitHub lageret](https://github.com/cheaper-inference/OmniRoute). De offentlige sider, katalogtotaler og -metoder, henvisninger og fodersundhed er åbne uden en stjerne. Udgivelseskataloget forbliver også tilgængeligt. Routing, `/v1/models` og `auto` bruger udgivelseskataloget.

### Godkend og bekræft

1. Vælge** Lås op med GitHub** på Radar- eller Free Tiers-dashboardet, når oplåsningskortet vises. Kør `omniroute radar star` i en terminal.
2. Indtast den viste kode ved [github.com/login/device](https://github.com/login/device) og godkend enheden. GitHub enhedsflowet anmoder om ingen OAuth omfang.
3. OmniRoute sender tokenet til Radar-feedserveren. Radar tjekker din stjerne og returnerer et signeret pas. Dashboardet forsøger at synkronisere igen, når kontrollen lykkes, og synkronisering er aktiveret. Hvis Radar ikke kan finde stjernen, skal du stjernemarkere depotet og vælge** Tjek igen** eller brug `--recheck` til at genbruge det gemte token.

Når den sidste `GET /health` rapporterede `mode` som `off`, er ingen stjerne nødvendig. `omniroute radar star` og `--recheck` siger det og afslutter med kode 0, uden et GitHub login eller en anmodning til Radar.

OmniRoute kalder `POST https://github.com/login/device/code` for at anmode om koden og `POST https://github.com/login/oauth/access_token` for at polle efter tokenet. Radar håndterer repository-star check på sin feedserver. Under synkronisering forsøger OmniRoute at forny et pas, der næsten udløber, eller efter feedet rapporterer, at det er udløbet.

### Opbevaring og fjernelse

OmniRoute gemmer passet, GitHub tokenet, login og passudløb i den lokale SQLite `radar_settings` tabel. Det krypterer passet og token i hvile, når `STORAGE_ENCRYPTION_KEY` er konfigureret. Uden den nøgle gemmer den dem som almindelig tekst. Feedserveren bevarer ikke tokenet eller passerer.

For at fjerne godkendelsen skal du køre `omniroute radar star --forget` eller sende en godkendt `DELETE /api/radar/star` til dashboardet. Begge rydder det gemte pas og token sammen med login og passudløb. Hvis du slår Radar-synkronisering fra, rydder du dem også.

### CLI muligheder

| Valgmulighed | Opførsel                                                    |
| ------------ | ----------------------------------------------------------- |
| `--status`   | Vis den aktuelle oplåsningsstatus.                          |
| `--forget`   | Ryd den lokale autorisation.                                |
| `--recheck`  | Bekræft stjernen igen med det gemte token.                  |
| `--json`     | Skriv resultatet som JSON. Send enhedens prompt til stderr. |

Brug en af `--status`, `--forget` eller `--recheck` pr. påkald. `--json` kan kombineres med enhver af dem.

### Lokale dashboard-ruter

Disse ruter kræver godkendelse og et aktiveret `RADAR_ENABLED` flag.

| Metode   | Rute                      | Opførsel                                          |
| -------- | ------------------------- | ------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Start enhedsautorisation og returner brugerkoden. |
| `POST`   | `/api/radar/star/poll`    | Afstemning om autorisation og bekræft stjernen.   |
| `POST`   | `/api/radar/star/recheck` | Bekræft stjernen ved hjælp af det gemte token.    |
| `DELETE` | `/api/radar/star`         | Ryd den gemte godkendelse.                        |

`start` og `recheck` svarer `409` med koden `star_not_required` når den sidst rapporterede `mode` er `off`.

---

## Regler for overlay-fletning ved læsning

`applyFeed()` (`src/lib/radar/applyFeed.ts`) fletter det cachede feed **over**
den statiske baseline **ved læsning** inde i `getRadarCatalog()`. Baseline-arrayet
(`FREE_MODEL_BUDGETS`) ændres aldrig — et `MergedEntry[]` beregnes på ny ved hvert kald.

Fire regler i prioriteret rækkefølge:

1. **Feedet overskriver aldrig en lokal tilsidesættelse.** Felt for felt: Hvis operatøren har
   tilpasset et felt på en post (`localOverrides`-map, med nøglen `provider:modelId`),
   springes feedets værdi for det specifikke felt over — operatørens værdi vinder.
2. **`enabled: false` deaktiverer posten med oprindelsesoplysninger.** En feed-post, der
   slår en post fra, sætter `enabled: false` og `disabledBy: "radar"` på det flettede resultat,
   så brugerfladen kan forklare _hvorfor_ en post gik fra tilgængelig til deaktiveret.
3. **En brugeroprettet post, der ikke findes i feedet, bevares uændret.** Poster, der
   kun findes i baselinen (eller blev tilføjet lokalt), og som ikke har en tilsvarende feed-post,
   føres videre uændret.
4. **En tombstoned post gendannes aldrig.** Hvis operatøren udtrykkeligt slettede en post
   (`tombstones`-sæt), bringer feedets genindsættelse af den pågældende `provider:modelId` i
   en senere version den ikke tilbage.

De redigerbare felter og tombstones gemmes i
`radar_local_model_state` (migration `153_radar_local_model_state.sql`). Den offentlige DB-adapter
(`src/lib/db/radar.ts`) konverterer disse rækker til det `localOverrides`-map og det
`tombstones`-sæt, der bruges af `applyFeed()`; produktionsversionen af `getRadarCatalog()` indlæser
denne tilstand, efter at flag-, cache- og skemagates er passeret. Kun `displayName` og `enabled`
kan redigeres af operatøren. Udbyder-/modelidentitet, feed-oprindelse, kvote, funktioner, ToS
og opsætningsdata kan ikke skrives via denne overflade.

Dashboardet viser fire lokale handlinger:

- **Rediger** ændrer det lokale visningsnavn og den aktiverede tilstand.
- **Nulstil lokale ændringer** rydder begge redigerbare felter uden at ændre en tombstone.
- **Skjul** opretter en tombstone, så senere feed-opdateringer ikke kan genskabe rækken.
- **Gendan** fjerner tombstonen; en separat gemt tilsidesættelse forbliver aktiv.

Et feed med `enabled: false` er fortsat sikkerhedsundtagelsen: Det vinder over en forældet lokal
`enabled: true`, holder den flettede post deaktiveret og registrerer `disabledBy: "radar"`.

Katalogpublikationer bruger `schemaVersion: 2`. `contextWindow` og hver af `tools`, `vision` og
`thinking` er uafhængigt af hinanden `number | null` / `boolean | null`: `null` betyder ukendt, mens
`false` betyder, at en officiel udbyderkilde, bekræftet af D16, udtrykkeligt angiver, at funktionen
ikke findes. Interne OmniRoute-register-/modelspecifikationsflag promoveres aldrig direkte til
feedfakta. Klienten accepterer stadig v1-snapshots; fordi den gamle builder brugte `false` som
pladsholder for fravær, normaliseres v1 `false` til ukendt, mens v1 `true` forbliver faktuel. Ukendte
skemaversioner fejler lukket, og den seneste gyldige cache forbliver tilgængelig. Alle v2-modeller med
en ikke-null-kontekst/-funktion skal have en legitimationsfri HTTPS
`metadataEvidenceUrls[]`; ellers mislykkes skemavalideringen, og cachen erstattes ikke. Katalogtabellen
viser alle tre tilstande som `✓`, `✕` og `?`.

### Guidede kombinationer og MCP-adgang

Bekræftede `familyId`-værdier bevares af overlayet ved læsning og driver det rene
`buildRadarComboSuggestions()`-modul (`src/lib/radar/comboSuggestions.ts`). En familie foreslås
kun, når mindst to forskellige udbydere har aktive forbindelser og eksponerer det nøjagtige kuraterede
model-id. Deaktiverede modeller, inaktive udbydere, manglende model-id'er, singleton-familier og
entydige alias-/præfiks-træffere fejler lukket. Forslag bruger den eksisterende `priority`-strategi
og sorterer den største tilbagevendende månedlige kvote først; brugerfladen opretter dem kun via
`POST /api/combos`.

Den guidede brugerflade findes på `/dashboard/radar/combos`. Den læser kun de lokale
`GET /api/radar/catalog`- og `GET /api/combos/builder/options`-endpoints. Den udløser aldrig
Radar-synkronisering, læser ikke udbyderlegitimationsoplysninger og skriver ikke direkte til
kombinationsdatabasen.

MCP-klienter kan læse den samme lokale projektion med `omniroute_radar_catalog` (`read:radar`). De
valgfrie `provider`-, `familyId`- og `enabledOnly`-filtre evalueres efter én lokal
`GET /api/radar/catalog`-læsning. Dets lukkede output indeholder katalogmetadata samt udbyder/model,
visningsnavn, `familyId`, kvote, funktioner, aktiveret tilstand, oprindelse og `disabledBy`;
opsætnings-URL'er, trin, forbindelser, e-mailadresser, nøgler og henvisningsdata returneres aldrig.
Dette værktøj er skrivebeskyttet og kalder aldrig `/api/radar/sync`.
Når det cachede feed er ældre end det installerede katalog, er `meta.olderThanRelease` `true`, og
værktøjet returnerer modeller fra det installerede katalog med lokale tilsidesættelser og tombstones
anvendt.

### Oprindelsesmarkører

Hver flettet post har et `origin`-felt, som brugerfladen viser som et mærke:

- `"baseline"` — uændret fra det statiske udgivelseskatalog.
- `"radar"` — ét eller flere felter blev opdateret af feedet.
- `"local"` — operatøren har mindst én lokal tilsidesættelse på denne post (lokale
  tilsidesættelser vinder altid over feedet i henhold til regel 1, uanset hvad feedet angiver).

---

## Lokale overflader — aldrig en feed proxy

De lokale Radar-rutefamilier nedenfor støtter UI under `src/app/api/radar/`:

| Rute                                  | Metode | Formål                                                                                                                                  |
| ------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Returnerer det flettede katalog (`getRadarCatalog()`) fra den lokale cache.                                                             |
| `/api/radar/sync`                     | POST   | Udløser `syncRadar()` server-side; returnerer den resulterende status.                                                                  |
| `/api/radar/settings`                 | GET    | Returnerer `{ optIn }`.                                                                                                                 |
| `/api/radar/settings`                 | POST   | Indstiller opt-in fra `{ optIn: boolean }`.                                                                                             |
| `/api/radar/referrals`                | GET    | Returnerer `{ fixed, campaigns, tier }` fra den lokale cache — se [henvisningslinks](#referral-links-free-credits) nedenfor.            |
| `/api/radar/promotions`               | GET    | Returnerer `{ promotions, meta }` fra den lokale kampagnecache.                                                                         |
| `/api/radar/promotions/sync`          | POST   | Kører `syncRadarPromotions()` server-side, når det er tilmeldt.                                                                         |
| `/api/radar/promotions/{id}/feedback` | POST   | Indsender en anonym `works` eller `ended` -stemme, når der er tilmeldt Radar-synkronisering.                                            |
| `/api/radar/offers`                   | GET    | Returnerer aktive poster fra den gamle tilbudscache.                                                                                    |
| `/api/radar/offers/sync`              | POST   | Kører `syncRadarOffers()` server-side, når det er tilmeldt.                                                                             |
| `/api/radar/intel`                    | GET    | Returnerer verificerede lokale Intel og dens cache-metadata.                                                                            |
| `/api/radar/intel/sync`               | POST   | Udløser `syncRadarIntel()` -serversiden, når den er tilmeldt.                                                                           |
| `/api/radar/status`                   | GET    | Returnerer skrivebeskyttet lokal settings/cache status for katalog, henvisninger, tilbud og Intel, uden hemmeligheder.                  |
| `/api/radar/sync-all`                 | POST   | Kører synkronisering på serversiden for kataloger, henvisninger, ældre tilbud, kampagner og Intel. Returnerer en status for hvert feed. |
| `/api/radar/local-model-state`        | GET    | Viser vedvarende tilsidesættelser og gravsten for edit/restore kontroller.                                                              |
| `/api/radar/local-model-state`        | PATCH  | Indstiller eller rydder de validerede `displayName`/`enabled` -tilsidesættelsesfelter.                                                  |
| `/api/radar/local-model-state`        | PUT    | Opretter eller fjerner en gravsten med `{ provider, modelId, tombstoned }`.                                                             |
| `/api/radar/local-model-state`        | DELETE | Rydder redigerbare tilsidesættelsesfelter, mens enhver gravsten bevares.                                                                |

Browseren taler med den lokale OmniRoute server. Feed-downloads kører på serversiden i `src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` og `intelSync.ts`.

Alle Radar-endepunkter returnerer `404` når `RADAR_ENABLED` er slukket (se [Flag](#flag-radar_enabled-default-off) ovenfor), og dirigerer fejlsvar gennem `buildErrorBody()`/`sanitizeErrorMessage()` i henhold til repo-dækkende fejlsaneringsregel (`docs/security/ERROR_SANITIZATION.md`).

### Autentificering

Alle Radar-endepunkter kræver godkendelse via `isAuthenticated()` (`src/shared/utils/apiAuth.ts`) — en dashboard-sessionscookie eller en management-scoped API nøgle, den samme gate, som beskytter resten af `/api/settings/*`. Flag-off `404` -kontrollen kører altid** før** godkendelseskontrollen, så en installation med `RADAR_ENABLED` slukket forbliver byte-identisk (ingen godkendelsesprompt bare for at finde ud af, at overfladen ikke eksisterer); når flaget er slået til, får en uautoriseret anmodning `401` før enhver DB læse eller skrive.

`GET /api/free-tier/summary` serverer det gratis katalog, der bruges af dashboardet. Et aktuelt radaroverlay er tilgængeligt for alle, der ringer op. Udgivelseskataloget fungerer som reserve, når en aktuel overlejring ikke er tilgængelig. De eksisterende totaler og `perModel` ære `?excludeTosAvoid=1`. Forekomstens brug og resterende tokens er kun tilgængelige med godkendelse.

- `source` giver katalogets `kind` (`release` eller `radar`), `version`, `generatedAt` og `servedAt` i UTC. For en udgivelse er `version` `null` og `generatedAt` er udgivelseskatalogets kurationsdato.
- `realTokens` tæller kvalificerede tilbagevendende tokens med hver delt kvote tællet én gang, eksklusive ToS-`avoid` -poster. `socialGatedTokens` rapporterer den separate total bag sociale porte. Begge bruger det viste katalog og anvender de offentlige overskriftsregler uanset forespørgselsfilteret.
- `rowSum` indeholder `row-sum-v1` metoden, `liveTokens`, `retiredTokens`, `totalTokens` og `retiredShare`. Det tilføjer tilbagevendende kvoter række for række, inklusive kvalificerede afsluttede tilbud. `rowSumSource` identificerer feed- eller frigivelsesberegningen. En manglende eller ikke-understøttet fodermetode bruger frigivelsesberegningen. Klienter bør kun vise rækkesummen ved siden af `realTokens`, når `rowSumSource` matcher `source.kind`.
- `priceReference` er `{ yearlyUsd, lifetimeUsd, checkedAt }` når det serverede radarfeed indeholder en gyldig reference. Det er ellers `null`. `checkedAt` bruger `YYYY-MM-DD`.
- Hver `perModel` række inkluderer `inRelease` for medlemskab i det afsendte gratismodelkatalog og `routable` for udbydermedlemskab i det lokale register.
- `activePromotions` rapporterer `{ tokens, count, nextExpiry, asOf }` fra den lokale kampagnecache. Det er `null` når Radar er deaktiveret, eller cachen er utilgængelig. Reglerne for berettigelse er angivet under [Kampagner](#promotions).

### Sådan sender du en salgsfremmende kunde

Brug [kundeemneformularen til Radar-promovering på GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml) til at fortælle os om et udbydertilbud. Indtast udbyderens navn, tilbudslinket på sit eget websted, og hvad tilbuddet omfatter. Hvis udbyderen ikke har nogen tilbudsside, skal du linke til dens hjemmeside og forklare, hvor du så tilbuddet i detaljerne.

Tilføj slutdatoen, hvis du kender den, hvor du så tilbuddet, og et separat kildelink, hvis du har et. Udfyld begge bekræftelser. Afkrydsningsfeltet for belønning er valgfrit. Felterne for henvisningslink og henvisningsprogramtermer er både valgfrie og offentlige.

En person tjekker hvert kundeemne, før et tilbud offentliggøres.

### Tilbyder klubpolitik

1. Et indlæg er en ledetråd, ikke et bevis. Vi tjekker hvert tilbud, før det kommer på listen. Hvis vi finder det på udbyderens eget websted, får det et "Verified"-badge og den dato, vi tjekkede. Hvis vi ikke kan finde den der, kan den stadig komme på listen, markeret som ikke verificeret.
2. Hvad kommer ind: tilmeldingskreditter, tilbagevendende kreditter, tidsbegrænsede kampagner, modeller, der er gratis i en begrænset periode, bonusser fra en udbyders officielle henvisningsprogram og aftaler, vi selv har forhandlet os frem til.
3. Hvad der aldrig kommer ind: tredjepartskoder, delte nøgler, forkortede links, links uden for udbyderens domæne, multi-konto tricks, faktureringssmuthuller, "tilslut din tegnebog"-tilbud og alt, hvad der har brug for tredjepartssoftware. Kun rigtige tilbud. Ingen tricks.
4. Nogle links er henvisningslinks. De fleste er vores. Hvis du foreslår et tilbud, vi godkender, og sender dit eget henvisningslink med det, viser vi dit link på det tilbud i 7 dage, så længe programmets vilkår tillader offentligt opslag. Derefter går tilbuddet tilbage til vores link eller til den officielle side. Hvert henvisningslink siger "Henvisningslink" ved siden af knappen med det officielle link ved siden af. Vi lister kun henvisningsprogrammer, hvis vilkår tillader offentlig opslag.
5. Kampagner ændrer ikke vores gratis-token-numre. Mens en kampagne er aktiv, vises den som en mærket ekstra oven på det officielle nummer, og den forsvinder, når kampagnen slutter. Kun kampagner, som udbyderen angiver i tokens, tæller med i det ekstra. Dollarkreditter forbliver i dollars.
6. Bots finder kun tilbud. En person godkender hver enkelt, en ad gangen. En bot tager kun et tilbud ned, når det udløber, eller når den side, vi tjekkede, er nede to gange i træk.
7. Som standard beholder vi ikke navnet, håndtaget eller teksten på den, der har sendt et kundeemne. Vil du have en belønning? Sæt kryds i feltet i kundeemneformularen, tilføj dit henvisningslink eller begge dele. Den første person, der sender et tilbud, der viser sig at være gyldigt, får en belønning, når tilbuddet går live. Et henvisningslink, du sender, forbliver på tilbuddet i 7 dage (se punkt 4), og hvad end programmet betaler for tilmeldinger gennem det, tilfalder dig. Begge henvisningsfelter er offentlige, ligesom resten af spørgsmålet.
8. Alle kan markere et tilbud som "Works" eller "Ended". Optællingerne vises på kortet og nulstilles, når tilbuddet ændres, eller et teammedlem godkender det igen. Tre eller flere "Afsluttede" stemmer, der overstiger "Værker", flyt tilbuddet til forsiden af vores checks og tilføj en "Vi tjekker"-notat. Stemmer tager aldrig et tilbud ned. Vi gemmer ikke, hvem der har stemt. En stemme beholder kun en kodet ID, og anti-misbrugsgrænsen holder en kodet form af din IP adresse i 10 minutter.

---

## Kampagner

Åben** Kampagner** i Radar for at se tilbud fra det signerede `GET /v1/promotions/latest` feed. Dashboard-siden er `/dashboard/radar/offers`. Det skjuler poster på deres sluttidspunkt og viser start- og slutdatoer, når feedet leverer dem.

Hvert kort viser betingelserne, herunder porte såsom et påkrævet kort eller telefonnummer. Tilbud, der kun er tilgængelige i en udbyders værktøj bærer** Kun inde i værktøjet** badge. Kort viser** Verificeret på udbyderens side** eller** Ikke verificeret** baseret på `verified`. Kontroldatoen vises separat efter** Tjekket på udbyderens side på** eller** Tjekkes manuelt på** , afhængigt af kontrolmetoden. Kreditter angivet i dollars vises i dollars. Når et kort har et henvisningslink,** Henvisningslink** vises ved siden af** Tilmeld dig** . De** Officiel side (ingen henvisning)** linket sidder ved siden af.

Browseren læser `GET /api/radar/promotions` for at indlæse den lokale cache. Det kan anmode om en opdatering gennem `POST /api/radar/promotions/sync`. `syncRadarPromotions()` downloader feedet efter opt-in og verificerer signaturen før parsing og caching af nyttelasten. Timeplanlæggeren opdaterer kampagnecachen, når den er mindst seks timer gammel. En ensartet feedversion opdaterer hentetiden. En mislykket opdatering efterlader cachen tilgængelig.

`GET /api/free-tier/summary` tæller aktive kampagner separat i `activePromotions`. Et tilbud er kvalificeret, hvis det er startet, har en fremtidig slutdato, giver API tokens og ikke har nogen porte. Summen accepterer daglige, månedlige og engangsbeløb. Daglige mængder bruger 30 dage. For hver udbyder tager summen det største støtteberettigede beløb. Begge verifikationstilstande kan kvalificere sig. Det tilbagevendende tal, `rowSum`, og `socialGatedTokens` er beregnet ud fra det frie katalog.

Tilbud bruger deres egen signerede artefakt, `GET /v1/offers/latest` og en separat cache. `syncRadarOffers()` downloader feedet, når featureflaget er aktiveret, og operatøren har tilmeldt sig. Efter cutoff kræver feedet også et gyldigt radarpas.

---

## Radar Intel, supporter-badge og CLI

Intel er en signeret artefakt hos `GET /v1/intel/latest`. Den lukkede `RadarIntelFeedSchema` accepterer kun radar-ejede ELO rangeringer udledt af den private kurator fra bekræftede sammenligninger og faktuelle age/count deltaer afledt af signerede katalog-øjebliksbilleder. Metoden er fastsat til initial rating 1000 og K = 32. En tom rangordning er gyldig, når ingen sammenligning er blevet bekræftet; klienten syntetiserer aldrig en.

`syncRadarIntel()` downloader feedet efter opt-in og verificerer de nøjagtige svarbytes med Ed25519 før skemavalidering. Efter cutoff kræver foderet også et gyldigt radarpas. En nyere version erstatter det lokale snapshot, og en tilsvarende version opdaterer kun dets hentetid. En opstrøms `404` returnerer `{ status: "unpublished" }` og rydder Intels cache. Andre HTTP fejl bevarer cachen. Radar-hovedsiden viser Intel-linket, når lokal status rapporterer en tilgængelig cache. Åbning af `/dashboard/radar/intel` viser direkte den tomme tilstand, når intet snapshot er tilgængeligt.

`radar-supporter` -mærket genkender tidlige Radar-tilhængere. Eksisterende priser forbliver registreret. Radarsynkronisering udsteder ikke længere badget.

CLI blotlægger `omniroute radar status` og `omniroute radar sync`. Begge kommunikerer med den lokale OmniRoute API. `status` læser `GET /api/radar/status`. `sync` sender en `POST /api/radar/sync-all` og udskriver resultatet for hver feed.

---

## Henvisningslinks (gratis kreditter)

Radar synkroniserer henvisningslinks fra det selvstændige `GET /v1/referrals/latest` feed efter sin egen tidsplan. Feedet er åbent uden en GitHub stjerne.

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

Kroppen bærer intet `tier` felt. `x-omniroute-feed-tier` -svar-headeren er kilden til det serverede niveau (`referralsSync.ts::syncRadarReferrals`); en absent/unrecognized header degraderer til `"community"`, den mindst privilegerede antagelse. `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) validerer hele kroppen. Begge lister bruger `RadarReferralWithDisclosureSchema`, som udvider `RadarReferralSchema` med valgfri `officialUrl`, `userBenefit`, `projectBenefit` og `termsUrl` felter. Parseren ignorerer et forkert udformet valgfrit felt og beholder resten af indtastningen. Hver henvisning URL skal bruge HTTPS.

Det OLD -katalogindlejrede `referrals` felt på `RadarFeedSchema` (`feedSchema.ts`) opbevares til bagudkompatibel med allerede cachelagrede katalogfeeds, men `getRadarReferrals()` læser det ikke længere — se [Accessor](#accessor) nedenfor.

### Synkroniser

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) håndterer netværksanmodninger om henvisninger. Den returnerer `disabled` når flaget er slået fra, og `opt_out` når synkronisering er slået fra. Det downloader `${RADAR_FEED_URL}/v1/referrals/latest` ved at bruge de samme `RADAR_FEED_URL` og `RADAR_FEED_PUBKEY` -gaffeltilsidesættelser som kataloget. Henvisningsfeedet forbliver åbent uden et radarpas. Klienten verificerer Ed25519-signaturen over de nøjagtige svarbytes (`verifyFeedBytes`), validerer feedet mod `RadarReferralsFeedSchema` og cacher det i `radar_referrals_cache` tabellen (migrering `142_radar_referrals_cache.sql`), adskilt fra `radar_feed_cache`. En 10 MB respons cap og en `generatedAt` floor afviser et indgående feed, der er ældre end det cachelagrede, og beskytter mod genafspilning af en ældre signeret artefakt. Et tilsvarende tidsstempel accepteres: den officielle vært udgiver én henvisningsfil pr. publikation, serveret med `community` niveauet og stemplet med den pågældende publikations `generatedAt`, så at hente den samme publikation igen returnerer det samme tidsstempel. Kaster aldrig — returnerer altid et statusobjekt; fejl har aldrig et stakspor i `reason`.

To triggere holder henvisningscachen varm, begge uafhængige af katalogets egen 24-timers kadence:

- **Synkroniser ved læsning** — efter opt-in kalder `GET /api/radar/referrals` `syncRadarReferrals()` inline, når cachen mangler eller er mindst `REFERRALS_STALE_MS` gammel (6h, `shouldSyncReferralsOnRead()`), før svaret vises. Det er det, der gør faste links "altid aktuelle" til den næste betjening af dashboardet uden at vente på en baggrundstimer.
- **Planlægger side-synkronisering** — `radarSchedulerTick()` (`scheduler.ts`) evaluerer uafhængigt henvisninger, der er forældet på det samme flueben, der bruges til kataloget, og kalder `syncRadarReferrals()` når det er forfaldent. Dette kører uanset om selve kataloget var på grund af det flueben, og påvirker aldrig `RadarTickResult` form (kun den bedste indsats, bivirkning, slugt ved fejl).

### Tilbehør

`src/lib/radar/index.ts` eksporterer to skrivebeskyttede accessorer. De returnerer tomme resultater, når flaget er slået fra, synkroniseringen ikke har givet samtykke, eller cachen mangler eller er ugyldig.

- `getRadarReferrals()` læser faste links og kampagner fra `radar_referrals_cache` og validerer dem med `RadarReferralsFeedSchema`. `filterLiveCampaigns()` holder kampagner uden en slutdato og dem, hvis `validUntil` er i fremtiden. En kampagne udgår fra svaret ved sluttidspunktet.
- `getDefaultReferralFor(provider)` → `fixed` -henvisningen med `isDefault: true` for den pågældende udbyder, eller `null`. Ser kun på `fixed` — en kampagne bruges aldrig som en udbyders "standard" link.

Selve "hvilken henvisning er standard for en udbyder"-reglen lever i `findDefaultReferral()` (`src/lib/radar/referrals.ts`), en lille ren funktion med** ingen DB import** — er det sikkert at importere til en `"use client"` komponent. `getRadarReferrals`/ `getDefaultReferralFor` (i `index.ts`) trækker `@/lib/db/radar` ind og forbliver derfor kun server; udbyderens dashboard importerer `referrals.ts` direkte i stedet for `index.ts` (se nedenfor) for at undgå at samle `better-sqlite3` i browseren.

### `GET /api/radar/referrals`

Følger nøjagtig samme gate-rækkefølge som alle andre Radar-ruter: `RADAR_ENABLED` off → `404` (markeret først, byte-identisk inerti); uautoriseret → `401`; ellers udløser en sync-on-read (se ovenfor) når forældet, så kommer `200` med `{ fixed, campaigns, tier }` — `tier` direkte fra (muligvis lige opdateret) cacherækken og er rent informativt. Proxy aldrig feed-serveren direkte — rutens egen kilde indeholder intet `fetch(` -kald; netværket sker kun i `syncRadarReferrals()`, samme lokal-cache-only princip som `/api/radar/catalog`.

### Dashboard UI — Fanen "Gratis kreditter" på `/dashboard/radar`

Genbruger den eksisterende radarside (`src/app/(dashboard)/dashboard/radar/page.tsx`) som en anden fane i stedet for en ny rute — mindre routing/i18n overflade for en funktion, der er en variation af data, siden allerede henter. Når du har tilmeldt dig, tilbyder fanelinjen** Katalog** (eksisterende tabel) og** Gratis kreditter** :

- Kort, hvis `requiredAction` starter med `Referral link · Prefer no referral?` show** Henvisningslink** ved siden af** Tilmeld dig** , med** Officiel side (ingen henvisning)** ved siden af det. Det officielle link er primært, når `userBenefit` er fraværende eller `null`. Programvilkår har deres eget link, når de er tilgængelige.
- Kort, hvis handling starter med `No referral ·` viser kun det officielle link. Ældre kort viser deres eksisterende instruktioner og en** Gør krav på kreditter** forbindelse.
- Kampagner viser slutdatoen, når de er til stede. Links åbner i en ny fane med `noopener noreferrer`.

### Udbyderoverskrift

Udbyderens navn linker til det officielle websted. Når en henvisning er tilgængelig, viser `ReferralDisclosure`** Henvisningslink** ved siden af** Tilmeld dig** . Den officielle side er den primære handling. Programvilkår har deres eget link, når de er tilgængelige.

`ProviderDetailPageClient` læser den faste liste fra `GET /api/radar/referrals`. En radar-indgang leverer header-links, når dens art er `fixo`, `isDefault` er sand, `referralDisclosureOf(requiredAction)` returnerer `"referral"`, og `officialUrl` er til stede. Dens officielle URL og henvisning har forrang over kataloglinks.

Hvis ingen Radar-indgang kvalificerer sig, bruger `resolveProviderHeaderLinks()` kataloget `website` og valgfri `referral`. Dette dækker en deaktiveret radar, synkronisering uden samtykke, en tom cache og en udbyder uden standardhenvisning. Ældre sponsorlinks bruger kataloget URL.

`ProviderSchema` validerer det valgfrie `referral` felt på udbyderkonstanter:

- `url` er HTTPS -henvisningen URL.
- `userBenefitKey` er en nøgle i de engelske UI -meddelelser eller `null`.
- `termsUrl` er den nødvendige HTTPS URL for programvilkårene.

---

## Sådan hoster du selv et feed

En fork eller selv-hoster, der ønsker fuld kontrol over kataloget, kan udgive deres eget feed uden at røre klientkoden. Enhver statisk vært, der angiver svaroverskrifter pr. sti, kan betjene den.

1. Byg et JSON katalog, der opfylder `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) med `schemaVersion: 2`. Giv hvert nyt snapshot en højere `version` end det før. Se [Version floor](#version-floor).
2. Signer de nøjagtige filbytes med et Ed25519 nøglepar. Server filen på `GET /v1/catalog/latest` med base64-signaturen i `x-omniroute-feed-signature` -svarets header. Udgiv filen og dens signatur sammen, fordi OmniRoute afviser en tekst, der ikke matcher dens signatur. Indstil `x-omniroute-feed-tier` til `community` også. Uden den overskrift bruger OmniRoute `tier` feltet for den signerede krop. OmniRoute sender `x-omniroute-radar-schema: 2` med kataloganmodningen, og en statisk vært kan ignorere den.
3. Indstil `RADAR_FEED_URL` til den nye base URL og `RADAR_FEED_PUBKEY` til den tilsvarende offentlige nøgle (base64-DER SPKI eller PEM) — se [env var-referencen](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Med radarskærmene aktiveret, tilmeld dig via `POST /api/radar/settings` (`{ optIn: true }`).

Der kræves ingen andre kodeændringer — `verifyFeedBytes()` opfanger tilsidesættelsen automatisk (`getFeedPublicKeys()` in `src/lib/radar/pinnedKeys.ts`), og versionssammenligning, skemavalidering og flettereglerne gælder identisk for et selvhostet feed.

Henvisningslinks (se [Henvisningslinks (gratis kreditter)](#referral-links-free-credits) ovenfor) er en separat, valgfri artefakt: en gaffel, der kun tjener `/v1/catalog/latest` fungerer stadig fuldt ud — `syncRadarReferrals()` degraderes til `{ status: "error" }` på en `404` fra `/v1/referrals/latest`, og cachen forbliver simpelthen tom, så `GET /api/radar/referrals` bliver ved med at returnere `{ fixed: [], campaigns: [], tier: null }` i stedet for at fejle resten af siden. For også at tilbyde henvisningslinks, server `GET /v1/referrals/latest` satisfying `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) og underskriv det med det samme Ed25519 nøglepar som katalogfeedet.

Kampagner bruger den valgfri `GET /v1/promotions/latest` artefakt. Server den form, der accepteres af `parseRadarPromotionsFeed()` i `src/lib/radar/promotionsSchema.ts`. Indstil `x-omniroute-feed-tier` svar-headeren til `live` og underskriv de nøjagtige bytes med den samme nøgle.

Intel er valgfrit på samme måde. En selv-hoster kan betjene `GET /v1/intel/latest` ved hjælp af `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) og signere de nøjagtige bytes med den delte Ed25519-nøgle. En `404` fra dette slutpunkt rydder den lokale Intel-cache.

---

## Relateret dokumentation

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — det
  fejlresponsmønster, som `/api/radar/*`-ruterne følger.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — reference til `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

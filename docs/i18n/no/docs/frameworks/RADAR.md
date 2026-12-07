# Radar Free-Model Catalog (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Sannhetskilde:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Begrensning for dokumentasjon av driftet tjeneste:** Serverreglene som er beskrevet her, ble verifisert
> 2026-09-01 mot den med hensikt private Radar-serveren på den eksakte revisjonen
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Denne implementasjonen distribueres ikke i
> dette OSS-repositoriet; tilgjengelighet som driftet tjeneste forblir en separat operasjonell tilstand.

Radar er et **valgfritt tillegg** som legger en signert, nylig kuratert katalog over gratismodeller
oppå utgivelsesgrunnlaget (`FREE_MODEL_BUDGETS` i
`open-sse/config/freeModelCatalog.data.ts`). Det finnes fordi landskapet for gratistilbud endrer seg
raskere enn utgivelsestakten — leverandører legger til, reduserer eller avvikler gratiskvoter mellom
utgivelser, og grunnkatalogen kan bare oppdateres når en ny versjon lanseres.

Utgivelseskatalogen er tilgjengelig uten å ha stjernemerket GitHub-repositoriet. Radar oppdaterer grenser og
status ved lesetidspunktet og kan legge til nyoppdagede modeller mellom utgivelser. Operatører
kan skjule og gjenopprette modeller lokalt. Se [Regler for sammenslåing av overlegg ved lesetidspunktet](#read-time-overlay-merge-rules).

---

## Leveringsstatus

| Område            | Klientatferd                                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Signert katalog   | `RADAR_ENABLED` eksponerer Radar. Opt-in starter server-side-nedlastinger med Ed25519-verifisering, lokal hurtigbufring og modelloverstyringer ved lesing. |
| Henvisningslenker | En separat signert feed leverer faste lenker og kampanjer etter sin egen oppdateringsplan.                                                                 |
| Kampanjer         | En signert feed leverer Promotions-siden. Kortene viser beløp, betingelser, datoer og verifiseringsstatus.                                                 |
| Intel             | En separat signert feed leverer rangeringer, katalogens aktualitet og katalogendringer. Radar-siden lenker til Intel når en hurtigbuffer er tilgjengelig.  |
| CLI               | Kommandoene `omniroute radar status` og `omniroute radar sync` bruker det lokale API-et.                                                                   |

---

## Offentlig kunngjøringsleser

Den generiske kunngjøringsleseren er separat fra Radar-funksjonsflagget. Instrumentbordets Hjem- og
Endringsloggvisning henter repositoriets offentlige `news.json` gjennom en vanlig `GET` til
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). De sender ingen Radar-innstilling,
forespørsel, leverandørkonfigurasjon, bruksregistrering eller lokal avvisningstilstand.

`news.json` bruker det lukkede v2-skjemaet som er implementert av `parseNewsPayload()`:

- `schemaVersion: 2` og en avgrenset `items[]`-samling;
- stabile, unike kunngjøringsverdier for `id`;
- eksplisitte `active`- og ISO-`publishedAt`-felt;
- obligatorisk engelsk tekst med valgfri lokalisert tekst;
- valgfrie HTTPS-lenker uten legitimasjonskrav og et ikon fra tillatelseslisten;
- utvalg av nyeste aktive først, språkreserve til engelsk og lokal avvisning per ID.

Parseren godtar midlertidig den tidligere formen `{ active, title, message, ... }`, slik at
eldre avgreininger kan migrere uten en ødelagt endringsloggvisning. Ugyldige feeds er inaktive.
Radar-lanseringsoppføringen leveres med `active: false`; å endre den til `true` er en separat
utgivelseshandling etter sammenslåing og utrulling, og endrer ikke `RADAR_ENABLED` eller den
uavhengige opt-in-innstillingen for feedsynkronisering.

### Alvorlighetsgrad og utløp (v3, opt-in)

Når funksjonsflagget `ANNOUNCEMENT_SEVERITY_ENABLED` er aktivert (av som standard), forstår
leseren også en v3-representasjon av den samme kanalen, publisert på
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` i `src/shared/utils/releaseNotes.ts`). Når flagget
er av, leser instrumentbordet bare `news.json`, nøyaktig som ovenfor, og forespør aldri v3-filen.

`parseSeverityNewsPayload()` validerer det lukkede v3-skjemaet:

- `schemaVersion: 3`, de samme elementfeltene som i v2, samt en obligatorisk `severity` med verdien
  `info`, `warning` eller `critical` og en valgfri `expiresAt` (ISO-dato og -klokkeslett, etter
  `publishedAt`);
- en `critical`-oppføring må ha `expiresAt`; det finnes ingen blokkerende modal, en kritisk
  oppføring er et fremhevet banner som kan avvises;
- de samme begrensningene som i v2: unike ID-er, HTTPS-lenker uten legitimasjonskrav, et ikon fra
  tillatelseslisten og obligatorisk engelsk tekst.

Leseregler (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3-forespørselen er en `GET` uten legitimasjonskrav, med en bytegrense (64 KiB) og en tidsgrense
  (5 s);
- en gyldig v3-feed er autoritativ, også når den er tom, slik at en tilbaketrekking publisert i v3
  ikke får en v2-oppføring til å vises igjen; en utilgjengelig, for stor eller ugyldig v3-fil
  faller tilbake til `news.json`;
- v2 og den tidligere enkeltstående formen beholder sin atferd og leses som `info`;
- en oppføring er synlig når `publishedAt <= now < expiresAt`; instrumentbordet evaluerer på nytt
  ved neste publiserings- eller utløpstidspunkt (`nextNewsTransitionMs()`), slik at en tidsbegrenset
  kunngjøring forsvinner fra en åpen side uten omlasting eller en ny forespørsel;
- Hjem viser én kunngjøring, rangert etter alvorlighetsgrad og deretter dato, og hopper over
  avviste ID-er (avvisningen forblir knyttet til ID-en); fanen for nyheter i Endringslogg beholder
  kronologisk rekkefølge og angir alvorlighetsgraden for hver oppføring.

V3-filen må beholde de samme ID-ene og aktiveringstilstanden som `news.json` (Radar-oppføringene
forblir `active: false`); `tests/unit/news-feed-contract.test.ts` fastslår dette.

---

<a id="flag-radar_enabled-default-off"></a>

## Flagg: `RADAR_ENABLED` (skjermer aktivert som standard; synkronisering krever aktivt samtykke)

`RADAR_ENABLED`-funksjonsflagget viser Radar-skjermene som standard
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, category `policies`,
`defaultValue: "true"`). Nedlastinger av feeden krever separat samtykke.

**Når flagget er eksplisitt deaktivert:**

- Radar API-lesinger og -skrivinger returnerer `404` før autentisering, inkludert
  endepunktene for lokal modelltilstand.
- Radar-katalogen, kombinasjonene, tilbudene og Intel-sidene gjengis med
  `notFound()`. Veiledet oppsett viser en melding om at flagget er deaktivert
  når det prøver å laste inn en leverandør.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) returnerer det uendrede grunnlaget —
  samme antall oppføringer, de samme verdiene, og hver oppføring er merket med
  `origin: "baseline"` — og leser aldri feed-hurtigbufferen.
- Hver synkroniseringsmodul returnerer `{ status: "disabled" }` før den kontakter feed-tjenesten.

---

## Datasynkronisering er et SEPARAT aktivt valg — personvernløftet

Valget om å aktivere synkronisering lagres i `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migrering `136_radar_cache_settings.sql`). `syncRadar()` kontrollerer flagget og samtykket før den kontakter feed-tjenesten:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Før synkronisering aktiveres, forblir planleggeren inaktiv, katalogen leverer utgivelsesgrunnlaget, og feed-leserne holder tilbake bufrede data og metadata.

Når flagget og valget om å aktivere synkronisering er på, laster synkronisering på serversiden ned de publiserte Radar-feedene over HTTPS. Katalogforespørselen bruker `x-omniroute-radar-schema: 2`. De som drifter tjenesten selv, kan publisere et separat signert v1-artefakt for klienter som utelater skjemahodet.

Feed-tjenesten ser kilde-IP-adressen. Hvis du autoriserer [stjerneopplåsing](#star-unlock), sender OmniRoute GitHub-tokenet til Radar kun for å bekrefte stjernen. Den sender det lagrede passet, som inneholder GitHub-bruker-ID-en og innloggingen din, med hver synkronisering av katalog, kampanjer, tilbud eller Intel. Forespørslene for helsestatus og henvisninger inneholder ikke passet.

Radar-synkronisering sender aldri forespørsler, svar, samtaler, leverandørlegitimasjon, modelltrafikk, oppetid, forsinkelse eller lokal leverandørkonfigurasjon. OmniRoute verifiserer hvert feed-svar før innholdet bufres. Se [sikkerhetsmodell](#security-model).

Planleggeren kontrollerer katalogen, eldre tilbud og Intel omtrent én gang om dagen. For disse feedene kan en samsvarende versjon fornye `fetchedAt` uten å erstatte det bufrede innholdet. Henvisninger og kampanjer har oppdateringsintervaller på seks timer. Henvisninger kan også oppdateres ved lesing. Hvis du slår av synkronisering, slettes de signerte feed-bufferne, stjernepasset og GitHub-tokenet. Lokale modelloverstyringer bevares.

---

## Tilgangs- og sikkerhetsregler som vises før aktivering

Det inaktive kontrollpanelet viser reglene for synkroniseringstilgang og personvern før
aktiveringsknappen. Se [Stjerneopplåsing](#star-unlock) for tilgangsreglene til feedserveren.
Kampanjer med en sluttdato utløper på tidspunktet som er angitt i feeden.

---

## Aktivering fra ende til ende og veiledet oppsett

1. Åpne `/dashboard/radar` og velg **Hold katalogen oppdatert**, eller godta
   direkteoppdateringer på `/dashboard/free-tiers`. Begge handlingene lagrer samtykke med
   `POST /api/radar/settings` og `{ optIn: true }`.
2. La siden synkronisere katalogen, eller velg **Synkroniser nå**, og bekreft den viste
   versjonen og hentetidspunktet. En autentisert `GET /api/radar/status` viser opt-in-status
   og hurtigbufferstatus for hver feed. `POST /api/radar/sync-all` kan oppdatere alle feeder.
3. Åpne `/dashboard/radar/setup?provider=<provider>` og følg leverandørens
   oppsettsveiledning. Lagre tilkoblingen via leverandørkontrollpanelet, gå tilbake til
   Radar, og velg **Test tilkobling**.
4. Åpne `/dashboard/radar/combos` når kompatible leverandørtilkoblinger er aktive.
   Gå gjennom den foreslåtte familien og opprett en kombinasjon.
5. Last inn Radar og oppsettsiden på nytt for å bekrefte at opt-in-statusen, den hurtigbufrede
   katalogen og leverandørtilkoblingen fortsatt er lagret.

## Privat lenke til administrasjonspanelet

`RADAR_ADMIN_URL` legger valgfritt til **Radar-administrasjon ↗** umiddelbart etter det brukervendte
Radar-elementet i sidestolpeseksjonen Kostnader. Den har med hensikt ingen standardverdi: når variabelen er
utatt eller ugyldig, inneholder den statiske sidestolpen, kommandopaletten og skjermbildet for
tilpasning av sidestolpen ingen administrasjonselementer og ingen privat URL.

Verdien løses på serversiden og videresendes gjennom det administrasjonsautentiserte
`GET /api/settings`-svaret bare til en autentisert dashboardøkt, eller til den klarerte
loopback-eieren under en lokal oppstart uten innlogging. CLI-, intern tjeneste- og API-nøkkelautentisering
med manage-scope mottar den ikke. Nettleseren validerer svaret på nytt før den oppretter den eksterne lenken,
som åpnes med `noopener noreferrer`.

Bruk en HTTPS-URL for en tunnel eller tailnet uten legitimasjonsopplysninger. Vanlig HTTP godtas bare for en
loopback-SSH-videresending som `http://127.0.0.1:9351`; andre skjemaer, innebygde legitimasjonsopplysninger,
feilformaterte URL-er og eksterne HTTP-destinasjoner feiler lukket og lar navigasjonen være inaktiv.

---

## Sikkerhetsmodell

### Ed25519 signatur over eksakte byte

Feednyttelasten er signert med Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) verifiserer signaturen over** eksakte svarbytes** mottatt over ledningen — nyttelasten blir aldri re-serialisert før verifisering, så en byte-for-byte-omkoding kan ikke stille ugyldig eller omgå signatursjekken. Bekreftelsesfeil (`invalid_signature`) avbryter synkroniseringen før nyttelasten noen gang analyseres eller bufres.

### Festet offentlig nøkkel + -rotasjon

De offentlige bekreftende nøklene er festet i `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Nøkkelen som signerer i dag kommer først, og en offline reservenøkkel er allerede festet etter den, så en rotasjon venter ikke på en klientutgivelse. En feed bekrefter når en festet nøkkel godtar signaturen. Ved rotasjon flyttes den nye signeringsnøkkelen til fronten, og den gamle blir værende til hver bufrede feed har blitt signert på nytt. `RADAR_FEED_PUBKEY` erstatter hele arrayet, så en gaffel arver ikke reservenøkkelen.

### Gaffelvennlige env-overstyringer

To env vars lar gafler og self-hosters peke klienten på sin egen feed i stedet for standard OmniRoute tjenesten — se [Hvordan selv hoste en feed](#how-to-self-host-a-feed) nedenfor:

| Var                 | Hensikt                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Overstyrer feedbasen URL (standard `https://radar.omniroute.online`).                                                                 |
| `RADAR_FEED_PUBKEY` | Overstyrer den festede offentlige nøkkelen (base64-DER SPKI eller PEM), og erstatter den innebygde matrisen med denne enkeltnøkkelen. |

### Versjon etasje

`syncRadar()` sammenligner den signerte `version` til en nedlastet katalog med den hurtigbufrede versjonen. `compareVersions()` leser `YYYY.MM.DD.n` én numerisk komponent om gangen. En høyere versjon erstatter cachen. En eldre eller lik versjon returnerer `{ status: "stale" }` og den hurtigbufrede nyttelasten forblir. Det forhindrer et kompromittert eller feilkonfigurert feedendepunkt fra å rulle en klient tilbake til en eldre nyttelast. En lik versjon servert med samme nivå fornyer fortsatt `fetchedAt`.

To kompatibilitetstilfeller erstatter cachen ved eller under gulvet:

- En katalog tjent som `community` erstatter en bufret `live` katalog, selv når versjonen er eldre.
- En schema v2-katalog erstatter en bufret schema v1-katalog med samme versjon og servert nivå.

### To datoer, og hvorfor begge holdes

En bufret feed har to forskjellige datoer, og å forvirre dem er hele poenget med å beholde begge:

| Felt          | Kommer fra                   | Svar                                           |
| ------------- | ---------------------------- | ---------------------------------------------- |
| `generatedAt` | den signerte fôrkroppen      | hvor gammel** data** er                        |
| `fetchedAt`   | denne installasjonens klokke | når denne installasjonen sist bekreftet cachen |

En feed hentet for minutter siden kan inneholde flere uker gamle figurer, så `fetchedAt` alene kan ikke fortelle en operatør om overlegget er ferskere enn grunnlinjen det sitter på. Begge er bevart i `radar_feed_cache`, returnert av `getRadarCatalog().meta`, og rapportert separat av `GET /api/radar/status`. En rad bufret før `generated_at` kolonnen eksisterte (migrering 163) leses tilbake som `null` — unknown forblir ukjent i stedet for å låne hentetiden. `radar_referrals_cache` har beholdt sin egen `generated_at` siden migrasjon 142.

Versjonsgulvet ovenfor sammenligner `version`, ikke noen av datoene.

Dashbordet viser `Last fetched`. Tilbudene og Intel-cachene lagrer kun `fetchedAt`, så oppføringene deres i `GET /api/radar/status` utelater `generatedAt`.

### Skjemavalidering

De nedlastede bytene blir analysert og validert mot `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, et Zod -skjema)** etter** signaturverifisering. Et skjemamismatch returnerer `{ status: "invalid_schema" }` og cachen blir stående urørt. Den hurtigbufrede nyttelasten blir defensivt revalidert igjen for hver lesing (`getRadarCatalog()`) — en korrupt eller håndredigert cache-rad faller tilbake til grunnlinjen i stedet for å bli servert.

### Svarstørrelsesbegrensning (10 MB)

`syncRadar()` håndhever en** 10 MB hard cap** på feed-responsen — er den signerte feeden et JSON dokument i KB-skala, så alt forbi dette peker på en feilkonfigurert eller fiendtlig `RADAR_FEED_URL` (eller en oppstrøms serveringssøppel), ikke en legitim katalog. Håndhevelsen er to-lags:

1. En `Content-Length` forhåndskontroll hopper over å lese brødteksten helt når headeren allerede erklærer en verdi over taket.
2. En løpende totalsjekk mens du leser brødteksten fremtvinger cap selv når `Content-Length` er fraværende eller undervurderer den virkelige størrelsen — headeren er aldri klarert alene. Sammenknytting av de akkumulerte delene bevarer de nøyaktige bytene som trengs for Ed25519-signatursjekken etterpå.

Overskridelse av grensen returnerer `{ status: "too_large" }` og lar cachen være urørt, etter det samme ikke-destruktive mønsteret som alle andre synkroniseringsfeil (`invalid_signature`, `invalid_schema`, `stale`).

---

## Verts- og fôrkontrakt

Den offisielle Radar-verten er et statisk nettsted. Den publiserer signerte JSON filer og tar ingen avgjørelse per forespørsel om innholdet deres. OmniRoute verifiserer Ed25519-signaturen over de eksakte responsbytene før den analyserer eller cacher en feed. Se [Sikkerhetsmodell](#security-model).

En feedvert svarer på disse forespørslene. Kun katalogen er nødvendig.

| Forespørsel                 | Hva OmniRoute leser                                               |
| --------------------------- | ----------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Den signerte gratismodellkatalogen.                               |
| `GET /v1/referrals/latest`  | Feeden for signerte henvisningslenker.                            |
| `GET /v1/promotions/latest` | Den signerte kampanjefeeden.                                      |
| `GET /v1/offers/latest`     | Den signerte arven tilbyr feed.                                   |
| `GET /v1/intel/latest`      | Den signerte Intel-feeden.                                        |
| `GET /health`               | Stjerneportens status i `starGate`. Dette svaret er ikke signert. |

Kontrakten bruker tre overskrifter.

| Overskrift                   | Retning            | Kontrakt                                                                                       |
| ---------------------------- | ------------------ | ---------------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Svar               | Base64 Ed25519 signatur av de eksakte body-bytene, på hver signert feed.                       |
| `x-omniroute-feed-tier`      | Svar               | Kompatibilitetsetikett. Se [nivåer](#tiers-community-and-live).                                |
| `x-omniroute-radar-schema`   | Katalogforespørsel | OmniRoute sender `2`. Den offisielle verten serverer den samme schema v2-filen med eller uten. |

### Versjoner og publiseringstråkk

Den offisielle utgiveren henter katalogen `version` fra UTC minuttet etter publisering. Formatet er `YYYY.MM.DD.n`, der `n` er 100 pluss minuttene som har gått siden midnatt UTC. Et senere minutt gir en høyere versjon, slik at hver publikasjon passerer [versjonsgulvet](#version-floor) selv når katalogdataene ikke ble endret. Den offisielle verten publiserer minst en gang om dagen.

Etter opt-in, sjekker OmniRoute alderen på cachene hver time. Den laster ned katalogen, eldre tilbud og Intel igjen etter 24 timer. Henvisninger og kampanjer har et seks timers vindu.

### Additive katalogfelt

`totals.rowSum`, `totals.socialGatedTokensPerMonth` og `priceReference` er valgfrie tillegg til katalogen. Hvis en av dem mislykkes i valideringen, behandler klienten den som fraværende og godtar fortsatt feeden. `priceReference` er et objekt med to positive tall, `yearlyUsd` og `lifetimeUsd`, og en `checkedAt` -dato i `YYYY-MM-DD` format.

### Rader med porter

Den offisielle utgiveren gir en katalograd som viser `gates` en `budget.kind` av `rate_only`, som ikke har noen månedlig tildeling. Når gated kvoten er kjent, bærer raden den separat i `gatedTokensPerMonth`, med en valgfri `gatedPoolId`. OmniRoute bruker det beløpet bare når raden har en annen port enn `new-accounts-only`.

---

## Nivåer: `community` og `live`

Den statiske verten publiserer én signert fil per feed. Hver klient som kan hente en feed, mottar det samme innholdet. Laget er en kompatibilitetsetikett. Verten sender `community` med katalogen og henvisninger, og `live` med kampanjer, eldre tilbud og Intel. Katalogskjemaet godtar fortsatt begge verdiene.

Med stjernehåndhevelse aktiv, trenger en forespørsel til en stjernekontrollert feed et gyldig pass. Hvis tjenesten avviser forespørselen på grunn av mangel på et gyldig pass, kan sync returnere `star_required` og beholde den eksisterende cachen.

### Hvordan OmniRoute leser det serverte nivået

Det serverte nivået kommer fra `x-omniroute-feed-tier` -svarhodet. På den offisielle verten sier den signerte katalogteksten `live` og overskriften sier `community`. OmniRoute stoler på overskriften.

For katalogen og henvisningene godtar `parseServedTierHeader()` `community` eller `live`. Hvis overskriften mangler eller er ugyldig, bruker katalogleseren den signerte kroppens `tier` felt og henvisningsleseren bruker `community`. OmniRoute bufrer den løste verdien og viser den i dashbordet.

Kampanjer krever `live` i overskriften og returnerer `wrong_tier` for enhver annen verdi. Eldre tilbud og Intel leser ikke overskriften. De lagrer `live` når de godtar den signerte feeden.

---

## Lås opp med stjerne

Feedens `GET /health` rapporterer `starGate` med `mode` (`off` eller `enforce`) og
`enforceAfter` (et tidsstempel eller `null`). Porten er for øyeblikket `off`. Tilgangen
endres bare når feed-serveren setter `mode` til `enforce`, og et eventuelt
`enforceAfter`-tidsstempel er nådd. Når `enforceAfter` er satt til `null`, starter
håndhevingen umiddelbart.

Når håndhevingen starter, krever oppdateringer av live-katalogen, kampanjer, tilbud og Intel
en stjerne på [OmniRoute GitHub-repositoriet](https://github.com/cheaper-inference/OmniRoute).
De offentlige sidene, katalogtotalene og metodologien, henvisninger og feedens helsestatus
er tilgjengelige uten en stjerne. Utgivelseskatalogen forblir også tilgjengelig. Ruting,
`/v1/models` og `auto` bruker utgivelseskatalogen.

### Autoriser og bekreft

1. Velg **Lås opp med GitHub** på Radar- eller Free Tiers-dashbordet når
   opplåsingskortet vises. Kjør `omniroute radar star` i en terminal.
2. Skriv inn den viste koden på [github.com/login/device](https://github.com/login/device)
   og autoriser enheten. GitHub-enhetsflyten ber ikke om OAuth-omfang.
3. OmniRoute sender tokenet til Radar-feedserveren. Radar kontrollerer stjernen din
   og returnerer et signert pass. Dashbordet prøver å synkronisere på nytt når
   kontrollen lykkes og synkronisering er aktivert. Hvis Radar ikke finner stjernen,
   stjernemerk repositoriet og velg **Kontroller på nytt**, eller bruk `--recheck`
   for å bruke det lagrede tokenet på nytt.

OmniRoute kaller `POST https://github.com/login/device/code` for å be om koden og
`POST https://github.com/login/oauth/access_token` for å hente tokenet. Radar
håndterer kontrollen av repositoriets stjerne på feedserveren. Under synkronisering
prøver OmniRoute å fornye et pass når det nærmer seg utløp, eller etter at feeden
rapporterer at det er utløpt.

### Lagring og fjerning

OmniRoute lagrer passet, GitHub-tokenet, påloggingen og passets utløp i den lokale
SQLite-tabellen `radar_settings`. Passet og tokenet krypteres under lagring når
`STORAGE_ENCRYPTION_KEY` er konfigurert. Uten denne nøkkelen lagres de som klartekst.
Feedserveren lagrer ikke tokenet eller passet.

Kjør `omniroute radar star --forget` for å fjerne autorisasjonen, eller send en
autentisert `DELETE /api/radar/star` til dashbordet. Begge alternativene sletter
det lagrede passet og tokenet, samt påloggingen og passets utløp. De slettes også
når Radar-synkronisering slås av.

### CLI-alternativer

| Alternativ  | Virkemåte                                                       |
| ----------- | --------------------------------------------------------------- |
| `--status`  | Vis gjeldende opplåsingsstatus.                                 |
| `--forget`  | Fjern den lokale autorisasjonen.                                |
| `--recheck` | Kontroller stjernen på nytt med det lagrede tokenet.            |
| `--json`    | Skriv resultatet som JSON. Send enhetsforespørselen til stderr. |

Bruk ett av `--status`, `--forget` eller `--recheck` per kjøring. `--json` kan
kombineres med hvilket som helst av dem.

### Lokale dashbordruter

Disse rutene krever autentisering og et aktivert `RADAR_ENABLED`-flagg.

| Metode   | Rute                      | Virkemåte                                         |
| -------- | ------------------------- | ------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Start enhetsautorisasjon og returner brukerkoden. |
| `POST`   | `/api/radar/star/poll`    | Hent autorisasjonsstatus og kontroller stjernen.  |
| `POST`   | `/api/radar/star/recheck` | Kontroller stjernen med det lagrede tokenet.      |
| `DELETE` | `/api/radar/star`         | Fjern den lagrede autorisasjonen.                 |

---

## Regler for sammenslåing av overlegg ved lesing

`applyFeed()` (`src/lib/radar/applyFeed.ts`) slår sammen den bufrede feeden **over**
den statiske grunnlinjen **ved lesing**, inne i `getRadarCatalog()`. Grunnlinjearrayet
(`FREE_MODEL_BUDGETS`) endres aldri — en `MergedEntry[]` beregnes på nytt ved hvert kall.

Fire regler, i prioritert rekkefølge:

1. **Feed overskriver aldri en lokal overstyring.** Felt for felt: Hvis operatøren har
   tilpasset et felt på en oppføring (`localOverrides`-kart, med nøkkel
   `provider:modelId`), hoppes feedens verdi for det aktuelle feltet over — operatørens
   verdi vinner.
2. **`enabled: false` deaktiverer oppføringen, med opprinnelse.** En feed-oppføring som
   slår av en oppføring, setter `enabled: false` og `disabledBy: "radar"` på det
   sammenslåtte resultatet, slik at grensesnittet kan forklare _hvorfor_ en oppføring
   gikk fra tilgjengelig til deaktivert.
3. **En brukerlagt oppføring som ikke finnes i feeden, beholdes uendret.** Oppføringer
   som bare finnes i grunnlinjen (eller ble lagt til lokalt), og som ikke har en
   tilsvarende feed-oppføring, sendes videre uendret.
4. **En tombstonet oppføring gjenopprettes aldri.** Hvis operatøren uttrykkelig slettet
   en oppføring (`tombstones`-sett), vil ikke feeden få den tilbake dersom den legger
   til `provider:modelId` på nytt i en senere versjon.

De redigerbare feltene og tombstones lagres i
`radar_local_model_state` (migreringen `153_radar_local_model_state.sql`). Den offentlige
DB-adapteren (`src/lib/db/radar.ts`) konverterer disse radene til `localOverrides`-kartet
og `tombstones`-settet som brukes av `applyFeed()`; produksjonens
`getRadarCatalog()` laster denne tilstanden etter at flagg-, hurtigbuffer- og
skjemakontrollene er bestått. Bare `displayName` og `enabled` kan redigeres av
operatøren. Leverandør-/modellidentitet, feed-opprinnelse, kvote, funksjoner, ToS og
oppsettsdata kan ikke skrives gjennom dette grensesnittet.

Dashbordet tilbyr fire lokale handlinger:

- **Rediger** endrer det lokale visningsnavnet og den aktiverte tilstanden.
- **Tilbakestill lokale endringer** tømmer begge redigerbare feltene uten å endre en tombstone.
- **Skjul** oppretter en tombstone, slik at senere feed-oppdateringer ikke kan opprette raden på nytt.
- **Gjenopprett** fjerner tombstonen; en separat lagret overstyring forblir gjeldende.

En feed `enabled: false` er fortsatt sikkerhetsunntaket: Den vinner over en utdatert lokal
`enabled: true`, holder den sammenslåtte oppføringen deaktivert og registrerer
`disabledBy: "radar"`.

Katalogpubliseringer bruker `schemaVersion: 2`. `contextWindow` og hver av `tools`, `vision` og
`thinking` er uavhengig av hverandre `number | null` / `boolean | null`: `null` betyr ukjent, mens
`false` betyr at en offisiell leverandørkilde bekreftet av D16 uttrykkelig sier at funksjonen ikke finnes.
Interne OmniRoute-register-/modellspesifikasjonsflagg løftes aldri direkte til fakta i feeden. Klienten
aksepterer fortsatt v1-øyeblikksbilder; fordi den gamle byggeren brukte `false` som plassholder for fravær,
normaliseres v1 `false` til ukjent, mens v1 `true` fortsatt er et faktum. Ukjente skjemaversjoner
avvises som standard, og den siste gyldige hurtigbufferen forblir tilgjengelig. Hver v2-modell med en
ikke-null kontekst/funksjon må inneholde en legitimasjonsfri HTTPS-`metadataEvidenceUrls[]`; ellers
mislykkes skjemavalideringen, og hurtigbufferen erstattes ikke. Katalogtabellen viser alle tre tilstandene
som `✓`, `✕` og `?`.

### Veiledede kombinasjoner og MCP-tilgang

Bekreftede `familyId`-verdier videreføres gjennom overlegget ved lesing og styrer den rene
`buildRadarComboSuggestions()`-modulen (`src/lib/radar/comboSuggestions.ts`). En familie foreslås
bare når minst to ulike leverandører har aktive tilkoblinger og tilbyr den nøyaktige kuraterte
modell-ID-en. Deaktiverte modeller, inaktive leverandører, manglende modell-ID-er, familier med bare
én leverandør og tvetydige alias-/prefikstreff avvises som standard. Forslag bruker den eksisterende
`priority`-strategien og sorterer den største tilbakevendende månedlige kvoten først; grensesnittet
oppretter dem bare gjennom `POST /api/combos`.

Det veiledede grensesnittet finnes på `/dashboard/radar/combos`. Det leser bare de lokale
endepunktene `GET /api/radar/catalog` og `GET /api/combos/builder/options`. Det utløser aldri
Radar-synkronisering, leser leverandørlegitimasjon eller skriver direkte til kombinasjonsdatabasen.

MCP-klienter kan lese den samme lokale projeksjonen med `omniroute_radar_catalog` (`read:radar`).
De valgfrie filtrene `provider`, `familyId` og `enabledOnly` evalueres etter én lokal
`GET /api/radar/catalog`-lesing. Det lukkede svaret inkluderer katalogmetadata samt leverandør/modell,
visningsnavn, `familyId`, kvote, funksjoner, aktivert tilstand, opprinnelse og `disabledBy`; oppsetts-URL-er,
trinn, tilkoblinger, e-postadresser, nøkler og henvisningsdata returneres aldri. Dette verktøyet er
skrivebeskyttet og kaller aldri `/api/radar/sync`.
Når den bufrede feeden er eldre enn den installerte katalogen, er `meta.olderThanRelease` `true`, og
verktøyet returnerer modeller fra den installerte katalogen med lokale overstyringer og tombstones
anvendt.

### Markører for opprinnelse

Hver sammenslåtte oppføring har et `origin`-felt som grensesnittet viser som et merke:

- `"baseline"` — uendret fra den statiske utgivelseskatalogen.
- `"radar"` — ett eller flere felt ble oppdatert av feeden.
- `"local"` — operatøren har minst én lokal overstyring på denne oppføringen (lokale
  overstyringer vinner alltid over feeden i henhold til regel 1, uavhengig av hva feeden sier).

---

## Lokale overflater — aldri en feed-proxy

De lokale Radar-rutefamiliene nedenfor støtter brukergrensesnittet under `src/app/api/radar/`:

| Rute                                  | Metode | Formål                                                                                                                                    |
| ------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Returnerer den sammenslåtte katalogen (`getRadarCatalog()`) fra den lokale hurtigbufferen.                                                |
| `/api/radar/sync`                     | POST   | Utløser `syncRadar()` på serversiden og returnerer den resulterende statusen.                                                             |
| `/api/radar/settings`                 | GET    | Returnerer `{ optIn }`.                                                                                                                   |
| `/api/radar/settings`                 | POST   | Angir opt-in fra `{ optIn: boolean }`.                                                                                                    |
| `/api/radar/referrals`                | GET    | Returnerer `{ fixed, campaigns, tier }` fra den lokale hurtigbufferen — se [Henvisningslenker](#referral-links-free-credits) nedenfor.    |
| `/api/radar/promotions`               | GET    | Returnerer `{ promotions, meta }` fra den lokale hurtigbufferen for kampanjer.                                                            |
| `/api/radar/promotions/sync`          | POST   | Kjører `syncRadarPromotions()` på serversiden når opt-in er aktivert.                                                                     |
| `/api/radar/promotions/{id}/feedback` | POST   | Sender inn en anonym stemme på `works` eller `ended` når opt-in til Radar-synkronisering er aktivert.                                     |
| `/api/radar/offers`                   | GET    | Returnerer aktive oppføringer fra den eldre hurtigbufferen for tilbud.                                                                    |
| `/api/radar/offers/sync`              | POST   | Kjører `syncRadarOffers()` på serversiden når opt-in er aktivert.                                                                         |
| `/api/radar/intel`                    | GET    | Returnerer verifisert lokal Intel og metadata for hurtigbufferen.                                                                         |
| `/api/radar/intel/sync`               | POST   | Utløser `syncRadarIntel()` på serversiden når opt-in er aktivert.                                                                         |
| `/api/radar/status`                   | GET    | Returnerer skrivebeskyttet lokal status for innstillinger og hurtigbuffer for katalog, henvisninger, tilbud og Intel, uten hemmeligheter. |
| `/api/radar/sync-all`                 | POST   | Kjører synkronisering på serversiden for katalog, henvisninger, eldre tilbud, kampanjer og Intel. Returnerer en status for hver feed.     |
| `/api/radar/local-model-state`        | GET    | Viser lagrede overstyringer og tombstones for kontroller for redigering/gjenoppretting.                                                   |
| `/api/radar/local-model-state`        | PATCH  | Angir eller fjerner de validerte overstyringsfeltene `displayName`/`enabled`.                                                             |
| `/api/radar/local-model-state`        | PUT    | Oppretter eller fjerner en tombstone med `{ provider, modelId, tombstoned }`.                                                             |
| `/api/radar/local-model-state`        | DELETE | Fjerner redigerbare overstyringsfelt samtidig som en eventuell tombstone bevares.                                                         |

Nettleseren kommuniserer med den lokale OmniRoute-serveren. Nedlastinger av feeder kjøres på serversiden i
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` og
`intelSync.ts`.

Alle Radar-endepunkter returnerer `404` når `RADAR_ENABLED` er deaktivert (se
[Flagg](#flag-radar_enabled-default-off) ovenfor), og ruter feilresponser gjennom
`buildErrorBody()`/`sanitizeErrorMessage()` i henhold til regelen for feil-sanering i hele repositoriet
(`docs/security/ERROR_SANITIZATION.md`).

### Autentisering

Alle Radar-endepunkter krever autentisering via `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — en øktinformasjonskapsel for dashbordet eller en
API-nøkkel med administrasjonstilgang, den samme kontrollen som beskytter resten av `/api/settings/*`. Flaggets
`404`-kontroll kjøres alltid **før** autentiseringskontrollen, slik at en installasjon med `RADAR_ENABLED`
deaktivert forblir byte-identisk (ingen autentiseringsforespørsel bare for å finne ut at overflaten ikke finnes);
når flagget er aktivert, får en uautentisert forespørsel `401` før noen databaseoperasjon for lesing eller
skriving.

`GET /api/free-tier/summary` leverer gratiskatalogen som brukes av dashbordet.
Et aktuelt Radar-overlegg er tilgjengelig for alle kallere. Utgivelseskatalogen brukes som
reserve når et aktuelt overlegg ikke er tilgjengelig.
De eksisterende totalene og `perModel` respekterer `?excludeTosAvoid=1`. Instansens bruk
og gjenværende tokens er bare tilgjengelig med autentisering.

- `source` oppgir katalogens `kind` (`release` eller `radar`), `version`,
  `generatedAt` og `servedAt` i UTC. For en release er `version` `null`, og
  `generatedAt` er kurateringsdatoen for release-katalogen.
- `realTokens` teller kvalifiserte tilbakevendende tokens, der hver delt kvote telles én gang,
  og ToS-`avoid`-oppføringer ekskluderes. `socialGatedTokens` viser den separate totalen
  bak sosiale tilgangsbegrensninger. Begge bruker den leverte katalogen og følger de offentlige
  hovedreglene, uavhengig av spørringsfilteret.
- `rowSum` inneholder metoden `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` og `retiredShare`. Den summerer tilbakevendende kvoter rad for rad, inkludert
  kvalifiserte avsluttede tilbud. `rowSumSource` identifiserer feeden eller release-beregningen.
  En manglende eller ikke støttet feed-metode bruker release-beregningen. Klienter
  bør vise radsummen sammen med `realTokens` bare når `rowSumSource`
  samsvarer med `source.kind`.
- `priceReference` er `{ yearlyUsd, lifetimeUsd, checkedAt }` når den leverte Radar-feeden inneholder en gyldig referanse. Ellers er den `null`. `checkedAt` bruker
  `YYYY-MM-DD`.
- Hver `perModel`-rad inkluderer `inRelease` for medlemskap i den leverte katalogen over gratis modeller og `routable` for leverandørmedlemskap i det lokale registeret.
- `activePromotions` rapporterer `{ tokens, count, nextExpiry, asOf }` fra det lokale kampanjebufferet. Den er `null` når Radar er deaktivert eller bufferen ikke er tilgjengelig.
  Kvalifiseringsreglene er oppført under [Kampanjer](#promotions).

### Slik sender du inn et kampanjetips

Bruk [Radar-skjemaet for kampanjetips på GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
for å fortelle oss om et tilbud fra en leverandør. Oppgi leverandørens navn, lenken til tilbudet på leverandørens eget nettsted og
hva tilbudet inkluderer. Hvis leverandøren ikke har en tilbudsside, lenker du til hjemmesiden og forklarer
hvor du så tilbudet, i detaljene.

Legg til sluttdatoen hvis du kjenner den, hvor du så tilbudet, og en separat kildelenke hvis du
har en. Fullfør begge bekreftelsene. Avkrysningsboksen for belønning er valgfri.
Feltene for henvisningslenke og vilkårene for henvisningsprogrammet er begge valgfrie og offentlige.

En person kontrollerer hvert tips før et tilbud publiseres.

### Retningslinjer for tilbudsklubben

1. Et innlegg er et tips, ikke et bevis. Vi kontrollerer hvert tilbud før det kommer på listen. Hvis vi finner det på leverandørens eget nettsted, får det merket «Verifisert» og datoen vi kontrollerte det. Hvis vi ikke finner det der, kan det likevel komme på listen, merket som ikke verifisert.
2. Dette tar vi med: registreringskreditter, tilbakevendende kreditter, tidsbegrensede kampanjer, modeller som er gratis i en begrenset periode, bonuser fra leverandørens offisielle henvisningsprogram og avtaler vi har forhandlet frem selv.
3. Dette tar vi aldri med: koder fra tredjeparter, delte nøkler, forkortede lenker, lenker utenfor leverandørens domene, triks for flere kontoer, smutthull i faktureringen, tilbud som ber deg «koble til lommeboken din», og alt som krever programvare fra tredjeparter. Bare ekte tilbud. Ingen triks.
4. Noen lenker er henvisningslenker. De fleste er våre. Hvis du foreslår et tilbud vi godkjenner og sender din egen henvisningslenke sammen med det, viser vi lenken din på dette tilbudet i 7 dager, så lenge programmets vilkår tillater offentlig publisering. Deretter går tilbudet tilbake til lenken vår eller til den offisielle siden. Hver henvisningslenke er merket «Henvisningslenke» ved siden av knappen, med den offisielle lenken ved siden av. Vi viser bare henvisningsprogrammer der vilkårene tillater offentlig publisering.
5. Kampanjer endrer ikke tallene våre for gratistokens. Mens en kampanje er aktiv, vises den som et merket tillegg oppå det offisielle tallet, og forsvinner når kampanjen avsluttes. Bare kampanjer som leverandøren oppgir i tokens, teller med i dette tillegget. Dollarbaserte kreditter forblir i dollar.
6. Boter finner bare tilbud. En person godkjenner hvert enkelt tilbud. En bot fjerner bare et tilbud når det utløper, eller når siden vi kontrollerte, er nede to ganger på rad.
7. Som standard beholder vi ikke navnet, brukernavnet eller teksten til personen som sendte inn et tips. Vil du ha en belønning? Kryss av i boksen i tipskjemaet, legg til henvisningslenken din, eller gjør begge deler. Den første personen som sender inn et tilbud som viser seg å være gyldig, får en belønning når tilbudet publiseres. En henvisningslenke du sender inn, blir værende på tilbudet i 7 dager (se punkt 4), og det programmet betaler for registreringer gjennom den, går til deg. Begge henvisningsfeltene er offentlige, slik resten av saken er.
8. Alle kan merke et tilbud som «Fungerer» eller «Avsluttet». Antallet vises på kortet og nullstilles hver gang vi kontrollerer tilbudet på nytt. Tre eller flere «Avsluttet»-stemmer, som er flere enn «Fungerer»-stemmene, flytter tilbudet fremst i kontrollkøen vår og legger til merknaden «Vi sjekker». Stemmer fjerner aldri et tilbud. Vi lagrer ikke hvem som stemte. En stemme beholder bare en forvrengt ID, og grensen mot misbruk lagrer en forvrengt versjon av IP-adressen din i 10 minutter.

## Kampanjer

Åpne **Promotions** i Radar for å se tilbud fra den signerte
`GET /v1/promotions/latest`-feeden. Dashboardsiden er `/dashboard/radar/offers`. Den
skjuler oppføringer når slutttidspunktet deres er nådd, og viser start- og sluttdatoer når
feeden oppgir dem.

Hvert kort viser betingelsene, inkludert krav som et nødvendig kort eller telefonnummer.
Tilbud som bare er tilgjengelige inne i en leverandørs verktøy, har merket **Only inside the tool**.
Kort viser **Verified on the provider's page** eller **Not verified** basert på `verified`.
Kontrolldatoen vises separat etter **Checked on the provider's page on** eller
**Checked manually on**, avhengig av kontrollmetoden.
Kreditter oppgitt i dollar vises i dollar.
Når et kort har en henvisningslenke, vises **Referral link** ved siden av **Sign up**.
Lenken **Official page (no referral)** står ved siden av den.

Nettleseren leser `GET /api/radar/promotions` for å laste den lokale hurtigbufferen. Den kan be om
en oppdatering via `POST /api/radar/promotions/sync`. `syncRadarPromotions()` laster ned
feeden etter samtykke og bekrefter signaturen før innholdet analyseres og lagres i hurtigbufferen.
Den timebaserte planleggeren oppdaterer kampanjehurtigbufferen når den er minst seks timer gammel.
En identisk feed-versjon oppdaterer hentetidspunktet. En mislykket oppdatering lar hurtigbufferen være tilgjengelig.

`GET /api/free-tier/summary` teller aktive kampanjer separat i `activePromotions`.
Et tilbud kvalifiserer hvis det har startet, har en fremtidig sluttdato, tilbyr API-tokener og ikke har
noen krav. Summen inkluderer daglige, månedlige og engangsbaserte tokenmengder. Daglige mengder
bruker 30 dager. For hver leverandør bruker summen det største kvalifiserte beløpet. Begge
verifiseringsstatusene kan kvalifisere. Det periodiske tallet, `rowSum` og `socialGatedTokens` beregnes
fra gratiskatalogen.

## Radar-intel, støttemerke og CLI

Intel er et signert artefakt på `GET /v1/intel/latest`. Det lukkede `RadarIntelFeedSchema` godtar
bare ELO-rangeringer som eies av Radar, utledet av den private kuratoren fra bekreftede sammenligninger, samt faktiske
forskjeller i katalogalder/-antall utledet fra signerte katalogøyeblikksbilder. Metodikken er fastsatt til
initial rangering 1000 og K=32. En tom rangering er gyldig når ingen sammenligning er bekreftet; klienten
genererer aldri en slik rangering selv.

`syncRadarIntel()` laster ned den offentlige feeden etter at brukeren har valgt å delta, og verifiserer de eksakte
svarbyte-sekvensene med Ed25519 før skjemavalidering. En nyere versjon erstatter det lokale øyeblikksbildet,
mens en versjon som er lik, bare oppdaterer hentetidspunktet. En oppstrøms
`404` returnerer `{ status: "unpublished" }` og tømmer Intel-hurtigbufferet. Andre HTTP-feil
beholder hurtigbufferet. Hovedsiden for Radar viser Intel-lenken når lokal status
rapporterer at et tilgjengelig hurtigbuffer finnes. Hvis `/dashboard/radar/intel` åpnes direkte, vises
den tomme tilstanden når ingen øyeblikksbilde er tilgjengelig.

`radar-supporter`-merket anerkjenner tidlige Radar-støttespillere. Eksisterende tildelinger
forblir registrert. Radar-synkronisering tildeler ikke lenger merket.

CLI-et tilbyr `omniroute radar status` og `omniroute radar sync`. Begge kommuniserer
med det lokale OmniRoute-API-et. `status` leser `GET /api/radar/status`. `sync` sender
én `POST /api/radar/sync-all` og skriver ut resultatet for hver feed.

---

## Henvisningslenker (gratis kreditter)

Radar synkroniserer henvisningslenker fra den frittstående `GET /v1/referrals/latest`-feeden etter
sin egen tidsplan. Feeden er åpen uten en GitHub-stjerne.

```ts
// Svarbody for GET /v1/referrals/latest (Ed25519-signert, samme låste nøkkel som
// katalogfeeden):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministisk: max(updatedAt) på tvers av henvisnings-
                                  // lenker, slik at to identiske forespørsler produserer nøyaktig
                                  // de samme signerte bytene/signaturen
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure utvider RadarReferral med valgfrie opplysningsfelt.
```

Body-en inneholder ikke noe `tier`-felt. Svarhodet `x-omniroute-feed-tier` er
kilden for nivået som leveres
(`referralsSync.ts::syncRadarReferrals`); et manglende/ukjent hode faller tilbake til
`"community"`, antakelsen med minst privilegier. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) validerer hele body-en. Begge listene bruker
`RadarReferralWithDisclosureSchema`, som utvider `RadarReferralSchema` med valgfrie
felter for `officialUrl`, `userBenefit`, `projectBenefit` og `termsUrl`. Parseren ignorerer et
feilformatert valgfritt felt og beholder resten av oppføringen. Hver henvisnings-URL må bruke HTTPS.

Det GAMLE kataloginnbakte `referrals`-feltet på `RadarFeedSchema` (`feedSchema.ts`) beholdes
for bakoverkompatibilitet med katalogfeeder som allerede ligger i hurtigbufferet, men `getRadarReferrals()`
leser det ikke lenger — se [Tilgang](#accessor) nedenfor.

### Synkronisering

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) er den ENESTE modulen som
berører nettverket for henvisninger, og speiler kontrakten til `syncRadar()` nøyaktig: flagg av
→ `disabled`; eksplisitt fravalg → `opt_out`; laster ned `${RADAR_FEED_URL}/v1/referrals/latest`
(samme `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY`-overstyringer for fork som katalogen), verifiserer
Ed25519-signaturen over de eksakte svarbytene (`verifyFeedBytes`), validerer mot
`RadarReferralsFeedSchema`, og legger i hurtigbufferet i tabellen
`radar_referrals_cache` (migrering `142_radar_referrals_cache.sql`) — en tabell som er helt
separat fra katalogens `radar_feed_cache`. En grense på 10 MB for svar og en `generatedAt`-grense
avviser en innkommende feed som er eldre enn den som ligger i hurtigbufferet, og beskytter mot
avspilling av et eldre signert artefakt. Et likt tidsstempel godtas: serveren gir med hensikt
community- og live-henvisningsvariantene samme deterministiske `generatedAt`, slik at den signerte
payloaden og nivået som leveres kan endres uten at det underliggende lenkesettet endres. Kaster aldri
feil — returnerer alltid et statusobjekt; feil inneholder aldri en stack trace
i `reason`.

To utløsere holder henvisningsbufferet oppdatert, begge uavhengig av katalogens egen
24-timersfrekvens:

- **Synkronisering ved lesing** — etter eksplisitt samtykke kaller `GET /api/radar/referrals`
  `syncRadarReferrals()` innebygd når hurtigbufferet mangler eller er minst `REFERRALS_STALE_MS` gammelt (6 t,
  `shouldSyncReferralsOnRead()`), før svaret leveres. Dette er det som gjør at faste
  lenker er «alltid oppdaterte» ved den aller neste innlastingen av dashbordet, uten å vente på
  en bakgrunnstidtaker.
- **Sidesynkronisering i planleggeren** — `radarSchedulerTick()` (`scheduler.ts`) evaluerer
  foreldelsen av henvisninger uavhengig på det samme timevise kjøringstidspunktet som brukes for katalogen,
  og kaller `syncRadarReferrals()` når det er nødvendig. Dette kjører uavhengig av om katalogen
  selv skulle kjøres på det tidspunktet, og påvirker aldri formen på `RadarTickResult` (kun
  en «best effort»-sideeffekt som slukes ved feil).

### Tilgang

`src/lib/radar/index.ts` eksporterer to skrivebeskyttede tilgangsfunksjoner. De returnerer tomme resultater
når flagget er av, synkronisering ikke har samtykke, eller hurtigbufferet mangler eller er ugyldig.

- `getRadarReferrals()` leser faste lenker og kampanjer fra `radar_referrals_cache`
  og validerer dem med `RadarReferralsFeedSchema`. `filterLiveCampaigns()` beholder kampanjer
  uten sluttdato og de hvis `validUntil` ligger i fremtiden. En kampanje forsvinner fra svaret
  når sluttidspunktet inntreffer.
- `getDefaultReferralFor(provider)` → henvisningen i `fixed` med `isDefault: true` for
  leverandøren, eller `null`. Ser bare på `fixed` — en kampanje brukes aldri som en leverandørs
  «standardlenke».

Den faktiske regelen for «hvilken henvisning som er standard for en leverandør» ligger i
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), en liten ren funksjon **uten
DB-import** — den er trygg å importere i en `"use client"`-komponent. `getRadarReferrals`/
`getDefaultReferralFor` (i `index.ts`) trekker inn `@/lib/db/radar` og forblir derfor
server-only; leverandørdashbordet importerer `referrals.ts` direkte i stedet for
`index.ts` (se nedenfor) for å unngå å pakke `better-sqlite3` inn i nettleseren.

### `GET /api/radar/referrals`

Følger nøyaktig samme rekkefølge på sjekkene som alle andre Radar-ruter: `RADAR_ENABLED` av →
`404` (sjekkes først, byte-identisk treghet); ikke autentisert → `401`; ellers
utløses en synkronisering ved lesing (se ovenfor) når dataene er foreldet, og deretter returneres
`200` med `{ fixed, campaigns, tier }` — `tier` kommer direkte fra raden i hurtigbufferet
(som kanskje nettopp er oppdatert) og er kun informativt. Proksierer aldri feedserveren direkte —
selve kildekoden til ruten inneholder ikke noe `fetch(`-kall; nettverket berøres kun inne i
`syncRadarReferrals()`, etter samme prinsipp om kun lokal hurtigbuffer som `/api/radar/catalog`.

### Dashbordgrensesnitt — «Gratis kreditter»-fane på `/dashboard/radar`

Gjenbruker den eksisterende Radarsiden (`src/app/(dashboard)/dashboard/radar/page.tsx`) som en
sekundær fane i stedet for en ny rute — mindre overflate for ruting/i18n for en funksjon som
er en variant av data siden allerede henter. Når brukeren har samtykket, tilbyr fanelinjen
**Katalog** (den eksisterende tabellen) og **Gratis kreditter**:

- Kort der `requiredAction` starter med `Referral link · Prefer no referral?`, viser
  **Henvisningslenke** ved siden av **Registrer deg**, med **Offisiell side (uten henvisning)** ved siden av.
  Den offisielle lenken er det primære valget når `userBenefit` mangler eller er `null`. Programvilkårene
  har sin egen lenke når den er tilgjengelig.
- Kort der handlingen starter med `No referral ·`, viser bare den offisielle lenken. Eldre
  kort viser de eksisterende instruksjonene og en **Hent kreditter**-lenke.
- Kampanjer viser sluttdatoen når den finnes. Lenker åpnes i en ny fane med `noopener noreferrer`.

### Leverandørhode

Leverandørnavnet lenker til det offisielle nettstedet. Når en henvisning er tilgjengelig,
viser `ReferralDisclosure` **Henvisningslenke** ved siden av **Registrer deg**. Den offisielle siden
er den primære handlingen. Programvilkårene har sin egen lenke når den er tilgjengelig.

`ProviderDetailPageClient` leser den faste listen fra `GET /api/radar/referrals`.
En Radar-oppføring leverer lenkene i hodet når typen er `fixo`, `isDefault` er true,
`referralDisclosureOf(requiredAction)` returnerer `"referral"`, og `officialUrl` er
til stede. Den offisielle URL-en og henvisningen har prioritet over kataloglenkene.

Hvis ingen Radar-oppføring oppfyller kravene, bruker `resolveProviderHeaderLinks()` katalogens
`website` og valgfrie `referral`. Dette dekker en deaktivert Radar, synkronisering uten samtykke,
en tom hurtigbuffer og en leverandør uten standardhenvisning.
Eldre sponsorlenker bruker katalogens URL.

`ProviderSchema` validerer det valgfrie `referral`-feltet i leverandørkonstanter:

- `url` er HTTPS-henvisnings-URL-en.
- `userBenefitKey` er en nøkkel i de engelske UI-meldingene eller `null`.
- `termsUrl` er den obligatoriske HTTPS-URL-en til programvilkårene.

## Hvordan være vert for en feed selv

En gaffel eller selv-hoster som ønsker full kontroll over katalogen kan publisere sin egen feed uten å berøre klientkoden. Enhver statisk vert som angir svarhoder per bane kan betjene den.

1. Bygg en JSON katalog som tilfredsstiller `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) med `schemaVersion: 2`. Gi hvert nye øyeblikksbilde en høyere `version` enn det forrige. Se [Versjon etasje](#version-floor).
2. Signer de nøyaktige filbytene med et Ed25519 nøkkelpar. Server filen på `GET /v1/catalog/latest` med base64-signaturen i `x-omniroute-feed-signature` svarhodet. Publiser filen og dens signatur sammen, fordi OmniRoute avviser en kropp som ikke samsvarer med signaturen. Sett `x-omniroute-feed-tier` til `community` også. Uten den overskriften bruker OmniRoute `tier` feltet til den signerte kroppen. OmniRoute sender `x-omniroute-radar-schema: 2` med katalogforespørselen, og en statisk vert kan ignorere den.
3. Sett `RADAR_FEED_URL` til den nye basen URL og `RADAR_FEED_PUBKEY` til den samsvarende offentlige nøkkelen (base64-DER SPKI eller PEM) — se [env var-referansen](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Med radarskjermene aktivert, meld deg på via `POST /api/radar/settings` (`{ optIn: true }`).

Ingen andre kodeendringer kreves — `verifyFeedBytes()` plukker opp overstyringen automatisk (`getFeedPublicKeys()` in `src/lib/radar/pinnedKeys.ts`), og versjonssammenligning, skjemavalidering og sammenslåingsreglene gjelder identisk for en selvvertsbasert feed.

Henvisningslenker (se [henvisningslenker (gratis studiepoeng)](#referral-links-free-credits) ovenfor) er en separat, valgfri artefakt: en gaffel som kun tjener `/v1/catalog/latest` fungerer fortsatt fullt ut — `syncRadarReferrals()` degraderes til `{ status: "error" }` på en `404` fra `/v1/referrals/latest` og cachen forblir ganske enkelt tom, så `GET /api/radar/referrals` fortsetter å returnere `{ fixed: [], campaigns: [], tier: null }` i stedet for å feile resten av siden. For også å tilby henvisningslenker, server `GET /v1/referrals/latest` satisfying `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) og signer den med det samme Ed25519 nøkkelparet som katalogfeeden.

Kampanjer bruker den valgfrie `GET /v1/promotions/latest` artefakten. Server formen akseptert av `parseRadarPromotionsFeed()` i `src/lib/radar/promotionsSchema.ts`. Sett `x-omniroute-feed-tier` responsoverskriften til `live` og signer de nøyaktige bytene med samme nøkkel.

Intel er valgfritt på samme måte. En selv-hoster kan betjene `GET /v1/intel/latest` ved å bruke `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) og signere de nøyaktige bytene med den delte Ed25519-nøkkelen. En `404` fra dette endepunktet tømmer den lokale Intel-cachen.

---

## Relatert dokumentasjon

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — mønsteret for
  feilresponser som rutene under `/api/radar/*` følger.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — referanse for `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

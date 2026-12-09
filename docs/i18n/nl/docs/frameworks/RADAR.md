# Radar Free-Model Catalog (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Bron van waarheid:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Bewijsgrens voor de gehoste service:** de server-side-regels die hier worden beschreven, zijn geverifieerd op
> 2026-09-01 tegen de opzettelijk private Radar-server op de exacte revisie
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Die implementatie wordt niet verspreid in
> deze OSS-repository; beschikbaarheid als gehoste service blijft een afzonderlijke operationele status.

Radar is een **optionele add-on** die een ondertekende, recent samengestelde catalogus van gratis modellen over de release-baseline heen legt (`FREE_MODEL_BUDGETS` in
`open-sse/config/freeModelCatalog.data.ts`). Dit bestaat omdat het landschap van gratis lagen sneller verandert dan de releasecadans — providers voegen gratis quota toe, verkleinen deze of beëindigen ze tussen releases, en de baselinecatalogus kan alleen worden vernieuwd wanneer er een nieuwe versie verschijnt.

De releasecatalogus is beschikbaar zonder een GitHub-ster. Radar vernieuwt limieten en status tijdens het lezen en kan tussen releases nieuw ontdekte modellen toevoegen. Operators kunnen modellen lokaal verbergen en herstellen. Zie [Samenvoegregels voor de overlay tijdens het lezen](#read-time-overlay-merge-rules).

---

## Leveringsstatus

| Gebied                 | Gedrag van de client                                                                                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ondertekende catalogus | `RADAR_ENABLED` maakt Radar beschikbaar. Opt-in start downloads aan de serverzijde met Ed25519-verificatie, lokale caching en modeloverschrijvingen tijdens het lezen.           |
| Verwijzingslinks       | Een afzonderlijk ondertekende feed levert vaste links en campagnes volgens een eigen vernieuwingsschema.                                                                         |
| Promoties              | Een ondertekende feed levert de pagina Promoties. Kaarten tonen het bedrag, de voorwaarden, datums en verificatiestatus.                                                         |
| Intel                  | Een afzonderlijke ondertekende feed levert ranglijsten, catalogusversheid en catalogusbewegingen. De Radar-pagina bevat een link naar Intel wanneer er een cache beschikbaar is. |
| CLI                    | De opdrachten `omniroute radar status` en `omniroute radar sync` gebruiken de lokale API.                                                                                        |

---

## Lezer voor openbare aankondigingen

De generieke lezer voor aankondigingen staat los van de Radar-featureflag. De dashboardpagina Home en
de Changelog-viewer halen de openbare `news.json` van de repository op via een gewone `GET` naar
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Ze sturen geen Radar-instelling, prompt,
providerconfiguratie, gebruiksregistratie of lokale status voor het verbergen van aankondigingen mee.

`news.json` gebruikt het gesloten v2-schema dat door `parseNewsPayload()` wordt geïmplementeerd:

- `schemaVersion: 2` en een begrensde `items[]`-verzameling;
- stabiele, unieke waarden voor aankondigings-`id`;
- expliciete velden `active` en `publishedAt` in ISO-indeling;
- verplichte Engelse tekst met optionele gelokaliseerde tekst;
- optionele HTTPS-links zonder referenties en een pictogram uit de allowlist;
- selectie van de nieuwste actieve aankondiging eerst, terugval van de locale naar het Engels en lokaal verbergen per ID.

De parser accepteert tijdelijk ook de vroegere enkelvoudige vorm `{ active, title, message, ... }`, zodat
oudere forks kunnen migreren zonder een defecte Changelog-weergave. Ongeldige feeds zijn inactief. De
Radar-launchvermelding wordt geleverd met `active: false`; dit wijzigen naar `true` is een afzonderlijke
releaseactie na het mergen en implementeren en wijzigt `RADAR_ENABLED` of de onafhankelijke opt-in voor
feedsynchronisatie niet.

### Ernst en vervaldatum (v3, opt-in)

Wanneer de featureflag `ANNOUNCEMENT_SEVERITY_ENABLED` is ingeschakeld (standaard uit), begrijpt de lezer
ook een v3-weergave van hetzelfde kanaal, gepubliceerd op `public/announcements/v3.json`
(`NEWS_V3_JSON_URL` in `src/shared/utils/releaseNotes.ts`). Wanneer de flag uitstaat, leest het dashboard
alleen `news.json`, precies zoals hierboven beschreven, en vraagt het nooit het v3-bestand op.

`parseSeverityNewsPayload()` valideert het gesloten v3-schema:

- `schemaVersion: 3`, met dezelfde itemvelden als v2, plus een verplichte `severity` van `info`, `warning`
  of `critical` en een optionele `expiresAt` (ISO-datumtijd, na `publishedAt`);
- een `critical`-vermelding moet `expiresAt` bevatten; er is geen blokkerende modal, een kritieke vermelding
  is een gemarkeerde, wegklikbare banner;
- dezelfde beperkingen als v2: unieke id's, HTTPS-links zonder referenties, een pictogram uit de allowlist
  en verplichte Engelse tekst.

Leesregels (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- het v3-verzoek is een `GET` zonder referenties, met een limiet voor de bestandsgrootte (64 KiB) en een
  tijdslimiet (5 s);
- een geldige v3-feed is leidend, ook als deze leeg is, zodat een intrekking die in v3 wordt gepubliceerd
  een v2-vermelding niet opnieuw zichtbaar maakt; een niet-beschikbaar, te groot of ongeldig v3-bestand
  valt terug op `news.json`;
- v2 en de vroegere enkelvoudige vorm behouden hun gedrag en worden gelezen als `info`;
- een vermelding is zichtbaar zolang `publishedAt <= now < expiresAt`; het dashboard evalueert opnieuw op
  het volgende publicatie- of vervalmoment (`nextNewsTransitionMs()`), zodat een tijdgebonden aankondiging
  van een geopende pagina verdwijnt zonder herladen of een nieuw verzoek;
- Home toont één aankondiging, gerangschikt op ernst en vervolgens op datum, waarbij verborgen id's worden
  overgeslagen (het verbergen blijft per id); het nieuwstabblad van Changelog behoudt de chronologische
  volgorde en vermeldt de ernst van elke vermelding.

Het v3-bestand moet dezelfde id's en activeringsstatus als `news.json` behouden (de Radar-vermeldingen
blijven `active: false`); `tests/unit/news-feed-contract.test.ts` legt dit vast.

---

<a id="flag-radar_enabled-default-off"></a>

## Vlag: `RADAR_ENABLED` (schermen standaard ingeschakeld; synchronisatie opt-in)

De featureflag `RADAR_ENABLED` toont de Radar-schermen standaard
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, categorie `policies`,
`defaultValue: "true"`). Voor feeddownloads is afzonderlijke toestemming vereist.

**Wanneer de vlag expliciet is uitgeschakeld:**

- Lezen uit en schrijven naar de Radar-API retourneren `404` vóór authenticatie, inclusief
  de lokale modelstatus-eindpunten.
- De Radar-catalogus, combinaties, aanbiedingen en Intel-pagina's renderen `notFound()`.
  De begeleide configuratie toont een melding dat de vlag is uitgeschakeld wanneer deze een provider probeert te laden.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) retourneert de ongewijzigde basis —
  hetzelfde aantal vermeldingen, dezelfde waarden, elke vermelding voorzien van `origin: "baseline"` — en leest nooit de feedcache.
- Elke synchronisatiemodule retourneert `{ status: "disabled" }` voordat er contact wordt opgenomen met de feedservice.

---

## Gegevenssynchronisatie is een afzonderlijke opt-in — de privacybelofte

De opt-in voor synchronisatie wordt opgeslagen in `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migratie `136_radar_cache_settings.sql`). `syncRadar()` controleert de vlag en toestemming voordat er contact wordt gemaakt met de feedservice:

```
Vlag uit      → { status: "disabled" }   — geen netwerkoproep
Opt-in false  → { status: "opt_out" }    — geen netwerkoproep
```

Vóór de opt-in blijft de scheduler inactief, levert de catalogus de releasebasis en houden de feedlezers gegevens en metadata uit de cache achter.

Wanneer de vlag en opt-in zijn ingeschakeld, downloadt synchronisatie aan de serverzijde de gepubliceerde Radar-feeds via HTTPS. Het catalogusverzoek gebruikt `x-omniroute-radar-schema: 2`. Self-hosters kunnen een afzonderlijk ondertekend v1-artefact publiceren voor clients die de schemakoptekst weglaten.

De feedservice ziet het bron-IP-adres. Als je [Star unlock](#star-unlock) autoriseert, stuurt OmniRoute het GitHub-token alleen naar Radar om de ster te verifiëren. Bij elke synchronisatie van de catalogus, promoties, aanbiedingen of Intel stuurt het de opgeslagen pas mee, die je GitHub-gebruikers-ID en login bevat. De aanvragen voor health en verwijzingen bevatten geen pas.

Radar-synchronisatie verstuurt nooit prompts, antwoorden, gesprekken, providerreferenties, modelverkeer, uptime, latentie of lokale providerconfiguratie. OmniRoute verifieert elk feedantwoord voordat de payload ervan in de cache wordt opgeslagen. Zie [Beveiligingsmodel](#security-model).

De scheduler controleert de catalogus, legacy-aanbiedingen en Intel ongeveer één keer per dag. Voor deze feeds kan een overeenkomende versie `fetchedAt` vernieuwen zonder de payload in de cache te vervangen. Verwijzingen en promoties hebben versheidsvensters van zes uur. Verwijzingen kunnen ook bij het lezen worden vernieuwd. Als je synchronisatie uitschakelt, worden de ondertekende feedcaches, de sterpas en het GitHub-token gewist. Lokale modeloverschrijvingen blijven behouden.

---

## Toegangs- en veiligheidsregels die vóór opt-in worden weergegeven

Het inactieve dashboard toont de synchronisatietoegangs- en privacyregels vóór de
opt-in-knop. Zie [Ster ontgrendelen](#star-unlock) voor de toegangsregels van de feedserver.
Promoties met een einddatum verlopen op het tijdstip dat in de feed is opgenomen.

---

## End-to-endactivering en begeleide configuratie

1. Open `/dashboard/radar` en selecteer **De catalogus bijgewerkt houden**, of accepteer
   live-updates op `/dashboard/free-tiers`. Beide acties slaan toestemming op met
   `POST /api/radar/settings` en `{ optIn: true }`.
2. Laat de pagina de catalogus synchroniseren of selecteer **Nu synchroniseren** en bevestig
   de weergegeven versie en ophaaltijd. Een geauthenticeerde `GET /api/radar/status` toont
   de opt-in en de cachestatus voor elke feed. Met `POST /api/radar/sync-all` kunnen alle
   feeds worden vernieuwd.
3. Open `/dashboard/radar/setup?provider=<provider>` en volg de configuratiehandleiding van de provider. Sla je verbinding op via het dashboard Providers, ga terug naar
   Radar en selecteer **Verbinding testen**.
4. Open `/dashboard/radar/combos` zodra er verbindingen met compatibele providers actief zijn.
   Bekijk de voorgestelde familie en maak een combo.
5. Laad Radar en de configuratiepagina opnieuw om te bevestigen dat de opt-in, de
   gecachte catalogus en de verbinding met de provider behouden blijven.

## Privélink naar het beheerpaneel

`RADAR_ADMIN_URL` voegt optioneel **Radar-beheer ↗** direct na het gebruikersgerichte
Radar-item toe in het gedeelte Kosten van de zijbalk. De variabele heeft bewust geen
standaardwaarde: wanneer de variabele niet is ingesteld of ongeldig is, bevatten de statische
zijbalk, het opdrachtpalet en het scherm voor het aanpassen van de zijbalk geen beheeritem en
geen privé-URL.

De waarde wordt server-side opgelost en via de met beheerrechten geauthenticeerde
`GET /api/settings`-respons alleen doorgegeven aan een geauthenticeerde dashboardsessie, of aan
de vertrouwde loopback-eigenaar tijdens een lokale bootstrap zonder aanmelding. CLI-, interne
service- en API-sleutelverificatie met beheerscope ontvangen deze waarde niet. De browser
valideert de respons opnieuw voordat de externe link wordt aangemaakt; deze wordt geopend met
`noopener noreferrer`.

Gebruik een HTTPS-URL van een tunnel of tailnet waarvoor geen referenties nodig zijn. Plain HTTP
wordt alleen geaccepteerd voor een loopback-SSH-forward zoals `http://127.0.0.1:9351`; andere
schema's, ingesloten referenties, onjuist gevormde URL's en externe HTTP-bestemmingen worden
beveiligd geweigerd, waardoor navigatie inactief blijft.

---

## Beveiligingsmodel

### Ed25519-handtekening over exacte bytes

De feed-payload is ondertekend met Ed25519. `verifyFeedBytes()`
(`src/lib/radar/verify.ts`) verifieert de handtekening over de **exacte responsebytes**
die over de verbinding zijn ontvangen — de payload wordt vóór verificatie nooit opnieuw
geserialiseerd, zodat een byte-voor-byte hercodering de handtekeningcontrole niet
ongemerkt ongeldig kan maken of omzeilen. Een verificatiefout (`invalid_signature`)
breekt de synchronisatie af voordat de payload ooit wordt geparsed of in de cache wordt
opgeslagen.

### Vastgezette openbare sleutel + rotatie

De openbare sleutels voor verificatie zijn vastgezet in `src/lib/radar/pinnedKeys.ts`
(`PINNED_FEED_PUBLIC_KEYS`). De sleutel die vandaag ondertekent staat vooraan en een
offline reservesleutel is er al achter vastgezet, zodat een rotatie niet hoeft te wachten
op een clientrelease. Een feed wordt geverifieerd wanneer een van de vastgezette sleutels
de handtekening accepteert. Bij een rotatie wordt de nieuwe ondertekeningssleutel
vooraan geplaatst en blijft de oude staan totdat elke feed in de cache opnieuw is
ondertekend. `RADAR_FEED_PUBKEY` vervangt de volledige array, zodat een fork de
reservesleutel niet overneemt.

### Forkvriendelijke omgevingsvariabelen

Met twee omgevingsvariabelen kunnen forks en zelfbeheerders de client naar hun eigen feed
laten verwijzen in plaats van naar de standaardservice van OmniRoute — zie
[Een feed zelf hosten](#hoe-u-een-feed-zelf-host) hieronder:

| Var                 | Doel                                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Overschrijft de basis-URL van de feed (standaard `https://radar.omniroute.online`).                                             |
| `RADAR_FEED_PUBKEY` | Overschrijft de vastgezette openbare sleutel (base64-DER SPKI of PEM) en vervangt de ingebouwde array door deze enkele sleutel. |

### Versiegrens

`syncRadar()` weigert een gedownloade feed waarvan `version` niet strikt nieuwer is dan de
momenteel in de cache opgeslagen versie (`compareVersions()`, vergelijking van
`YYYY.MM.DD.n` met punten) — `{ status: "stale" }`. Hiermee wordt voorkomen dat een
gecompromitteerd of verkeerd geconfigureerd feed-eindpunt een client terugrolt naar een
ouder, anders ondertekend payload.

### Twee datums, en waarom beide worden bewaard

Een feed in de cache bevat twee verschillende datums, en het verwarren ervan is precies
de reden om beide te bewaren:

| Veld          | Afkomstig uit                | Geeft antwoord op                                                 |
| ------------- | ---------------------------- | ----------------------------------------------------------------- |
| `generatedAt` | de ondertekende feedbody     | hoe oud de **gegevens** zijn                                      |
| `fetchedAt`   | de klok van deze installatie | wanneer deze installatie de cache voor het laatst heeft bevestigd |

Een feed die enkele minuten geleden is opgehaald, kan cijfers bevatten die weken oud
zijn. Daarom kan `fetchedAt` alleen een beheerder niet vertellen of de overlay recenter
is dan de baseline waarop deze voortbouwt. Beide worden opgeslagen in
`radar_feed_cache`, geretourneerd door `getRadarCatalog().meta` en afzonderlijk gemeld
door `GET /api/radar/status`. Een rij die in de cache is opgeslagen voordat de kolom
`generated_at` bestond (migratie 163), wordt teruggelezen als `null` — onbekend blijft
onbekend in plaats van de ophaaltijd over te nemen. `radar_referrals_cache` bewaart zijn
eigen `generated_at` al sinds migratie 142.

De bovenstaande versiegrens vergelijkt `version`, niet een van beide datums.

Het dashboard toont `Last fetched`. De offers- en Intel-caches slaan alleen
`fetchedAt` op, dus hun vermeldingen in `GET /api/radar/status` laten `generatedAt` weg.

### Schemavalidatie

De gedownloade bytes worden geparsed en gevalideerd tegen `RadarFeedSchema`
(`src/lib/radar/feedSchema.ts`, een Zod-schema) **na** de handtekeningverificatie. Een
schemamismatch retourneert `{ status: "invalid_schema" }` en de cache blijft
ongewijzigd. De payload in de cache wordt bij elke leesbewerking
(`getRadarCatalog()`) opnieuw defensief gevalideerd — een beschadigde of handmatig
bewerkte cacheregel valt terug op de baseline in plaats van te worden aangeboden.

### Limiet voor responsgrootte (10 MB)

`syncRadar()` handhaaft een **harde limiet van 10 MB** op de responsebody van de feed — de
ondertekende feed is een JSON-document op KB-schaal, dus alles boven deze limiet wijst op
een verkeerd geconfigureerde of kwaadwillige `RADAR_FEED_URL` (of op een upstream die
afval aanbiedt), niet op een legitieme catalogus. De handhaving gebeurt in twee lagen:

1. Een voorafgaande `Content-Length`-controle stopt het lezen van de body volledig wanneer
   de header al een waarde boven de limiet opgeeft.
2. Een controle van het lopende totaal tijdens het lezen van de body handhaaft de limiet
   ook wanneer `Content-Length` ontbreekt of de werkelijke grootte onderschat — de header
   wordt nooit op zichzelf vertrouwd. Het samenvoegen van de verzamelde chunks behoudt de
   exacte bytes die daarna nodig zijn voor de Ed25519-handtekeningcontrole.

Wanneer de limiet wordt overschreden, retourneert de functie `{ status: "too_large" }` en
blijft de cache ongewijzigd, volgens hetzelfde niet-destructieve patroon als elke andere
synchronisatiefout (`invalid_signature`, `invalid_schema`, `stale`).

---

## Tiers: `community` en `live`

Het catalogusschema accepteert `community` en `live`. Oudere feeds kunnen nog steeds een
`community`-snapshot aanbieden. Wanneer sterhandhaving actief is, heeft een verzoek aan de live-feed
een geldige pas nodig. Als de service het verzoek afwijst omdat er geen geldige pas is,
kan de synchronisatie `star_required` retourneren en de bestaande cache behouden.

### Hoe OmniRoute de aangeboden tier leest

`syncRadar()` accepteert `community` of `live` uit de
antwoordheader `x-omniroute-feed-tier`. Als de header ontbreekt of ongeldig is, gebruikt het de
`tier`-waarde uit de ondertekende body. OmniRoute cachet de vastgestelde waarde en toont deze in het dashboard.

## Star ontgrendelen

De feed-`GET /health` rapporteert `starGate` met `mode` (`off` of `enforce`) en
`enforceAfter` (een tijdstempel of `null`). De poort staat momenteel op `off`. Toegang
verandert alleen wanneer de feedserver `mode` instelt op `enforce` en het tijdstip van
`enforceAfter` is bereikt. Als `enforceAfter` is ingesteld op `null`, begint de
handhaving onmiddellijk.

Zodra de handhaving begint, vereisen live catalogusupdates, promoties, aanbiedingen en Intel
een star op de [OmniRoute GitHub-repository](https://github.com/cheaper-inference/OmniRoute).
De openbare pagina's, catalogustotalen en methodologie, verwijzingen en feedstatus zijn
zonder star toegankelijk. De releasecatalogus blijft ook beschikbaar. Routing,
`/v1/models` en `auto` gebruiken de releasecatalogus.

### Autoriseren en verifiëren

1. Selecteer **Ontgrendelen met GitHub** op het Radar- of Free Tiers-dashboard wanneer de
   ontgrendelingskaart verschijnt. Voer in een terminal `omniroute radar star` uit.
2. Voer de weergegeven code in op [github.com/login/device](https://github.com/login/device)
   en autoriseer het apparaat. De GitHub-apparaatflow vraagt geen OAuth-scopes aan.
3. OmniRoute stuurt het token naar de Radar-feedserver. Radar controleert je star en
   retourneert een ondertekende pass. Het dashboard probeert opnieuw te synchroniseren
   wanneer de controle slaagt en synchronisatie is ingeschakeld. Als Radar de star niet
   kan vinden, geef de repository een star en selecteer **Opnieuw controleren** of gebruik
   `--recheck` om het opgeslagen token opnieuw te gebruiken.

OmniRoute roept `POST https://github.com/login/device/code` aan om de code aan te vragen en
`POST https://github.com/login/oauth/access_token` om het token op te halen. Radar
verwerkt de controle van de repository-star op zijn feedserver. Tijdens het synchroniseren
probeert OmniRoute een pass te vernieuwen wanneer deze bijna verloopt of nadat de feed
heeft gemeld dat deze is verlopen.

### Opslag en verwijdering

OmniRoute slaat de pass, het GitHub-token, de login en het verlopen van de pass op in de
lokale SQLite-tabel `radar_settings`. Het versleutelt de pass en het token at rest wanneer
`STORAGE_ENCRYPTION_KEY` is geconfigureerd. Zonder die sleutel worden ze als tekst zonder
versleuteling opgeslagen. De feedserver slaat het token of de pass niet op.

Voer `omniroute radar star --forget` uit om de autorisatie te verwijderen, of stuur een
geauthenticeerde `DELETE /api/radar/star` naar het dashboard. Beide wissen de opgeslagen
pass en het token, evenals de login en het verlopen van de pass. Als je Radar-synchronisatie
uitschakelt, worden ze ook gewist.

### CLI-opties

| Optie       | Gedrag                                                                  |
| ----------- | ----------------------------------------------------------------------- |
| `--status`  | De huidige ontgrendelingsstatus weergeven.                              |
| `--forget`  | De lokale autorisatie wissen.                                           |
| `--recheck` | De star opnieuw verifiëren met het opgeslagen token.                    |
| `--json`    | Het resultaat als JSON schrijven. De apparaatprompt naar stderr sturen. |

Gebruik per aanroep een van `--status`, `--forget` of `--recheck`. `--json` kan
met elk van deze opties worden gecombineerd.

### Lokale dashboardroutes

Voor deze routes zijn authenticatie en een ingeschakelde `RADAR_ENABLED`-vlag vereist.

| Methode  | Route                     | Gedrag                                                        |
| -------- | ------------------------- | ------------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Apparaatautorisatie starten en de gebruikerscode retourneren. |
| `POST`   | `/api/radar/star/poll`    | Op autorisatie controleren en de star verifiëren.             |
| `POST`   | `/api/radar/star/recheck` | De star verifiëren met het opgeslagen token.                  |
| `DELETE` | `/api/radar/star`         | De opgeslagen autorisatie wissen.                             |

---

## Regels voor overlay-samenvoeging tijdens het lezen

`applyFeed()` (`src/lib/radar/applyFeed.ts`) voegt de gecachte feed **over** de
statische basis samen **tijdens het lezen**, binnen `getRadarCatalog()`. De
basisarray (`FREE_MODEL_BUDGETS`) wordt nooit gewijzigd — bij elke aanroep wordt
opnieuw een `MergedEntry[]` berekend.

Vier regels, in volgorde van prioriteit:

1. **De feed overschrijft nooit een lokale override.** Per veld: als de operator een veld van een entry heeft aangepast (`localOverrides`-map, met als sleutel `provider:modelId`), wordt de waarde van de feed voor dat specifieke veld overgeslagen — de waarde van de operator wint.
2. **`enabled: false` schakelt de entry uit, met herkomstinformatie.** Een feed-entry die een entry uitschakelt, stelt `enabled: false` en `disabledBy: "radar"` in op het samengevoegde resultaat, zodat de UI kan uitleggen _waarom_ een entry van beschikbaar naar uitgeschakeld ging.
3. **Een door de gebruiker toegevoegde entry die niet in de feed staat, blijft behouden.** Entries die alleen in de basis bestaan (of lokaal zijn toegevoegd) en geen corresponderende feed-entry hebben, worden ongewijzigd doorgegeven.
4. **Een getombstonede entry wordt nooit opnieuw geactiveerd.** Als de operator een entry expliciet heeft verwijderd (`tombstones`-set), zorgt het opnieuw toevoegen van die `provider:modelId` door de feed in een latere versie er niet voor dat de entry terugkomt.

De bewerkbare velden en tombstones worden opgeslagen in
`radar_local_model_state` (migratie `153_radar_local_model_state.sql`). De openbare DB-adapter (`src/lib/db/radar.ts`) zet deze rijen om in de
`localOverrides`-map en `tombstones`-set die door `applyFeed()` worden gebruikt; de productieversie van `getRadarCatalog()` laadt die status nadat de flags-, cache- en schemagates zijn gepasseerd. Alleen `displayName` en `enabled` kunnen door de operator worden bewerkt. Provider-/modelidentiteit, feed-herkomst, quota, mogelijkheden, ToS en setupgegevens kunnen niet via dit oppervlak worden geschreven.

Het dashboard biedt vier lokale acties:

- **Edit** wijzigt de lokale weergavenaam en de ingeschakelde status.
- **Reset local changes** wist beide bewerkbare velden zonder een tombstone te wijzigen.
- **Hide** maakt een tombstone aan, zodat latere feedupdates de rij niet opnieuw kunnen aanmaken.
- **Restore** verwijdert de tombstone; een afzonderlijk opgeslagen override blijft van kracht.

Een feed-`enabled: false` blijft de veiligheidsuitzondering: deze wint van een verouderde lokale
`enabled: true`, houdt de samengevoegde entry uitgeschakeld en registreert `disabledBy: "radar"`.

Cataloguspublicaties gebruiken `schemaVersion: 2`. `contextWindow` en elk van `tools`, `vision` en
`thinking` zijn onafhankelijk `number | null` / `boolean | null`: `null` betekent onbekend, terwijl
`false` betekent dat een door D16 bevestigde officiële providerbron expliciet aangeeft dat de mogelijkheid ontbreekt.
Interne OmniRoute-register-/modelspecificatie-flags worden nooit rechtstreeks gepromoveerd tot feiten in de feed. De client accepteert nog steeds v1-snapshots; omdat de oude builder `false` gebruikte als plaatshouder voor afwezigheid, wordt v1 `false` genormaliseerd naar onbekend, terwijl v1 `true` feitelijk blijft. Onbekende schemaversies worden veilig geweigerd en de laatst geldige cache blijft beschikbaar. Elk v2-model met een niet-null context/vaardigheid moet een credentialvrije HTTPS-`metadataEvidenceUrls[]` bevatten; anders mislukt de schemavalidatie en wordt de cache niet vervangen. De catalogustabel geeft alle drie de statussen weer als `✓`, `✕` en `?`.

### Begeleide combinaties en MCP-toegang

Bevestigde `familyId`-waarden blijven behouden in de overlay tijdens het lezen en sturen de pure module
`buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`) aan. Een family wordt alleen voorgesteld wanneer ten minste twee verschillende providers actieve verbindingen hebben en de exacte samengestelde model-ID aanbieden. Uitgeschakelde modellen, inactieve providers, ontbrekende model-ID's, families met slechts één provider en ambigue alias-/prefixmatches worden veilig geweigerd. Voorstellen gebruiken de bestaande strategie `priority`, waarbij het grootste terugkerende maandbudget eerst wordt geplaatst; de UI maakt ze alleen aan via `POST /api/combos`.

De begeleide UI bevindt zich op `/dashboard/radar/combos`. Deze leest alleen de lokale
`GET /api/radar/catalog`- en `GET /api/combos/builder/options`-endpoints. De UI start nooit een Radar-sync, leest geen providerreferenties en schrijft niet rechtstreeks naar de combodatabase.

MCP-clients kunnen dezelfde lokale projectie lezen met `omniroute_radar_catalog` (`read:radar`). De
optionele filters `provider`, `familyId` en `enabledOnly` worden geëvalueerd na één lokale
`GET /api/radar/catalog`-lezing. De gesloten uitvoer bevat catalogusmetadata plus provider/model,
weergavenaam, `familyId`, quota, mogelijkheden, ingeschakelde status, herkomst en `disabledBy`; setup-URL's,
stappen, verbindingen, e-mailadressen, sleutels en verwijzingsgegevens worden nooit geretourneerd. Deze tool is
alleen-lezen en roept nooit `/api/radar/sync` aan.
Wanneer de gecachte feed ouder is dan de geïnstalleerde catalogus, is `meta.olderThanRelease` `true` en
retourneert de tool modellen uit de geïnstalleerde catalogus, met toegepaste lokale overrides en tombstones.

### Herkomstmarkeringen

Elke samengevoegde entry bevat een `origin`-veld dat de UI als badge weergeeft:

- `"baseline"` — ongewijzigd uit de statische releasecatalogus.
- `"radar"` — een of meer velden zijn door de feed vernieuwd.
- `"local"` — de operator heeft ten minste één lokale override voor deze entry (lokale
  overrides winnen altijd van de feed volgens regel 1, ongeacht wat de feed aangeeft).

---

## Lokale oppervlakken — nooit een feedproxy

De onderstaande lokale Radar-routefamilies ondersteunen de UI onder `src/app/api/radar/`:

| Route                                 | Methode | Doel                                                                                                                                                          |
| ------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET     | Retourneert de samengevoegde catalogus (`getRadarCatalog()`) uit de lokale cache.                                                                             |
| `/api/radar/sync`                     | POST    | Activeert `syncRadar()` aan de serverzijde en retourneert de resulterende status.                                                                             |
| `/api/radar/settings`                 | GET     | Retourneert `{ optIn }`.                                                                                                                                      |
| `/api/radar/settings`                 | POST    | Stelt de deelnamevoorkeur in vanuit `{ optIn: boolean }`.                                                                                                     |
| `/api/radar/referrals`                | GET     | Retourneert `{ fixed, campaigns, tier }` uit de lokale cache — zie [Verwijzingslinks](#referral-links-free-credits) hieronder.                                |
| `/api/radar/promotions`               | GET     | Retourneert `{ promotions, meta }` uit de lokale promotiecache.                                                                                               |
| `/api/radar/promotions/sync`          | POST    | Voert `syncRadarPromotions()` aan de serverzijde uit wanneer deelname is ingeschakeld.                                                                        |
| `/api/radar/promotions/{id}/feedback` | POST    | Dient een anonieme `works`- of `ended`-stem in wanneer deelname aan Radar-synchronisatie is ingeschakeld.                                                     |
| `/api/radar/offers`                   | GET     | Retourneert actieve vermeldingen uit de verouderde aanbiedingscache.                                                                                          |
| `/api/radar/offers/sync`              | POST    | Voert `syncRadarOffers()` aan de serverzijde uit wanneer deelname is ingeschakeld.                                                                            |
| `/api/radar/intel`                    | GET     | Retourneert geverifieerde lokale Intel en de bijbehorende cachemetagegevens.                                                                                  |
| `/api/radar/intel/sync`               | POST    | Activeert `syncRadarIntel()` aan de serverzijde wanneer deelname is ingeschakeld.                                                                             |
| `/api/radar/status`                   | GET     | Retourneert alleen-lezenstatus van lokale instellingen en caches voor catalogus, verwijzingen, aanbiedingen en Intel, zonder geheimen.                        |
| `/api/radar/sync-all`                 | POST    | Voert synchronisatie aan de serverzijde uit voor catalogus, verwijzingen, verouderde aanbiedingen, promoties en Intel. Retourneert een status voor elke feed. |
| `/api/radar/local-model-state`        | GET     | Toont permanente overschrijvingen en verwijdermarkeringen voor besturingselementen voor bewerken en herstellen.                                               |
| `/api/radar/local-model-state`        | PATCH   | Stelt de gevalideerde overschrijvingsvelden `displayName`/`enabled` in of wist deze.                                                                          |
| `/api/radar/local-model-state`        | PUT     | Maakt of verwijdert een verwijdermarkering met `{ provider, modelId, tombstoned }`.                                                                           |
| `/api/radar/local-model-state`        | DELETE  | Wist bewerkbare overschrijvingsvelden met behoud van eventuele verwijdermarkeringen.                                                                          |

De browser communiceert met de lokale OmniRoute-server. Feeds worden aan de serverzijde
gedownload in `src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` en
`intelSync.ts`.

Alle Radar-eindpunten retourneren `404` wanneer `RADAR_ENABLED` is uitgeschakeld (zie
[Flag](#flag-radar_enabled-default-off) hierboven) en verwerken foutreacties van routes via
`buildErrorBody()`/`sanitizeErrorMessage()` volgens de repositorybrede regel voor
foutsanering (`docs/security/ERROR_SANITIZATION.md`).

### Authenticatie

Alle Radar-eindpunten vereisen authenticatie via `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — een dashboardsessiecookie of een API-sleutel met
beheerbereik, dezelfde controle die de rest van `/api/settings/*` beschermt. De
`404`-controle voor een uitgeschakelde flag wordt altijd **vóór** de authenticatiecontrole
uitgevoerd, zodat een installatie waarin `RADAR_ENABLED` is uitgeschakeld byte-identiek
blijft (geen authenticatieprompt alleen om te ontdekken dat het oppervlak niet bestaat);
zodra de flag is ingeschakeld, ontvangt een niet-geverifieerd verzoek `401` voordat er
uit de database wordt gelezen of ernaar wordt geschreven.

`GET /api/free-tier/summary` levert de free-tiercatalogus die door het dashboard wordt gebruikt.
Een actuele Radar-overlay is beschikbaar voor elke aanroeper. De releasecatalogus dient als
fallback wanneer er geen actuele overlay beschikbaar is.
De bestaande totalen en `perModel` respecteren `?excludeTosAvoid=1`. Het gebruik van de
instantie en de resterende tokens zijn alleen beschikbaar na authenticatie.

- `source` geeft de `kind` (`release` of `radar`), `version`,
  `generatedAt` en `servedAt` van de catalogus in UTC. Voor een release is
  `version` `null` en is `generatedAt` de samenstellingsdatum van de releasecatalogus.
- `realTokens` telt in aanmerking komende terugkerende tokens, waarbij elk gedeeld quotum één keer wordt geteld,
  met uitsluiting van ToS-`avoid`-items. `socialGatedTokens` geeft het afzonderlijke totaal
  achter sociale toegangsbeperkingen. Beide gebruiken de aangeboden catalogus en passen de openbare
  regels voor kopcijfers toe, ongeacht het queryfilter.
- `rowSum` bevat de methode `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` en `retiredShare`. Deze telt terugkerende quota per rij op, inclusief
  in aanmerking komende verlopen aanbiedingen. `rowSumSource` identificeert de feed of de
  releaseberekening. Bij een ontbrekende of niet-ondersteunde feedmethode wordt de releaseberekening gebruikt.
  Clients moeten de rijsom alleen naast `realTokens` weergeven wanneer `rowSumSource`
  overeenkomt met `source.kind`.
- `priceReference` is `{ yearlyUsd, lifetimeUsd, checkedAt }` wanneer de aangeboden Radar-feed een geldige
  referentie bevat. Anders is deze `null`. `checkedAt` gebruikt `YYYY-MM-DD`.
- Elke rij in `perModel` bevat `inRelease` voor lidmaatschap van de meegeleverde catalogus met gratis modellen
  en `routable` voor lidmaatschap van de provider in het lokale register.
- `activePromotions` rapporteert `{ tokens, count, nextExpiry, asOf }` uit de lokale promotiecache. Deze is
  `null` wanneer Radar is uitgeschakeld of de cache niet beschikbaar is.
  De toelatingsregels staan onder [Promoties](#promotions).

### Een promotietip versturen

Gebruik het [formulier voor promotietips van Radar op GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
om ons over een aanbod van een provider te vertellen. Vul de naam van de provider in, de link naar het aanbod op de eigen website van de provider en
wat het aanbod omvat. Als de provider geen pagina voor het aanbod heeft, link dan naar de homepage en leg in de details uit
waar je het aanbod hebt gezien.

Voeg de einddatum toe als je die weet, waar je het aanbod hebt gezien en een afzonderlijke bronlink als je die
hebt. Vul beide bevestigingen in. Het selectievakje voor de beloning is optioneel.
De velden voor de verwijzingslink en de voorwaarden van het verwijzingsprogramma zijn beide optioneel en openbaar.

Iemand controleert elke tip voordat een aanbod wordt gepubliceerd.

### Beleid voor de aanbiedingenclub

1. Een bericht is een tip, geen bewijs. We controleren elk aanbod voordat het op de lijst komt. Als we het op de eigen website van de provider vinden, krijgt het een badge 'Geverifieerd' en de datum waarop we het hebben gecontroleerd. Als we het daar niet kunnen vinden, kan het nog steeds op de lijst komen, gemarkeerd als niet geverifieerd.
2. Wat wordt toegelaten: aanmeldingscredits, terugkerende credits, tijdelijke promoties, modellen die gedurende een beperkte tijd gratis zijn, bonussen uit het officiële verwijzingsprogramma van een provider en deals die we zelf hebben onderhandeld.
3. Wat nooit wordt toegelaten: codes van derden, gedeelde sleutels, verkorte links, links buiten het domein van de provider, trucs met meerdere accounts, achterpoortjes in de facturering, aanbiedingen waarbij je je wallet moet koppelen en alles waarvoor software van derden nodig is. Alleen echte aanbiedingen. Geen trucs.
4. Sommige links zijn verwijzingslinks. De meeste zijn van ons. Als je een aanbod voorstelt dat we goedkeuren en daarbij je eigen verwijzingslink meestuurt, tonen we jouw link 7 dagen bij dat aanbod, zolang de voorwaarden van het programma openbare plaatsing toestaan. Daarna gaat het aanbod terug naar onze link of naar de officiële pagina. Bij elke verwijzingslink staat naast de knop 'Verwijzingslink', met daarnaast de officiële link. We vermelden alleen verwijzingsprogramma's waarvan de voorwaarden openbare plaatsing toestaan.
5. Promoties veranderen onze aantallen gratis tokens niet. Zolang een promotie actief is, wordt deze als gelabelde extra boven op het officiële aantal weergegeven en verdwijnt deze wanneer de promotie eindigt. Alleen promoties waarvan de provider aangeeft dat ze in tokens worden uitgedrukt, tellen mee voor die extra. Credits in dollars blijven in dollars.
6. Bots zoeken alleen aanbiedingen. Iemand keurt elke aanbieding afzonderlijk goed. Een bot verwijdert een aanbod alleen wanneer het verloopt of wanneer de pagina die we hebben gecontroleerd twee keer achter elkaar niet beschikbaar is.
7. Standaard bewaren we de naam, gebruikersnaam of tekst van degene die een tip heeft verstuurd niet. Wil je een beloning? Vink dan het vakje in het tipformulier aan, voeg je verwijzingslink toe of doe beide. De eerste persoon die een aanbod verstuurt dat geldig blijkt te zijn, krijgt een beloning zodra het aanbod live gaat. Een verwijzingslink die je verstuurt, blijft 7 dagen bij het aanbod staan (zie punt 4), en wat het programma betaalt voor aanmeldingen via die link gaat naar jou. Beide verwijzingsvelden zijn openbaar, net als de rest van de issue.
8. Iedereen kan een aanbod markeren als 'Werkt' of 'Beëindigd'. De aantallen verschijnen op de kaart en worden telkens opnieuw ingesteld wanneer we het aanbod opnieuw controleren. Drie of meer stemmen voor 'Beëindigd', waarbij deze de stemmen voor 'Werkt' overtreffen, verplaatsen het aanbod naar voren in onze controles en voegen een notitie 'We controleren dit' toe. Stemmen verwijderen een aanbod nooit. We slaan niet op wie heeft gestemd. Een stem bewaart alleen een versleutelde ID, en de limiet tegen misbruik bewaart 10 minuten lang een versleutelde vorm van je IP-adres.

## Promoties

Open **Promoties** in Radar om aanbiedingen uit de ondertekende feed van `GET /v1/promotions/latest`
te bekijken. De dashboardpagina is `/dashboard/radar/offers`. Deze verbergt vermeldingen
na hun eindtijd en toont begin- en einddatums wanneer de feed deze aanlevert.

Elke kaart vermeldt de voorwaarden, waaronder vereisten zoals een verplichte kaart of een
telefoonnummer. Aanbiedingen die alleen beschikbaar zijn in de tool van een provider,
dragen de badge **Alleen in de tool**. Kaarten tonen **Geverifieerd op de pagina van de provider**
of **Niet geverifieerd**, afhankelijk van `verified`. De controledatum wordt afzonderlijk
weergegeven na **Gecontroleerd op de pagina van de provider op** of **Handmatig gecontroleerd op**,
afhankelijk van de controlemethode. Kredieten die in dollars zijn opgegeven, worden in dollars
weergegeven. Wanneer een kaart een referral-link heeft, wordt **Referral-link** naast
**Aanmelden** weergegeven. De link **Officiële pagina (geen referral)** staat ernaast.

De browser leest `GET /api/radar/promotions` om de lokale cache te laden. De browser kan een
vernieuwing aanvragen via `POST /api/radar/promotions/sync`. `syncRadarPromotions()` downloadt
de feed nadat de gebruiker heeft ingestemd en verifieert de handtekening voordat de payload
wordt geparseerd en gecachet. De scheduler per uur vernieuwt de promotiecache zodra deze
minstens zes uur oud is. Bij een gelijke feedversie wordt de ophaaltijd bijgewerkt. Door een
mislukte vernieuwing blijft de cache beschikbaar.

`GET /api/free-tier/summary` telt actieve promoties afzonderlijk in `activePromotions`.
Een aanbieding komt in aanmerking als deze is gestart, een toekomstige einddatum heeft,
API-tokens levert en geen vereisten heeft. De som accepteert dagelijkse, maandelijkse en
eenmalige tokenaantallen. Voor dagelijkse aantallen worden 30 dagen gebruikt. Voor elke
provider neemt de som het grootste in aanmerking komende aantal. Beide verificatiestatussen
kunnen in aanmerking komen. Het terugkerende getal, `rowSum` en `socialGatedTokens` worden
berekend op basis van de free-tier-catalogus.

## Radar-informatie, supportersbadge en CLI

Informatie is een ondertekend artefact op `GET /v1/intel/latest`. Het gesloten `RadarIntelFeedSchema` accepteert
alleen door Radar beheerde ELO-ranglijsten die door de private curator zijn afgeleid van bevestigde vergelijkingen, en feitelijke
catalogusleeftijd-/aantalsverschillen die zijn afgeleid van ondertekende catalogus-snapshots. De methodologie ligt vast op
een initiële rating van 1000 en K=32. Een lege ranglijst is geldig wanneer geen enkele vergelijking is bevestigd; de client
genereert er nooit zelf een.

`syncRadarIntel()` downloadt de openbare feed na opt-in en verifieert de exacte
responsbytes met Ed25519 vóór de schemavalidatie. Een nieuwere versie vervangt de
lokale snapshot, en een versie die gelijk is, werkt alleen de ophaaltijd bij. Een upstream
`404` retourneert `{ status: "unpublished" }` en wist de cache met informatie. Andere HTTP-fouten
behouden de cache. De hoofdpagina van Radar toont de informatielink wanneer de lokale status
een beschikbare cache meldt. Wanneer `/dashboard/radar/intel` rechtstreeks wordt geopend, wordt
de lege status weergegeven als er geen snapshot beschikbaar is.

De badge `radar-supporter` herkent vroege Radar-supporters. Bestaande toekenningen
blijven geregistreerd. Radar-synchronisatie kent de badge niet langer toe.

De CLI biedt `omniroute radar status` en `omniroute radar sync`. Beide communiceren
met de lokale OmniRoute-API. `status` leest `GET /api/radar/status`. `sync` verstuurt
één `POST /api/radar/sync-all` en drukt het resultaat voor elke feed af.

## Verwijzingslinks (gratis credits)

Radar synchroniseert verwijzingslinks uit de zelfstandige `GET /v1/referrals/latest`-feed volgens
zijn eigen schema. De feed is toegankelijk zonder GitHub-star.

```ts
// Antwoordbody van GET /v1/referrals/latest (ondertekend met Ed25519, dezelfde vastgezette sleutel als
// de catalogusfeed):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministisch: max(updatedAt) over verwijzings-
                                  // links, zodat twee identieke aanvragen exact dezelfde
                                  // ondertekende bytes/handtekening opleveren
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure breidt RadarReferral uit met optionele bekendmakingsvelden.
```

De body bevat geen veld `tier`. De responseheader `x-omniroute-feed-tier` is
de bron voor de aangeboden tier
(`referralsSync.ts::syncRadarReferrals`); bij een ontbrekende of niet-herkende header
wordt teruggevallen op `"community"`, de aanname met de minste rechten.
`RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) valideert de volledige body. Beide lijsten gebruiken
`RadarReferralWithDisclosureSchema`, dat `RadarReferralSchema` uitbreidt met optionele
velden `officialUrl`, `userBenefit`, `projectBenefit` en `termsUrl`. De parser negeert een
ongeldig optioneel veld en behoudt de rest van de entry. Elke verwijzings-URL moet HTTPS gebruiken.

Het OUDE in de catalogus opgenomen veld `referrals` op `RadarFeedSchema`
(`feedSchema.ts`) blijft behouden voor achterwaartse compatibiliteit met al in de cache
opgeslagen catalogusfeeds, maar `getRadarReferrals()` leest het niet langer — zie
[Accessor](#accessor) hieronder.

### Synchronisatie

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) is de ENIGE module die
het netwerk aanraakt voor verwijzingen en weerspiegelt exact het contract van
`syncRadar()`: vlag uit → `disabled`; opt-in false → `opt_out`; downloadt
`${RADAR_FEED_URL}/v1/referrals/latest`
(dezelfde fork-overschrijvingen voor `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` als voor de catalogus),
verifieert de Ed25519-handtekening over de exacte responsebytes (`verifyFeedBytes`), valideert
tegen `RadarReferralsFeedSchema` en slaat de gegevens op in de tabel
`radar_referrals_cache` (migratie `142_radar_referrals_cache.sql`) — een tabel die volledig
losstaat van de `radar_feed_cache` van de catalogus. Een responslimiet van 10 MB en een
`generatedAt`-ondergrens weigeren een binnenkomende feed die ouder is dan de feed in de cache,
ter bescherming tegen het opnieuw afspelen van een ouder ondertekend artefact. Een gelijke
tijdstempel wordt geaccepteerd: de server geeft de community- en live-verwijzingsvarianten
opzettelijk dezelfde deterministische `generatedAt`, zodat de ondertekende payload en
de aangeboden tier kunnen wijzigen zonder dat de onderliggende linkset verandert. Gooit nooit
exceptions — retourneert altijd een statusobject; fouten bevatten nooit een stacktrace
in `reason`.

Twee triggers houden de verwijzingscache warm, beide onafhankelijk van het eigen
24-uursritme van de catalogus:

- **Synchronisatie bij lezen** — na opt-in roept `GET /api/radar/referrals` inline
  `syncRadarReferrals()` aan wanneer de cache ontbreekt of minstens `REFERRALS_STALE_MS` oud is (6 uur,
  `shouldSyncReferralsOnRead()`), voordat de respons wordt aangeboden. Hierdoor zijn vaste
  links "altijd actueel" bij het eerstvolgende laden van het dashboard, zonder te wachten op
  een achtergrondtimer.
- **Synchronisatie aan de zijkant van de scheduler** — `radarSchedulerTick()` (`scheduler.ts`)
  evalueert de veroudering van verwijzingen onafhankelijk op dezelfde uurlijkse tick die voor de
  catalogus wordt gebruikt en roept `syncRadarReferrals()` aan wanneer dat nodig is. Dit wordt
  uitgevoerd ongeacht of de catalogus tijdens die tick zelf aan de beurt was en heeft nooit
  invloed op de vorm van `RadarTickResult` (alleen een best-effort neveneffect, bij fouten
  genegeerd).

### Accessor

`src/lib/radar/index.ts` exporteert twee alleen-lezen-accessors. Ze retourneren lege resultaten
wanneer de vlag uitstaat, de synchronisatie geen toestemming heeft of de cache ontbreekt of
ongeldig is.

- `getRadarReferrals()` leest vaste links en campagnes uit `radar_referrals_cache`
  en valideert ze met `RadarReferralsFeedSchema`. `filterLiveCampaigns()` behoudt
  campagnes zonder einddatum en campagnes waarvan `validUntil` in de toekomst ligt. Een
  campagne verdwijnt op het eindtijdstip uit de respons.
- `getDefaultReferralFor(provider)` → de `fixed`-verwijzing met `isDefault: true` voor
  die provider, of `null`. Er wordt alleen naar `fixed` gekeken — een campagne wordt nooit
  gebruikt als de "standaardlink" van een provider.

De daadwerkelijke regel voor "welke verwijzing de standaard is voor een provider" staat in
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), een kleine pure functie **zonder
DB-import** — deze kan veilig in een `"use client"`-component worden geïmporteerd.
`getRadarReferrals`/`getDefaultReferralFor` (in `index.ts`) halen `@/lib/db/radar` binnen
en blijven daarom server-only; het providerdashboard importeert rechtstreeks `referrals.ts`
in plaats van `index.ts` (zie hieronder) om te voorkomen dat `better-sqlite3` in de browser
wordt gebundeld.

### `GET /api/radar/referrals`

Volgt exact dezelfde gatevolgorde als elke andere Radar-route: `RADAR_ENABLED` uit →
`404` (als eerste gecontroleerd, byte-identieke inertie); niet geauthenticeerd → `401`; anders
wordt, wanneer de cache verouderd is, een synchronisatie bij lezen gestart (zie hierboven),
gevolgd door `200` met `{ fixed, campaigns, tier }` — `tier` komt rechtstreeks uit de
mogelijk zojuist vernieuwde cacheregel en is puur informatief. Proxyt de feed nooit rechtstreeks
vanaf de server — de broncode van de route bevat zelf geen `fetch(`-aanroep;
het netwerk wordt uitsluitend aangeraakt binnen `syncRadarReferrals()`, volgens hetzelfde
principe van alleen-lezen uit de lokale cache als bij `/api/radar/catalog`.

### Dashboard-UI — tabblad "Gratis credits" op `/dashboard/radar`

Herbruikt de bestaande Radar-pagina (`src/app/(dashboard)/dashboard/radar/page.tsx`) als een
tweede tabblad in plaats van een nieuwe route — minder routing-/i18n-oppervlak voor een functie
die een variant is op gegevens die de pagina al ophaalt. Zodra de gebruiker zich heeft aangemeld,
biedt de tabbalk **Catalogus** (bestaande tabel) en **Gratis credits**:

- Kaarten waarvan `requiredAction` begint met `Referral link · Prefer no referral?` tonen
  **Verwijzingslink** naast **Aanmelden**, met daarnaast **Officiële pagina (zonder verwijzing)**.
  De officiële link is primair wanneer `userBenefit` ontbreekt of `null` is. Programma­voorwaarden
  hebben, indien beschikbaar, hun eigen link.
- Kaarten waarvan de actie begint met `No referral ·` tonen alleen de officiële link. Verouderde
  kaarten tonen hun bestaande instructies en een link **Credits claimen**.
- Campagnes tonen de einddatum wanneer die beschikbaar is. Links worden in een nieuw tabblad
  geopend met `noopener noreferrer`.

### Providerkop

De naam van de aanbieder linkt naar de officiële website. Wanneer er een verwijzing beschikbaar is,
toont `ReferralDisclosure` **Verwijzingslink** naast **Aanmelden**. De officiële pagina is de primaire actie.
Programma­voorwaarden hebben, indien beschikbaar, hun eigen link.

`ProviderDetailPageClient` leest de vaste lijst uit `GET /api/radar/referrals`.
Een Radar-item levert de headerlinks wanneer het type `fixo` is, `isDefault` de waarde true heeft,
`referralDisclosureOf(requiredAction)` `"referral"` retourneert en `officialUrl` aanwezig is.
De officiële URL en verwijzing daarvan hebben voorrang op de cataloguslinks.

Als geen Radar-item in aanmerking komt, gebruikt `resolveProviderHeaderLinks()` de catalogusvelden
`website` en optioneel `referral`. Dit dekt een uitgeschakelde Radar, synchronisatie zonder toestemming,
een lege cache en een aanbieder zonder standaardverwijzing. Verouderde sponsorlinks gebruiken de catalogus-URL.

`ProviderSchema` valideert het optionele veld `referral` op providerconstanten:

- `url` is de HTTPS-verwijzings-URL.
- `userBenefitKey` is een sleutel in de Engelse UI-berichten of `null`.
- `termsUrl` is de vereiste HTTPS-URL voor de programmavoorwaarden.

---

## Hoe u een feed zelf host

Een fork of zelfhoster die volledige controle over de catalogus wil, kan een eigen feedservice
uitvoeren zonder de clientcode aan te passen:

1. Stel een `GET /v1/catalog/latest`-endpoint beschikbaar dat een JSON-body retourneert die voldoet aan
   `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) — op het hoogste niveau `feed:
"omniroute-radar"`, `schemaVersion: 2`, `version`, `tier`, `providers`, `models`,
   `quirks` en `totals`. Respecteer `x-omniroute-radar-schema: 2`; een server die compatibel is met de overgang
   moet aanvragen zonder deze header standaard naar een afzonderlijk ondertekend v1-artefact sturen.
2. Onderteken de exacte responsebytes met een Ed25519-sleutelpaar en retourneer de base64-
   handtekening in de responseheader `x-omniroute-feed-signature`.
3. Stel `RADAR_FEED_URL` in op de nieuwe basis-URL en `RADAR_FEED_PUBKEY` op de bijbehorende
   publieke sleutel (base64-DER SPKI of PEM) — zie de
   [referentie voor omgevingsvariabelen](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Schakel, wanneer de Radar-schermen zijn ingeschakeld, deelname in via `POST /api/radar/settings` (`{ optIn: true }`).

Er zijn geen andere codewijzigingen nodig — `verifyFeedBytes()` neemt de overschrijving automatisch over
(`getFeedPublicKeys()` in `src/lib/radar/pinnedKeys.ts`), en versie-
vergelijking, schemavalidatie en de samenvoegregels worden identiek toegepast op een zelfgehoste feed.

Verwijzingslinks (zie [Verwijzingslinks (gratis tegoed)](#referral-links-free-credits)
hierboven) zijn een afzonderlijk, optioneel artefact: een fork die alleen `/v1/catalog/latest`
aanbiedt, blijft volledig werken — `syncRadarReferrals()` valt terug op `{ status: "error" }` bij een `404`
van `/v1/referrals/latest` en de cache blijft eenvoudigweg leeg, zodat
`GET /api/radar/referrals` `{ fixed: [], campaigns: [], tier: null }` blijft retourneren
in plaats van de rest van de pagina te laten mislukken. Als u ook verwijzingslinks wilt aanbieden, stelt u
`GET /v1/referrals/latest` beschikbaar volgens `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) en ondertekent u deze met hetzelfde Ed25519-sleutelpaar als
de catalogusfeed.

Promoties gebruiken het optionele `GET /v1/promotions/latest`-artefact. Stel de vorm beschikbaar die
wordt geaccepteerd door `parseRadarPromotionsFeed()` in `src/lib/radar/promotionsSchema.ts`.
Stel de responseheader `x-omniroute-feed-tier` in op `live` en onderteken de exacte bytes
met dezelfde sleutel.

Intel is op dezelfde manier optioneel. Een zelfhoster kan `GET /v1/intel/latest` aanbieden met
`RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) en de exacte bytes ondertekenen met
de gedeelde Ed25519-sleutel. Een `404` van dit endpoint wist de lokale Intel-cache.

---

## Gerelateerde documentatie

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — het
  foutresponspatroon dat de routes onder `/api/radar/*` volgen.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — referentie voor `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

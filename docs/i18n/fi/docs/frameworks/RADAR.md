# Radar Free-Model Catalog (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Totuuden lähde:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Isännöidyn palvelun näyttörajaus:** tässä kuvatut palvelinpuolen säännöt tarkistettiin
> 2026-09-01 täsmälleen revisiossa
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed` sijaitsevaa tarkoituksella yksityistä Radar-palvelinta vasten. Tätä toteutusta ei jaeta
> tässä OSS-repositoriossa; isännöity saatavuus on edelleen erillinen operatiivinen tila.

Radar on **valinnainen lisäosa**, joka tuo allekirjoitetun ja äskettäin kuratoidun ilmaismalliluettelon
julkaisun perustason päälle (`FREE_MODEL_BUDGETS` tiedostossa
`open-sse/config/freeModelCatalog.data.ts`). Se on olemassa, koska ilmaistason tarjonta muuttuu
julkaisutahtia nopeammin — palveluntarjoajat lisäävät, pienentävät tai lopettavat ilmaiskiintiöitä julkaisujen
välillä, ja perustason luettelo voidaan päivittää vain uuden version julkaisemisen yhteydessä.

Julkaisuluettelo on käytettävissä ilman GitHub-tähteä. Radar päivittää rajoitukset ja
tilan lukuhetkellä ja voi lisätä uusia löydettyjä malleja julkaisujen välillä. Operaattorit
voivat piilottaa ja palauttaa malleja paikallisesti. Katso [Lukuhetkellä tehtävän peittokerroksen yhdistämissäännöt](#read-time-overlay-merge-rules).

---

## Toimituksen tila

| Alue                     | Asiakkaan toiminta                                                                                                                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Allekirjoitettu luettelo | `RADAR_ENABLED` ottaa Radarin käyttöön. Käytön salliminen aloittaa palvelinpuolen lataukset Ed25519-varmennuksella, paikallisella välimuistilla ja lukuhetkellä tehtävillä mallien ohituksilla. |
| Suosittelulinkit         | Erillinen allekirjoitettu syöte tarjoaa kiinteät linkit ja kampanjat oman päivitysaikataulunsa mukaisesti.                                                                                      |
| Kampanjat                | Allekirjoitettu syöte tarjoaa Kampanjat-sivun. Korteissa näytetään määrä, ehdot, päivämäärät ja varmennuksen tila.                                                                              |
| Intel                    | Erillinen allekirjoitettu syöte tarjoaa sijoitukset, luettelon ajantasaisuuden ja luettelon muutokset. Radar-sivu linkittää Inteliin, kun välimuisti on käytettävissä.                          |
| CLI                      | Komennot `omniroute radar status` ja `omniroute radar sync` käyttävät paikallista APIa.                                                                                                         |

---

## Julkisten ilmoitusten lukija

Yleinen ilmoitusten lukija on erillinen Radar-ominaisuuslipusta. Koontinäytön Home ja
Changelog-näkymä hakevat repositorion julkisen `news.json`-tiedoston tavallisella `GET`-pyynnöllä
osoitteessa `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Ne eivät lähetä Radar-asetusta,
kehotetta, palveluntarjoajan määrityksiä, käyttötietuetta tai paikallista piilotustilaa.

`news.json` käyttää `parseNewsPayload()`-funktion toteuttamaa suljettua v2-skeemaa:

- `schemaVersion: 2` ja rajattu `items[]`-kokoelma;
- vakaat ja yksilölliset ilmoitusten `id`-arvot;
- eksplisiittiset `active`- ja ISO-muotoiset `publishedAt`-kentät;
- vaadittu englanninkielinen teksti ja valinnainen lokalisoitu teksti;
- valinnaiset tunnistetiedottomat HTTPS-linkit ja sallittujen luettelossa oleva kuvake;
- uusimman aktiivisen ilmoituksen valinta ensin, kielikohtainen varautuminen englantiin ja tunnistekohtainen paikallinen piilotus.

Jäsennin hyväksyy väliaikaisesti myös aiemman yksittäisen `{ active, title, message, ... }`-muodon,
jotta vanhemmat fork-versiot voivat siirtyä uuteen muotoon ilman rikkoutunutta Changelog-näkymää.
Virheelliset syötteet eivät aiheuta mitään toimia. Radarin julkaisutietue toimitetaan muodossa
`active: false`; sen muuttaminen muotoon `true` on erillinen yhdistämisen ja käyttöönoton jälkeinen
julkaisutoimi, eikä se muuta asetusta `RADAR_ENABLED` tai riippumatonta syötteen synkronoinnin
käyttöönottoa.

### Vakavuus ja vanheneminen (v3, valinnainen käyttöönotto)

Kun `ANNOUNCEMENT_SEVERITY_ENABLED`-ominaisuuslippu on käytössä (oletuksena poissa käytöstä),
lukija ymmärtää myös saman kanavan v3-esitysmuodon, joka julkaistaan osoitteessa
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` tiedostossa `src/shared/utils/releaseNotes.ts`).
Kun lippu on poissa käytöstä, koontinäyttö lukee vain `news.json`-tiedoston täsmälleen edellä
kuvatulla tavalla eikä koskaan pyydä v3-tiedostoa.

`parseSeverityNewsPayload()` validoi suljetun v3-skeeman:

- `schemaVersion: 3`, samat tietuekentät kuin v2:ssa sekä pakollinen `severity`-kenttä, jonka arvo on `info`, `warning` tai `critical`, ja valinnainen `expiresAt`-kenttä (ISO-muotoinen päivämäärä-aika, joka on `publishedAt`-arvoa myöhempi);
- `critical`-tietueella on oltava `expiresAt`; estävää modaalista ikkunaa ei ole, vaan kriittinen tietue näkyy korostettuna ilmoituspalkkina, jonka voi piilottaa;
- samat rajoitukset kuin v2:ssa: yksilölliset tunnisteet, tunnistetiedottomat HTTPS-linkit, sallittujen luettelossa oleva kuvake sekä pakollinen englanninkielinen teksti.

Lukusäännöt (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3-pyyntö on tunnistetiedoton `GET`-pyyntö, jolla on tavuraja (64 KiB) ja aikaraja (5 s);
- kelvollinen v3-syöte on määräävä, myös silloin kun se on tyhjä, joten v3:ssa julkaistu peruutus ei tuo v2-tietuetta takaisin; v3-tiedoston puuttuessa, ollessa liian suuri tai ollessa virheellinen käytetään varalla `news.json`-tiedostoa;
- v2 ja aiempi yksittäinen muoto säilyttävät toimintansa, ja niiden vakavuutena luetaan `info`;
- tietue on näkyvissä, kun `publishedAt <= now < expiresAt`; koontinäyttö arvioi tilanteen uudelleen seuraavana julkaisu- tai vanhenemishetkenä (`nextNewsTransitionMs()`), joten aikarajoitettu ilmoitus poistuu avoinna olevalta sivulta ilman uudelleenlatausta tai uutta pyyntöä;
- Home näyttää yhden ilmoituksen vakavuuden ja sen jälkeen päivämäärän mukaisessa järjestyksessä ohittaen piilotettujen tunnisteet (piilotus säilyy tunnistekohtaisena); Changelogin uutisvälilehti säilyttää aikajärjestyksen ja ilmoittaa kunkin tietueen vakavuuden.

V3-tiedoston on säilytettävä samat tunnisteet ja aktivointitila kuin `news.json`-tiedostossa
(Radarin tietueet säilyvät muodossa `active: false`); `tests/unit/news-feed-contract.test.ts`
varmistaa tämän.

---

<a id="flag-radar_enabled-default-off"></a>

## Lippu: `RADAR_ENABLED` (näytöt oletusarvoisesti käytössä; synkronointi otettava erikseen käyttöön)

`RADAR_ENABLED`-ominaisuuslippu näyttää Radar-näytöt oletusarvoisesti
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, luokka `policies`,
`defaultValue: "true"`). Syötteiden lataaminen edellyttää erillistä suostumusta.

**Kun lippu on nimenomaisesti poistettu käytöstä:**

- Radar-rajapinnan luku- ja kirjoituspyynnöt palauttavat vastauksen `404` ennen todennusta, mukaan lukien paikallisen tilan mallin päätepisteet.
- Radarin luettelo-, yhdistelmä-, tarjous- ja Intel-sivut hahmonnetaan kutsumalla `notFound()`. Ohjattu käyttöönotto näyttää lipun käytöstäpoistoviestin, kun se yrittää ladata palveluntarjoajaa.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) palauttaa muuttamattoman perustason — saman merkintämäärän, samat arvot ja jokaisen merkinnän tunnisteena `origin: "baseline"` — eikä koskaan lue syötevälimuistia.
- Kukin synkronointimoduuli palauttaa arvon `{ status: "disabled" }` ennen yhteydenottoa syötepalveluun.

## Tietojen synkronointi on ERILLINEN, erikseen hyväksyttävä toiminto — tietosuojalupaus

Synkronoinnin käyttöönotto tallennetaan kohteeseen `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migraatio `136_radar_cache_settings.sql`). `syncRadar()` tarkistaa lipun
ja suostumuksen ennen yhteyden ottamista syötepalveluun:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Ennen käyttöönottoa ajastin pysyy toimettomana, luettelo tarjoaa julkaisun perustason,
ja syötteiden lukijat pidättävät välimuistissa olevat tiedot ja metatiedot.

Kun lippu ja käyttöönotto ovat käytössä, palvelinpuolen synkronointi lataa julkaistut Radar-syötteet
HTTPS:n kautta. Luettelopyyntö käyttää otsaketta `x-omniroute-radar-schema: 2`. Omien palvelinten ylläpitäjät voivat
julkaista erikseen allekirjoitetun v1-artefaktin asiakkaille, jotka jättävät skeemaotsakkeen pois.

Syötepalvelu näkee lähde-IP-osoitteen. Jos valtuutat [Star-lukituksen](#star-unlock),
OmniRoute lähettää GitHub-tunnuksen Radarille vain tähden tarkistamista varten. Se lähettää
tallennetun passin, joka sisältää GitHub-käyttäjätunnuksesi ja kirjautumistunnuksesi, jokaisen luettelo-,
kampanja-, tarjous- tai Intel-synkronoinnin yhteydessä. Terveystila- ja suosittelupyynnöt eivät sisällä passia.

Radar-synkronointi ei koskaan lähetä kehotteita, vastauksia, keskusteluja, palveluntarjoajien tunnistetietoja,
malliliikennettä, käytettävyysaikaa, viivettä tai paikallisen palveluntarjoajan määrityksiä. OmniRoute tarkistaa
jokaisen syötevastauksen ennen sen hyötykuorman tallentamista välimuistiin. Katso [tietoturvamalli](#security-model).

Ajastin tarkistaa luettelon, vanhat tarjoukset ja Intelin noin kerran päivässä. Näiden
syötteiden kohdalla vastaava versio voi uusia kohteen `fetchedAt` korvaamatta välimuistissa olevaa hyötykuormaa.
Suositteluilla ja kampanjoilla on kuuden tunnin tuoreusikkunat. Suosittelut voidaan myös päivittää lukemisen yhteydessä.
Synkronoinnin poistaminen käytöstä tyhjentää allekirjoitetut syötevälimuistit, star-passin ja GitHub-tunnuksen.
Paikalliset mallin ohitukset säilytetään.

---

## Käyttöönottoa edeltävät käyttöoikeus- ja turvallisuussäännöt

Passiivinen koontinäyttö näyttää synkronoinnin käyttöoikeus- ja tietosuojasäännöt ennen käyttöönotto-painiketta. Katso [Tähden avaus](#star-unlock) syötepalvelimen käyttöoikeussäännöt. Päättymispäivän sisältävät tarjoukset vanhenevat syötteessä ilmoitettuna ajankohtana.

---

## Aktivointi alusta loppuun ja ohjattu määritys

1. Avaa `/dashboard/radar` ja valitse **Pidä luettelo ajan tasalla** tai hyväksy
   reaaliaikaiset päivitykset osoitteessa `/dashboard/free-tiers`. Molemmat toiminnot tallentavat suostumuksen kutsulla
   `POST /api/radar/settings` ja arvolla `{ optIn: true }`.
2. Anna sivun synkronoida luettelo tai valitse **Synkronoi nyt** ja vahvista näytetty
   versio ja noutoaika. Todennettu `GET /api/radar/status` näyttää käyttöönottosuostumuksen
   ja kunkin syötteen välimuistin tilan. `POST /api/radar/sync-all` voi päivittää kaikki syötteet.
3. Avaa `/dashboard/radar/setup?provider=<provider>` ja noudata palveluntarjoajan
   määritysopasta. Tallenna yhteytesi Providers-koontinäytössä, palaa Radariin ja valitse
   **Testaa yhteys**.
4. Avaa `/dashboard/radar/combos`, kun yhteensopivat palveluntarjoajayhteydet ovat aktiivisia.
   Tarkista ehdotettu perhe ja luo yhdistelmä.
5. Lataa Radar ja määrityssivu uudelleen varmistaaksesi, että käyttöönottosuostumus,
   välimuistissa oleva luettelo ja palveluntarjoajan yhteys säilyvät.

## Yksityinen ylläpitopaneelin linkki

`RADAR_ADMIN_URL` lisää valinnaisesti **Radar Admin ↗** -linkin heti käyttäjälle näkyvän
Radar-kohteen jälkeen Kustannukset-sivupalkkiosioon. Sillä ei ole tarkoituksella oletusarvoa:
kun muuttujaa ei ole asetettu tai se on virheellinen, staattisessa sivupalkissa,
komentovalikossa ja sivupalkin mukautusnäytössä ei ole ylläpitokohdetta eikä yksityistä URL-osoitetta.

Arvo ratkaistaan palvelinpuolella ja välitetään hallintotodennettua
`GET /api/settings` -vastausta käyttäen vain todennetulle hallintapaneeli-istunnolle tai
luotetulle loopback-omistajalle paikallisen kirjautumattoman käyttöönoton aikana. CLI-, sisäisen
palvelun ja manage-scope-API-avaimen todennukset eivät saa sitä. Selain validoi vastauksen
uudelleen ennen ulkoisen linkin luomista, joka avataan asetuksella `noopener noreferrer`.

Käytä tunnistetiedotonta HTTPS-tunnelin tai tailnet-verkon URL-osoitetta. Pelkkä HTTP hyväksytään
vain loopback-osoitteeseen muodostetulle SSH-välitykselle, kuten `http://127.0.0.1:9351`;
muut skeemat, upotetut tunnistetiedot, virheelliset URL-osoitteet ja etäkäyttöön tarkoitetut HTTP-kohteet
estetään turvallisesti, jolloin navigointi pysyy passiivisena.

---

## Turvallisuusmalli

### Ed25519-allekirjoitus tarkan tavun yli

Syötteen hyötykuorma on allekirjoitettu Ed25519:llä. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) vahvistaa allekirjoituksen** tarkat vastaustavut** vastaanotettu langan — kautta, hyötykuormaa ei koskaan sarjoiteta uudelleen ennen varmennusta, joten tavuittain tapahtuva uudelleenkoodaus ei voi hiljaa mitätöidä tai ohittaa allekirjoituksen tarkistusta. Vahvistusvirhe (`invalid_signature`) keskeyttää synkronoinnin ennen kuin hyötykuorma jäsennetään tai tallennetaan välimuistiin.

### Kiinnitetty julkisen avaimen + kierto

Vahvistavat julkiset avaimet on kiinnitetty `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Tänään allekirjoittava avain tulee ensin, ja sen jälkeen on jo kiinnitetty offline-varaavain, joten kierto ei odota asiakkaan julkaisua. Syöte tarkistaa, milloin mikä tahansa kiinnitetty avain hyväksyy allekirjoituksensa. Kierrettäessä uusi allekirjoitusavain siirtyy eteen ja vanha pysyy, kunnes jokainen välimuistissa oleva syöte on allekirjoitettu uudelleen. `RADAR_FEED_PUBKEY` korvaa koko taulukon, joten haarukka ei peri varaavainta.

### Haarukkaystävälliset env ohitukset

Kahden env-varsin avulla haarukat ja itseisännöitsijät voivat osoittaa asiakkaan omaan syötteeseensä oletusarvoisen OmniRoute palvelun sijaan — Katso alla olevaa [artikkelia Syötteen isännöiminen itse](#how-to-self-host-a-feed) :

| Var                 | Tarkoitus                                                                                                                   |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Ohittaa syöttöpohjan URL (oletusarvo `https://radar.omniroute.online`).                                                     |
| `RADAR_FEED_PUBKEY` | Ohittaa kiinnitetyn julkisen avaimen (base64-DER SPKI tai PEM) ja korvaa sisäänrakennetun taulukon tällä yhdellä avaimella. |

### Versio kerros

`syncRadar()` vertaa ladatun luettelon allekirjoitettua `version` tä välimuistiin tallennettuun versioon. `compareVersions()` lukee `YYYY.MM.DD.n` n numeerisen komponentin kerrallaan. Uudempi versio korvaa välimuistin. Vanhempi tai vastaava versio palauttaa `{ status: "stale" }` ja välimuistissa oleva hyötykuorma säilyy. Tämä estää vaarantunutta tai väärin määritettyä syötteen päätepistettä siirtämästä asiakasta takaisin vanhempaan hyötykuormaan. Sama versio, joka tarjoillaan samalla tasolla, uudistaa edelleen `fetchedAt`.

Kaksi yhteensopivuustapausta korvaa välimuistin kerroksessa tai sen alapuolella:

- `community` -luettelona käytetty luettelo korvaa välimuistissa olevan `live` -luettelon, vaikka sen versio olisi vanhempi.
- Skema v2 -luettelo korvaa välimuistissa olevan skeeman v1 -luettelon samalla versiolla ja palvelutasolla.

### Kaksi päivämäärää ja miksi molemmat säilytetään

Välimuistissa oleva syöte sisältää kaksi erilaista päivämäärää, ja niiden sekoittaminen on molempien säilyttämisen tarkoitus:

| Ala           | Tulee                          | Vastaukset                                     |
| ------------- | ------------------------------ | ---------------------------------------------- |
| `generatedAt` | allekirjoitettu syötteen runko | kuinka vanha** tiedot** on                     |
| `fetchedAt`   | tämän asennuksen kello         | kun tämä asennus viimeksi vahvisti välimuistin |

Minuuttia sitten haettu syöte voi sisältää viikkoja vanhoja lukuja, joten `fetchedAt` ei yksin voi kertoa käyttäjälle, onko peittokuva tuoreempi kuin perusviiva, jolla se istuu. Molemmat säilyvät muodossa `radar_feed_cache`, palauttavat `getRadarCatalog().meta` n ja raportoivat erikseen `GET /api/radar/status`:llä. Välimuistiin tallennettu rivi ennen `generated_at` -sarakkeen olemassaoloa (siirto 163) lukee takaisin, koska `null` — unknown jää tuntemattomaksi sen sijaan, että lainattaisiin hakuaikaa. `radar_referrals_cache` on säilyttänyt oman `generated_at` muuttoliikkeestä 142 lähtien.

Yllä oleva versio kerros vertaa `version`, ei kumpaakaan päivämäärää.

Kojelaudassa näkyy `Last fetched`. Tarjoukset ja Intelin välimuistit tallentavat vain `fetchedAt`, joten niiden `GET /api/radar/status` merkinnät jättävät `generatedAt` pois.

### Kaavion validointi

Ladatut tavut jäsennetään ja tarkistetaan `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, Zod -skeema) vastaan** jälkeen** allekirjoituksen vahvistus. Kaavion yhteensopimattomuus palauttaa `{ status: "invalid_schema" }` ja välimuisti jätetään koskemattomaksi. Välimuistissa oleva hyötykuorma tarkistetaan puolustautumiskykyisesti uudelleen jokaisella lukukerralla (`getRadarCatalog()`) — vioittunut tai käsin muokattu välimuistirivi palautuu perusviivalle sen sijaan, että sitä toimitettaisiin.

### Vastauskoon yläraja (10 MB)

`syncRadar()` pakottaa a** 10 MB kovakanta** syötevastaustekstissä — allekirjoitettu syöte on KB:n mittakaavassa oleva JSON -asiakirja, joten kaikki tämän jälkeen viittaavat väärin määritettyyn tai vihamieliseen `RADAR_FEED_URL` (tai ylävirran palvelevaan roskaan), ei lailliseen luetteloon. Täytäntöönpano on kaksitasoista:

1. `Content-Length` preflight -tarkistus ohittaa rungon lukemisen kokonaan, kun otsikko ilmoittaa jo arvon ylärajan yli.
2. Runkoa luettaessa suoritettava kokonaistarkistus pakottaa ylärajan myös silloin, kun `Content-Length` puuttuu tai aliarvioi todellisen — koon, eikä otsikkoon koskaan luoteta sellaisenaan. Kerättyjen osien ketjuttaminen säilyttää tarkat tavut, joita tarvitaan Ed25519-allekirjoituksen tarkistukseen jälkeenpäin.

Korkin ylittäminen palauttaa `{ status: "too_large" }` ja jättää välimuistin koskemattomaksi, noudattaen samaa tuhoamatonta mallia kuin kaikki muut synkronointivirheet (`invalid_signature`, `invalid_schema`, `stale`).

---

## Isännöinti- ja rehusopimus

Virallinen tutka-isäntä on staattinen sivusto. Se julkaisee allekirjoitettuja JSON tiedostoja eikä tee pyyntökohtaisia päätöksiä niiden sisällöstä. OmniRoute tarkistaa Ed25519-allekirjoituksen tarkan vastaustavun yli ennen kuin se jäsentää tai tallentaa syötteen välimuistiin. Katso [Suojausmalli](#security-model).

Syötteen isäntä vastaa näihin pyyntöihin. Vain luettelo vaaditaan.

| Pyytää                      | Mitä OmniRoute lukee                                                |
| --------------------------- | ------------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Allekirjoitettu ilmainen malliluettelo.                             |
| `GET /v1/referrals/latest`  | Allekirjoitettu viittauslinkkien syöte.                             |
| `GET /v1/promotions/latest` | Allekirjoitettu tarjoussyöte.                                       |
| `GET /v1/offers/latest`     | Allekirjoitettu perintö tarjoaa syötteen.                           |
| `GET /v1/intel/latest`      | Allekirjoitettu Intel-syöte.                                        |
| `GET /health`               | Tähtiportin tila `starGate`. Tätä vastausta ei ole allekirjoitettu. |

Sopimuksessa käytetään kolmea otsikkoa.

| Otsikko                      | Suunta         | Sopimus                                                                                                  |
| ---------------------------- | -------------- | -------------------------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Vastaus        | Base64 Ed25519 -allekirjoitus tarkalle runkotavulle jokaisessa allekirjoitetussa syötteessä.             |
| `x-omniroute-feed-tier`      | Vastaus        | Yhteensopivuusmerkki. Katso [Tasot](#tiers-community-and-live).                                          |
| `x-omniroute-radar-schema`   | Luettelopyyntö | OmniRoute lähettää `2`. Virallinen isäntä palvelee samaa skeema v2 -tiedostoa sen kanssa tai ilman sitä. |

### Versiot ja julkaisunopeus

Virallinen kustantaja saa luettelon `version` julkaisun UTC minuutista. Muoto on `YYYY.MM.DD.n`, jossa `n` on 100 plus keskiyön UTC stä kuluneet minuutit . Myöhempi minuutti antaa korkeamman version, joten jokainen julkaisu läpäisee [versiokerroksen,](#version-floor) vaikka luettelotiedot eivät olisi muuttuneet. Virallinen isäntä julkaisee vähintään kerran päivässä.

Osallistumisen jälkeen OmniRoute tarkistaa välimuistiensa iän tunnin välein. Se lataa luettelon, vanhat tarjoukset ja Intelin uudelleen 24 tunnin kuluttua. Suosituksissa ja promootioissa on kuuden tunnin ikkuna.

### Lisäysluettelokentät

`totals.rowSum`, `totals.socialGatedTokensPerMonth` ja `priceReference` ovat valinnaisia lisäyksiä luetteloon. Jos jokin niistä epäonnistuu validoinnissa, asiakas käsittelee sitä poissaolevana ja hyväksyy syötteen silti. `priceReference` on objekti, jossa on kaksi positiivista numeroa, `yearlyUsd` ja `lifetimeUsd`, sekä `checkedAt` päivämäärä `YYYY-MM-DD` -muodossa.

### Rivit porteilla

Virallinen julkaisija antaa luettelorivin, jossa luetellaan `gates` `budget.kind` :stä `rate_only`, joka ei sisällä kuukausittaista jakoa. Kun aidattu kiintiö tunnetaan, rivillä on se erikseen muodossa `gatedTokensPerMonth`, valinnaisella `gatedPoolId` llä. OmniRoute käyttää tätä määrää vain, kun rivillä on muu portti kuin `new-accounts-only`.

---

## Tasot: `community` ja `live`

Staattinen isäntä julkaisee yhden allekirjoitetun tiedoston syötettä kohden. Jokainen asiakas, joka voi hakea syötteen, saa saman sisällön. Taso on yhteensopivuustarra. Isäntä lähettää `community` luettelon ja viittausten kanssa ja `live` promootioiden, vanhojen tarjousten ja Intelin kanssa. Luettelokaavio hyväksyy edelleen molemmat arvot.

Kun tähtien valvonta on aktiivinen, tähtiportilla syötetyn syötteen pyyntö vaatii kelvollisen passin. Jos palvelu hylkää pyynnön kelvollisen passin puuttumisen vuoksi, synkronointi voi palauttaa `star_required` ja säilyttää olemassa olevan välimuistin.

### Miten OmniRoute lukee tarjotun tason

Toimitettu taso tulee `x-omniroute-feed-tier` -vastausotsikosta. Virallisella isännällä allekirjoitetussa luettelon rungossa lukee `live` ja otsikossa `community`. OmniRoute luottaa otsikkoon.

Luettelolle ja viittauksille `parseServedTierHeader()` hyväksyy `community` tai `live`. Jos otsikko puuttuu tai se on virheellinen, luettelonlukija käyttää allekirjoitetun rungon `tier` kenttää ja viittaustenlukija käyttää `community`. OmniRoute tallentaa ratkaistun arvon välimuistiin ja näyttää sen kojelaudassa.

Mainoskampanjat edellyttävät `live` otsikossa ja palauttavat `wrong_tier` minkä tahansa muun arvon kohdalla. Vanhat tarjoukset ja Intel eivät lue otsikkoa. He tallentavat `live` hyväksyessään allekirjoitetun syötteen.

---

## Tähden avulla avaus

Syötteen `GET /health` ilmoittaa `starGate`-kohteen, jossa on `mode` (`off` tai `enforce`) ja
`enforceAfter` (aikaleima tai `null`). Portti on tällä hetkellä tilassa `off`. Käyttöoikeus
muuttuu vasta, kun syötepalvelin asettaa `mode`-arvoksi `enforce` ja mahdollinen
`enforceAfter`-aikaleima on saavutettu. Kun `enforceAfter` on `null`, valvonta alkaa heti.

Kun valvonta alkaa, reaaliaikaiset luettelopäivitykset, kampanjat, tarjoukset ja Intel
edellyttävät tähteä [OmniRoute GitHub -repositoriossa](https://github.com/cheaper-inference/OmniRoute).
Julkiset sivut, luettelon kokonaistiedot ja menetelmät, suosittelut sekä syötteen kunto ovat
käytettävissä ilman tähteä. Julkaisuluettelo on myös edelleen käytettävissä. Reititys,
`/v1/models` ja `auto` käyttävät julkaisuluetteloa.

### Valtuuta ja vahvista

1. Valitse **Unlock with GitHub** Radarin tai Free Tiersin hallintapaneelissa, kun
   avauskortti tulee näkyviin. Suorita terminaalissa `omniroute radar star`.
2. Syötä näytetty koodi osoitteessa [github.com/login/device](https://github.com/login/device)
   ja valtuuta laite. GitHubin laitevaltuutuspyyntö ei pyydä OAuth-oikeusalueita.
3. OmniRoute lähettää tunnuksen Radarin syötepalvelimelle. Radar tarkistaa tähtesi ja
   palauttaa allekirjoitetun pääsylipun. Hallintapaneeli yrittää synkronointia uudelleen,
   kun tarkistus onnistuu ja synkronointi on käytössä. Jos Radar ei löydä tähteä, lisää
   repositorio tähdellä ja valitse **Check again** tai käytä komentoa `--recheck`
   tallennetun tunnuksen uudelleenkäyttöön.

OmniRoute kutsuu osoitetta `POST https://github.com/login/device/code` pyytääkseen koodin ja
osoitetta `POST https://github.com/login/oauth/access_token` tunnuksen hakemista varten.
Radar käsittelee repositorion tähden tarkistuksen syötepalvelimellaan. Synkronoinnin aikana
OmniRoute yrittää uusia pääsylipun, kun sen vanheneminen on lähellä tai kun syöte ilmoittaa
sen vanhentuneen.

### Tallennus ja poistaminen

OmniRoute tallentaa pääsylipun, GitHub-tunnuksen, kirjautumistunnuksen ja pääsylipun
vanhenemisajan paikalliseen SQLite-tauluun `radar_settings`. Se salaa pääsylipun ja
tunnuksen levossa, kun `STORAGE_ENCRYPTION_KEY` on määritetty. Ilman kyseistä avainta se
tallentaa ne selväkielisinä. Syötepalvelin ei säilytä tunnusta tai pääsylippua.

Voit poistaa valtuutuksen suorittamalla komennon `omniroute radar star --forget` tai
lähettämällä todennetun `DELETE /api/radar/star` -pyynnön hallintapaneeliin. Molemmat
tyhjentävät tallennetun pääsylipun ja tunnuksen sekä kirjautumistunnuksen ja pääsylipun
vanhenemisajan. Myös Radarin synkronoinnin poistaminen käytöstä tyhjentää ne.

### CLI-asetukset

| Asetus      | Toiminta                                                                        |
| ----------- | ------------------------------------------------------------------------------- |
| `--status`  | Näyttää nykyisen avaustilan.                                                    |
| `--forget`  | Tyhjentää paikallisen valtuutuksen.                                             |
| `--recheck` | Vahvistaa tähden uudelleen tallennetulla tunnuksella.                           |
| `--json`    | Kirjoittaa tuloksen JSON-muodossa. Lähettää laitekehotteen stderr-tulosteeseen. |

Käytä yhtä asetuksista `--status`, `--forget` tai `--recheck` kussakin kutsussa.
`--json` voidaan yhdistää mihin tahansa niistä.

### Paikallisen hallintapaneelin reitit

Nämä reitit edellyttävät todennusta ja käytössä olevaa `RADAR_ENABLED`-lippua.

| Menetelmä | Reitti                    | Toiminta                                                    |
| --------- | ------------------------- | ----------------------------------------------------------- |
| `POST`    | `/api/radar/star/start`   | Aloittaa laitteen valtuutuksen ja palauttaa käyttäjäkoodin. |
| `POST`    | `/api/radar/star/poll`    | Hakee valtuutuksen tilan ja vahvistaa tähden.               |
| `POST`    | `/api/radar/star/recheck` | Vahvistaa tähden tallennetulla tunnuksella.                 |
| `DELETE`  | `/api/radar/star`         | Tyhjentää tallennetun valtuutuksen.                         |

---

## Lukuhetken peittokerroksen yhdistämissäännöt

`applyFeed()` (`src/lib/radar/applyFeed.ts`) yhdistää välimuistissa olevan syötteen
**staattisen perustason päälle** lukuhetkellä `getRadarCatalog()`-funktion sisällä. Perustason taulukkoa
(`FREE_MODEL_BUDGETS`) ei koskaan muuteta — jokaisella kutsulla lasketaan uusi `MergedEntry[]`.

Neljä sääntöä etuoikeusjärjestyksessä:

1. **Syöte ei koskaan korvaa paikallista ohitusta.** Kenttäkohtaisesti: jos ylläpitäjä on mukauttanut merkinnän kenttää (`localOverrides`-kartta, jonka avaimena on `provider:modelId`), syötteen kyseisen kentän arvo ohitetaan — ylläpitäjän arvo voittaa.
2. **`enabled: false` poistaa merkinnän käytöstä alkuperätiedon kanssa.** Merkintä, joka poistaa merkinnän käytöstä, asettaa yhdistetyn tuloksen arvoiksi `enabled: false` ja `disabledBy: "radar"`, jotta käyttöliittymä voi selittää _miksi_ merkintä muuttui käytettävissä olevasta käytöstä poistetuksi.
3. **Syötteessä olematon käyttäjän lisäämä merkintä säilyy muuttumattomana.** Merkinnät, jotka ovat olemassa vain perustasolla (tai jotka on lisätty paikallisesti) ja joilla ei ole vastaavaa syötemerkintää, välitetään eteenpäin muuttamattomina.
4. **Poistomerkinnällä varustettua merkintää ei koskaan palauteta.** Jos ylläpitäjä on nimenomaisesti poistanut merkinnän (`tombstones`-joukko), syötteen kyseisen `provider:modelId`-tunnisteen lisääminen uudelleen myöhemmässä versiossa ei tuo sitä takaisin.

Muokattavat kentät ja poistomerkinnät tallennetaan kohteeseen
`radar_local_model_state` (migraatio `153_radar_local_model_state.sql`). Julkinen tietokantasovitin
(`src/lib/db/radar.ts`) muuntaa nämä rivit `localOverrides`-kartaksi ja `tombstones`-joukoksi, joita `applyFeed()` käyttää; tuotannon `getRadarCatalog()` lataa kyseisen tilan, kun ominaisuuslippu-, välimuisti- ja skeemavartioinnit on läpäisty. Vain `displayName` ja `enabled` ovat ylläpitäjän muokattavissa. Palveluntarjoajan/mallin identiteettiä, syötteen alkuperätietoja, kiintiötä, ominaisuuksia, käyttöehtoja ja määritystietoja ei voi kirjoittaa tämän rajapinnan kautta.

Koontinäyttö tarjoaa neljä paikallista toimintoa:

- **Muokkaa** muuttaa paikallista näyttönimeä ja käyttöön otettua tilaa.
- **Palauta paikalliset muutokset** tyhjentää molemmat muokattavat kentät muuttamatta poistomerkintää.
- **Piilota** luo poistomerkinnän, joten myöhemmät syötepäivitykset eivät voi luoda riviä uudelleen.
- **Palauta** poistaa poistomerkinnän; erikseen tallennettu ohitus säilyy voimassa.

Syötteen `enabled: false` on edelleen turvallisuuteen liittyvä poikkeus: se voittaa vanhentuneen paikallisen
`enabled: true` -arvon, pitää yhdistetyn merkinnän poissa käytöstä ja tallentaa arvon `disabledBy: "radar"`.

Luettelon julkaisuissa käytetään arvoa `schemaVersion: 2`. `contextWindow` sekä kukin arvoista `tools`, `vision` ja
`thinking` ovat toisistaan riippumattomasti tyyppiä `number | null` / `boolean | null`: `null` tarkoittaa tuntematonta, kun taas
`false` tarkoittaa, että D16:n vahvistama virallinen palveluntarjoajan lähde ilmoittaa nimenomaisesti ominaisuuden puuttuvan.
Sisäisiä OmniRoute-rekisterin/mallimäärityksen lippuja ei koskaan siirretä suoraan syötetiedoiksi. Asiakas hyväksyy edelleen v1-tilannevedokset; koska vanha muodostin käytti arvoa `false` puuttumisen paikanpitäjänä, v1:n `false` normalisoidaan tuntemattomaksi, kun taas v1:n `true` säilyy tosiasiatietona. Tuntemattomat skeemaversiot suljetaan turvallisesti, ja viimeisin kelvollinen välimuisti säilyy käytettävissä. Jokaisella v2-mallilla, jolla on muu kuin null-arvoinen konteksti tai ominaisuus, on oltava tunnistetiedot vaatimaton HTTPS-osoitteiden joukko `metadataEvidenceUrls[]`; muussa tapauksessa skeeman validointi epäonnistuu eikä välimuistia korvata. Luettelotaulukko näyttää kaikki kolme tilaa merkinnöillä `✓`, `✕` ja `?`.

### Ohjatut yhdistelmät ja MCP-käyttöoikeus

Vahvistetut `familyId`-arvot säilyvät lukuhetken peittokerroksessa ja ohjaavat puhdasta
`buildRadarComboSuggestions()`-moduulia (`src/lib/radar/comboSuggestions.ts`). Perhettä ehdotetaan
vain, kun vähintään kahdella eri palveluntarjoajalla on aktiiviset yhteydet ja ne tarjoavat täsmälleen kuratoidun mallin
tunnisteen. Käytöstä poistetut mallit, passiiviset palveluntarjoajat, puuttuvat mallitunnisteet, yksittäisen palveluntarjoajan perheet ja moniselitteiset aliaksen/etuliitteen vastaavuudet suljetaan turvallisesti. Ehdotuksissa käytetään nykyistä `priority`-strategiaa, jossa suurin toistuva kuukausibudjetti asetetaan ensin; käyttöliittymä luo ne vain osoitteen `POST /api/combos` kautta.

Ohjattu käyttöliittymä sijaitsee osoitteessa `/dashboard/radar/combos`. Se lukee vain paikallisia
`GET /api/radar/catalog`- ja `GET /api/combos/builder/options`-päätepisteitä. Se ei koskaan käynnistä Radar-synkronointia,
lue palveluntarjoajien tunnistetietoja tai kirjoita suoraan yhdistelmätietokantaan.

MCP-asiakkaat voivat lukea saman paikallisen projektion työkalulla `omniroute_radar_catalog` (`read:radar`). Valinnaiset
`provider`-, `familyId`- ja `enabledOnly`-suodattimet arvioidaan yhden paikallisen `GET /api/radar/catalog`-luvun jälkeen. Sen suljettu tuloste sisältää luettelon metatiedot sekä palveluntarjoajan/mallin,
näyttönimen, `familyId`-arvon, kiintiön, ominaisuudet, käyttöönottotilan, alkuperän ja `disabledBy`-arvon; määritysosoitteita,
ohjeita, yhteyksiä, sähköpostiosoitteita, avaimia ja suosittelutietoja ei koskaan palauteta. Tämä työkalu on
vain luku -tilassa eikä koskaan kutsu osoitetta `/api/radar/sync`.
Kun välimuistissa oleva syöte on asennetun luettelon julkaisua vanhempi, `meta.olderThanRelease` on `true` ja
työkalu palauttaa asennetun luettelon mallit paikalliset ohitukset ja poistomerkinnät sovellettuina.

### Alkuperämerkinnät

Jokaisella yhdistetyllä merkinnällä on `origin`-kenttä, jonka käyttöliittymä näyttää tunnisteena:

- `"baseline"` — muuttamaton staattisesta julkaistusta luettelosta.
- `"radar"` — yksi tai useampi kenttä päivitettiin syötteestä.
- `"local"` — ylläpitäjällä on vähintään yksi paikallinen ohitus tälle merkinnälle (paikalliset
  ohitukset voittavat aina syötteen säännön 1 mukaisesti riippumatta siitä, mitä syöte ilmoittaa).

---

## Paikalliset rajapinnat — ei koskaan syöteproxya

Alla olevat paikalliset Radar-reitit palvelevat käyttöliittymää hakemistossa `src/app/api/radar/`:

| Reitti                                | Menetelmä | Tarkoitus                                                                                                                                         |
| ------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET       | Palauttaa yhdistetyn luettelon (`getRadarCatalog()`) paikallisesta välimuistista.                                                                 |
| `/api/radar/sync`                     | POST      | Käynnistää palvelimella toiminnon `syncRadar()` ja palauttaa tuloksena olevan tilan.                                                              |
| `/api/radar/settings`                 | GET       | Palauttaa arvon `{ optIn }`.                                                                                                                      |
| `/api/radar/settings`                 | POST      | Asettaa osallistumisen arvosta `{ optIn: boolean }`.                                                                                              |
| `/api/radar/referrals`                | GET       | Palauttaa arvot `{ fixed, campaigns, tier }` paikallisesta välimuistista — katso alla oleva kohta [Viittauslinkit](#referral-links-free-credits). |
| `/api/radar/promotions`               | GET       | Palauttaa arvot `{ promotions, meta }` paikallisesta kampanjoiden välimuistista.                                                                  |
| `/api/radar/promotions/sync`          | POST      | Suorittaa palvelimella toiminnon `syncRadarPromotions()`, kun käyttäjä on ilmoittautunut mukaan.                                                  |
| `/api/radar/promotions/{id}/feedback` | POST      | Lähettää anonyymin `works`- tai `ended`-äänestyksen, kun käyttäjä on ilmoittautunut Radar-synkronointiin.                                         |
| `/api/radar/offers`                   | GET       | Palauttaa vanhasta tarjousten välimuistista aktiiviset merkinnät.                                                                                 |
| `/api/radar/offers/sync`              | POST      | Suorittaa palvelimella toiminnon `syncRadarOffers()`, kun käyttäjä on ilmoittautunut mukaan.                                                      |
| `/api/radar/intel`                    | GET       | Palauttaa varmennetut paikalliset tiedot ja niiden välimuistin metatiedot.                                                                        |
| `/api/radar/intel/sync`               | POST      | Käynnistää palvelimella toiminnon `syncRadarIntel()`, kun käyttäjä on ilmoittautunut mukaan.                                                      |
| `/api/radar/status`                   | GET       | Palauttaa luettelon, viittausten, tarjousten ja tietojen vain luku -muotoisen paikallisten asetusten/välimuistin tilan ilman salaisuuksia.        |
| `/api/radar/sync-all`                 | POST      | Suorittaa palvelimella luettelon, viittausten, vanhojen tarjousten, kampanjoiden ja tietojen synkronoinnin. Palauttaa kunkin syötteen tilan.      |
| `/api/radar/local-model-state`        | GET       | Luettelee muokkauksen/palautuksen ohjaimia varten tallennetut ohitukset ja poistomerkinnät.                                                       |
| `/api/radar/local-model-state`        | PATCH     | Asettaa tai tyhjentää vahvistetut `displayName`/`enabled`-ohituskentät.                                                                           |
| `/api/radar/local-model-state`        | PUT       | Luo tai poistaa poistomerkinnän arvolla `{ provider, modelId, tombstoned }`.                                                                      |
| `/api/radar/local-model-state`        | DELETE    | Tyhjentää muokattavat ohituskentät ja säilyttää mahdollisen poistomerkinnän.                                                                      |

Selain keskustelee paikallisen OmniRoute-palvelimen kanssa. Syötteiden lataukset suoritetaan palvelimella tiedostoissa
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` ja
`intelSync.ts`.

Kaikki Radar-päätepisteet palauttavat arvon `404`, kun `RADAR_ENABLED` ei ole käytössä (katso
yllä oleva kohta [Lippu](#flag-radar_enabled-default-off)), ja reitittävät virhevastausten käsittelyn
funktioiden `buildErrorBody()`/`sanitizeErrorMessage()` kautta koko repositorion kattavan virheiden
puhdistussäännön mukaisesti
(`docs/security/ERROR_SANITIZATION.md`).

### Todennus

Kaikki Radar-päätepisteet edellyttävät todennusta funktion `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) kautta — hallintapaneelin istuntoevästeen tai hallinnan laajuuteen rajatun
API-avaimen avulla. Tämä on sama portti, joka suojaa muita `/api/settings/*`-reittejä. Lippu pois käytöstä
-tilanteen `404`-tarkistus suoritetaan aina **ennen** todennustarkistusta, joten asennus, jossa
`RADAR_ENABLED` ei ole käytössä, pysyy tavu tavulta identtisenä (todennuskehotetta ei näytetä vain siksi,
että saataisiin selville, ettei rajapintaa ole olemassa); kun lippu on käytössä, todentamaton pyyntö saa
vastauksen `401` ennen tietokannan lukemista tai siihen kirjoittamista.

`GET /api/free-tier/summary` palvelee hallintapaneelin käyttämää ilmaistason luetteloa.
Nykyinen Radar-peittokerros on kaikkien kutsujien käytettävissä. Julkaisuluettelo toimii
varaluettelona, kun nykyinen peittokerros ei ole käytettävissä.
Nykyiset kokonaismäärät ja `perModel` noudattavat parametrin `?excludeTosAvoid=1` asetusta. Instanssin
käyttötiedot ja jäljellä olevat tunnukset ovat käytettävissä vain todennetuille käyttäjille.

- `source` antaa luettelon `kind`-arvon (`release` tai `radar`), `version`-arvon,
  `generatedAt`-arvon ja `servedAt`-arvon UTC-aikana. Julkaisussa `version` on `null` ja
  `generatedAt` on julkaisuluettelon kuratointipäivä.
- `realTokens` laskee kelvolliset toistuvat tokenit siten, että kukin jaettu kiintiö lasketaan kerran
  ja ToS-`avoid`-merkinnät jätetään pois. `socialGatedTokens` ilmoittaa erillisen
  sosiaalisten ehtojen takana olevan kokonaismäärän. Molemmat käyttävät tarjottua luetteloa ja
  soveltavat julkisia otsikkosääntöjä kyselysuodattimesta riippumatta.
- `rowSum` sisältää `row-sum-v1`-menetelmän, `liveTokens`-arvon, `retiredTokens`-arvon,
  `totalTokens`-arvon ja `retiredShare`-arvon. Se laskee toistuvat kiintiöt rivi riviltä,
  mukaan lukien kelvolliset päättyneet tarjoukset. `rowSumSource` yksilöi syötteen tai julkaisun laskennan.
  Puuttuva tai tukematon syötteen menetelmä käyttää julkaisulaskentaa. Asiakkaiden
  tulisi näyttää rivisumma `realTokens`-arvon rinnalla vain, kun `rowSumSource`
  vastaa `source.kind`-arvoa.
- `priceReference` on `{ yearlyUsd, lifetimeUsd, checkedAt }`, kun tarjottu Radar-syöte sisältää kelvollisen viitteen.
  Muussa tapauksessa se on `null`. `checkedAt` käyttää muotoa
  `YYYY-MM-DD`.
- Jokainen `perModel`-rivi sisältää `inRelease`-arvon, joka ilmaisee kuulumisen julkaistuun ilmaisten mallien
  luetteloon, sekä `routable`-arvon, joka ilmaisee palveluntarjoajan kuulumisen paikalliseen rekisteriin.
- `activePromotions` ilmoittaa paikallisesta promootioiden välimuistista saadut arvot `{ tokens, count, nextExpiry, asOf }`. Se on `null`, kun Radar on poistettu käytöstä tai välimuisti ei ole käytettävissä.
  Kelpoisuussäännöt on lueteltu kohdassa [Promootiot](#promotions).

### Promootioehdotuksen lähettäminen

Kerro meille palveluntarjoajan tarjouksesta käyttämällä [GitHubin Radar-promootioehdotuslomaketta](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml).
Anna palveluntarjoajan nimi, tarjous sen omalla sivustolla olevana linkkinä sekä
tarjouksen sisältö. Jos palveluntarjoajalla ei ole tarjoussivua, linkitä sen etusivulle ja kerro
tiedoissa, missä näit tarjouksen.

Lisää päättymispäivä, jos tiedät sen, sekä tieto siitä, missä näit tarjouksen, ja erillinen lähdelinkki,
jos sinulla on sellainen. Täytä molemmat vahvistukset. Palkintoa koskeva valintaruutu on valinnainen.
Viittauslinkki- ja viittausohjelman ehtoja koskevat kentät ovat molemmat valinnaisia ja julkisia.

Henkilö tarkistaa jokaisen ehdotuksen ennen minkään tarjouksen julkaisemista.

### Tarjousklubin käytäntö

1. Viesti on ehdotus, ei todiste. Tarkistamme jokaisen tarjouksen ennen sen lisäämistä luetteloon. Jos löydämme sen palveluntarjoajan omalta sivustolta, sille annetaan ”Vahvistettu”-merkki ja tarkistuspäivä. Jos emme löydä sitä sieltä, se voidaan silti lisätä luetteloon merkittynä vahvistamattomaksi.
2. Mitä hyväksytään: rekisteröitymishyvitykset, toistuvat hyvitykset, määräaikaiset promootiot, rajoitetun ajan ilmaiset mallit, palveluntarjoajan virallisen viittausohjelman bonukset sekä itse neuvottelemamme tarjoukset.
3. Mitä ei koskaan hyväksytä: kolmannen osapuolen koodit, jaetut avaimet, lyhennetyt linkit, palveluntarjoajan verkkotunnuksen ulkopuoliset linkit, usean tilin käyttöön perustuvat kiertotavat, laskutuksen porsaanreiät, ”yhdistä lompakkosi” -tarjoukset sekä kaikki, mikä edellyttää kolmannen osapuolen ohjelmistoa. Vain oikeita tarjouksia. Ei kiertotapoja.
4. Jotkin linkit ovat viittauslinkkejä. Useimmat ovat meidän linkkejämme. Jos ehdotat tarjousta, jonka hyväksymme, ja lähetät sen mukana oman viittauslinkkisi, näytämme linkkisi kyseisen tarjouksen yhteydessä 7 päivän ajan, kunhan ohjelman ehdot sallivat julkisen julkaisemisen. Sen jälkeen tarjous palautuu meidän linkkiimme tai viralliselle sivulle. Jokaisen viittauslinkin vieressä lukee ”Viittauslinkki”, ja sen vieressä on virallinen linkki. Listaamme vain viittausohjelmia, joiden ehdot sallivat julkisen julkaisemisen.
5. Promootiot eivät muuta ilmaisten tokenien määriämme. Kun promootio on aktiivinen, se näytetään virallisen määrän päällä erikseen merkittynä lisänä ja poistetaan promootion päättyessä. Tähän lisään lasketaan vain promootiot, joissa palveluntarjoaja ilmoittaa tokenimäärän. Dollarihyvitykset pysyvät dollareina.
6. Botit löytävät vain tarjouksia. Henkilö hyväksyy jokaisen tarjouksen yksitellen. Botti poistaa tarjouksen vain, kun se vanhenee tai kun tarkistamamme sivu on peräkkäin kahdesti poissa käytöstä.
7. Oletuksena emme säilytä ehdotuksen lähettäjän nimeä, käyttäjätunnusta tai tekstiä. Haluatko palkinnon? Valitse ehdotuslomakkeessa valintaruutu, lisää viittauslinkkisi tai tee molemmat. Ensimmäinen henkilö, joka lähettää kelvolliseksi osoittautuvan tarjouksen, saa palkinnon, kun tarjous julkaistaan. Lähettämäsi viittauslinkki pysyy tarjouksen yhteydessä 7 päivän ajan (katso kohta 4), ja saat itsellesi kaiken, mitä ohjelma maksaa sen kautta tehdyistä rekisteröitymisistä. Molemmat viittauskentät ovat julkisia muiden ongelmaraportin tietojen tavoin.
8. Kuka tahansa voi merkitä tarjouksen toimivaksi (”Toimii”) tai päättyneeksi (”Päättynyt”). Määrät näkyvät kortissa ja nollautuvat aina, kun tarkistamme tarjouksen uudelleen. Kolme tai useampi ”Päättynyt”-ääni, joita on enemmän kuin ”Toimii”-ääniä, siirtävät tarjouksen tarkistustemme etualalle ja lisäävät siihen merkinnän ”Tarkistamme asiaa”. Äänet eivät koskaan poista tarjousta. Emme tallenna tietoa äänestäjistä. Äänestä säilytetään vain sekoitettu tunniste, ja väärinkäytön estävä rajoitus säilyttää IP-osoitteesi sekoitetun muodon 10 minuutin ajan.

## Kampanjat

Avaa **Kampanjat** Radarissa nähdäksesi allekirjoitetun `GET /v1/promotions/latest`
-syötteen tarjoukset. Koontinäytön sivu on `/dashboard/radar/offers`. Se piilottaa merkinnät
niiden päättymisajan koittaessa ja näyttää aloitus- ja päättymispäivät, jos syöte sisältää ne.

Kukin kortti sisältää ehdot, mukaan lukien rajoitukset, kuten vaaditun kortin tai puhelinnumeron.
Tarjouksissa, jotka ovat saatavilla vain palveluntarjoajan työkalussa, näkyy **Vain työkalussa** -merkki.
Kortissa näkyy **Vahvistettu palveluntarjoajan sivulla** tai **Ei vahvistettu** `verified`-arvon perusteella.
Tarkistuspäivä näkyy erikseen merkinnän **Tarkistettu palveluntarjoajan sivulla** tai
**Tarkistettu manuaalisesti** jälkeen tarkistusmenetelmän mukaan.
Dollareina ilmoitetut hyvitykset näytetään dollareina.
Kun kortissa on suosittelulinkki, **Suosittelulinkki** näkyy kohdan **Rekisteröidy** vieressä.
**Virallinen sivu (ei suosittelua)** -linkki on sen vieressä.

Selain lukee `GET /api/radar/promotions` ladatakseen paikallisen välimuistin. Se voi pyytää
päivitystä osoitteella `POST /api/radar/promotions/sync`. `syncRadarPromotions()` lataa syötteen
käyttäjän suostumuksen jälkeen ja vahvistaa allekirjoituksen ennen hyötykuorman jäsentämistä ja
välimuistiin tallentamista. Tuntikohtainen ajastin päivittää kampanjoiden välimuistin, kun se on
vähintään kuusi tuntia vanha. Sama syöteversio päivittää noutoajan. Epäonnistunut päivitys jättää välimuistin käytettäväksi.

`GET /api/free-tier/summary` laskee aktiiviset kampanjat erikseen kenttään `activePromotions`.
Tarjous täyttää ehdot, jos se on alkanut, sillä on tuleva päättymispäivä, se tarjoaa API-tunnuksia
eikä sillä ole rajoituksia. Summa ottaa huomioon päivittäiset, kuukausittaiset ja kertaluonteiset
tunnusmäärät. Päivittäisissä määrissä käytetään 30 päivää. Kunkin palveluntarjoajan osalta summa
käyttää suurinta kelvollista määrää. Molemmat vahvistustilat voivat täyttää ehdot. Toistuva arvo,
`rowSum` ja `socialGatedTokens` lasketaan ilmaistason luettelosta.

## Radar Intel, tukijamerkki ja CLI

Intel on allekirjoitettu artefakti osoitteessa `GET /v1/intel/latest`. Suljettu `RadarIntelFeedSchema` hyväksyy
vain Radarin omistamat ELO-sijoitukset, jotka yksityinen kuraattori on johtanut vahvistetuista vertailuista, sekä allekirjoitetuista katalogivedoksista johdetut tosiasialliset katalogin ikä- ja lukumäärämuutokset. Menetelmä käyttää kiinteästi alkuarvoa 1000 ja arvoa K=32. Tyhjä sijoitus on kelvollinen, kun yhtäkään vertailua ei ole vahvistettu; asiakas ei muodosta sellaista itse.

`syncRadarIntel()` lataa julkisen syötteen käytön hyväksymisen jälkeen ja varmistaa tarkan
vastaustavun Ed25519:llä ennen skeeman validointia. Uudempi versio korvaa paikallisen vedoksen, ja samaa versiota käytettäessä päivitetään vain sen noutoaika. Ylävirran `404` palauttaa arvon `{ status: "unpublished" }` ja tyhjentää Intel-välimuistin. Muut HTTP-virheet säilyttävät välimuistin. Radarin pääsivu näyttää Intel-linkin, kun paikallinen tila ilmoittaa käytettävissä olevasta välimuistista. Kun `/dashboard/radar/intel` avataan suoraan, näytetään tyhjä tila, jos vedosta ei ole saatavilla.

`radar-supporter`-merkki huomioi Radarin varhaiset tukijat. Aiemmin myönnetyt merkit säilyvät tallennettuina. Radarin synkronointi ei enää myönnä merkkiä.

CLI tarjoaa komennot `omniroute radar status` ja `omniroute radar sync`. Molemmat kommunikoivat paikallisen OmniRoute-rajapinnan kanssa. `status` lukee osoitteen `GET /api/radar/status`. `sync` lähettää yhden pyynnön `POST /api/radar/sync-all` ja tulostaa kunkin syötteen tuloksen.

---

## Suosituslinkit (ilmaiset krediitit)

Radar synkronoi suosituslinkit itsenäisestä `GET /v1/referrals/latest` -syötteestä
oman aikataulunsa mukaisesti. Syöte on avoin ilman GitHub-tähteä.

```ts
// GET /v1/referrals/latest -vastauksen runko (Ed25519-allekirjoitettu, sama kiinnitetty avain kuin
// luettelosyötteessä):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministinen: referral-linkkien joukosta
                                  // laskettu max(updatedAt), joten kaksi identtistä pyyntöä tuottaa täsmälleen
                                  // samat allekirjoitetut tavut/allekirjoituksen
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure laajentaa RadarReferral-tyyppiä valinnaisilla disclosure-kentillä.
```

Runko ei sisällä `tier`-kenttää. Palvelun tarjoaman tason lähde on
`x-omniroute-feed-tier`-vastausotsake
(`referralsSync.ts::syncRadarReferrals`); puuttuva tai tunnistamaton otsake palautuu arvoon
`"community"`, joka on vähiten oikeuksia myöntävä oletus. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) validoi koko rungon. Molemmat luettelot käyttävät
`RadarReferralWithDisclosureSchema`-skeemaa, joka laajentaa `RadarReferralSchema`-skeemaa
valinnaisilla `officialUrl`-, `userBenefit`-, `projectBenefit`- ja `termsUrl`-kentillä. Jäsennin
ohittaa virheellisen valinnaisen kentän ja säilyttää merkinnän muun sisällön. Jokaisen
suosituslinkin on käytettävä HTTPS-protokollaa.

Vanha luetteloon upotettu `referrals`-kenttä `RadarFeedSchema`-skeemassa (`feedSchema.ts`)
säilytetään taaksepäin yhteensopivuutta varten jo välimuistiin tallennettujen luettelosyötteiden
kanssa, mutta `getRadarReferrals()` ei enää lue sitä — katso alla oleva [Accessor](#accessor).

### Synkronointi

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) on AINOA moduuli, joka
käsittelee suositusten verkkoliikennettä, ja sen sopimus vastaa täsmälleen
`syncRadar()`-funktion sopimusta: lippu pois käytöstä → `disabled`; käytön salliminen epätosi →
`opt_out`; lataa `${RADAR_FEED_URL}/v1/referrals/latest`
(samat `RADAR_FEED_URL`-/`RADAR_FEED_PUBKEY`-haarakohtaiset ohitukset kuin luettelossa),
varmistaa Ed25519-allekirjoituksen täsmälleen vastaustavujen yli (`verifyFeedBytes`), validoi
`RadarReferralsFeedSchema`-skeemaa vasten ja tallentaa välimuistiin
`radar_referrals_cache`-tauluun (migraatio `142_radar_referrals_cache.sql`) — kyseessä on
kokonaan erillinen taulu kuin luettelon `radar_feed_cache`. 10 Mt:n vastausrajoitus ja
`generatedAt`-alaraja hylkäävät saapuvan syötteen, jos se on vanhempi kuin välimuistissa oleva,
mikä estää vanhemman allekirjoitetun artefaktin uudelleentoiston. Sama aikaleima hyväksytään:
palvelin antaa yhteisö- ja live-suositusversioille tarkoituksella saman deterministisen
`generatedAt`-arvon, joten allekirjoitettu hyötykuorma ja tarjottu taso voivat muuttua ilman,
että taustalla oleva linkkijoukko muuttuu. Ei koskaan heitä poikkeusta — palauttaa aina tilaobjektin;
virheet eivät koskaan sisällä pinonjäljitystä
`reason`-kentässä.

Kaksi laukaisinta pitää suositusten välimuistin ajan tasalla, riippumatta luettelon omasta
24 tunnin jaksosta:

- **Synkronointi luettaessa** — käytön sallimisen jälkeen `GET /api/radar/referrals` kutsuu
  `syncRadarReferrals()`-funktiota upotetusti aina, kun välimuisti puuttuu tai on vähintään
  `REFERRALS_STALE_MS`-arvon verran vanha (6 h, `shouldSyncReferralsOnRead()`), ennen vastauksen
  tarjoamista. Näin kiinteät linkit ovat "aina ajan tasalla" heti seuraavaa hallintapaneelin
  latausta varten ilman, että tausta-ajastinta tarvitsee odottaa.
- **Ajastimen sivusynkronointi** — `radarSchedulerTick()` (`scheduler.ts`) arvioi suositusten
  vanhenemisen itsenäisesti samalla tunnittaisella ajokerralla, jota luettelo käyttää, ja kutsuu
  `syncRadarReferrals()`-funktiota tarvittaessa. Tämä suoritetaan riippumatta siitä, oliko
  luettelo kyseisellä ajokerralla päivitettävä, eikä se vaikuta `RadarTickResult`-tuloksen
  rakenteeseen (vain parhaansa mukaan suoritettava sivuvaikutus, jonka virheet ohitetaan).

### Käyttöliittymä

`src/lib/radar/index.ts` vie kaksi vain luku -käyttöliittymää. Ne palauttavat tyhjät tulokset,
kun lippu on pois käytöstä, synkronoinnilla ei ole suostumusta tai välimuisti puuttuu tai on
virheellinen.

- `getRadarReferrals()` lukee kiinteät linkit ja kampanjat `radar_referrals_cache`-välimuistista
  ja validoi ne `RadarReferralsFeedSchema`-skeemalla. `filterLiveCampaigns()` säilyttää
  kampanjat, joilla ei ole päättymispäivää, sekä ne, joiden `validUntil` on tulevaisuudessa.
  Kampanja poistuu vastauksesta päättymishetkellään.
- `getDefaultReferralFor(provider)` → kyseisen palveluntarjoajan `fixed`-suositus, jolla on
  `isDefault: true`, tai `null`. Tarkastelee vain `fixed`-luetteloa — kampanjaa ei koskaan
  käytetä palveluntarjoajan "oletuslinkkinä".

Varsinainen sääntö sille, "mikä suositus on palveluntarjoajan oletus", sijaitsee
`findDefaultReferral()`-funktiossa (`src/lib/radar/referrals.ts`), joka on pieni puhdas
funktio **ilman DB-tuontia** — sen voi turvallisesti tuoda `"use client"`-komponenttiin.
`getRadarReferrals`/`getDefaultReferralFor` (`index.ts`-tiedostossa) tuovat
`@/lib/db/radar`-moduulin ja pysyvät siksi vain palvelimella; palveluntarjoajien hallintapaneeli
tuo `referrals.ts`-tiedoston suoraan `index.ts`-tiedoston sijaan (katso alta), jotta
`better-sqlite3`-pakettia ei niputeta selaimeen.

### `GET /api/radar/referrals`

Noudattaa täsmälleen samaa porttijärjestystä kuin kaikki muutkin Radar-reitit:
`RADAR_ENABLED` pois käytöstä → `404` (tarkistetaan ensin, tavuntarkasti identtinen aiemman
toiminnan kanssa); todentamaton → `401`; muussa tapauksessa käynnistää tarvittaessa
synkronoinnin luettaessa (katso yllä), jos välimuisti on vanhentunut, ja palauttaa sitten
`200`-vastauksen muodossa `{ fixed, campaigns, tier }` — `tier` tulee suoraan (mahdollisesti juuri
päivitetystä) välimuistirivistä ja on puhtaasti informatiivinen. Ei koskaan välitä syötettä
suoraan syötepalvelimelta — reitin omassa lähdekoodissa ei ole `fetch(`-kutsua; verkkoliikenne
tapahtuu aina vain `syncRadarReferrals()`-funktion sisällä, samalla paikalliseen välimuistiin
rajoittuvalla periaatteella kuin `/api/radar/catalog`-reitissä.

### Hallintapaneelin käyttöliittymä — "Ilmaiset krediitit" -välilehti osoitteessa `/dashboard/radar`

Käyttää uudelleen nykyistä Radar-sivua
(`src/app/(dashboard)/dashboard/radar/page.tsx`) toisena välilehtenä uuden reitin sijaan —
näin reitityksen ja i18n:n pinta-ala pienenee ominaisuudessa, joka on muunnelma sivun jo
noutamista tiedoista. Kun käyttö on sallittu, välilehtipalkissa näkyvät
**Luettelo** (nykyinen taulukko) ja **Ilmaiset krediitit**:

- Kortit, joiden `requiredAction` alkaa tekstillä `Referral link · Prefer no referral?`, näyttävät
  **Suosittelulinkki**-linkin **Rekisteröidy**-linkin vieressä sekä sen rinnalla
  **Virallinen sivu (ei suosittelua)** -linkin.
  Virallinen linkki on ensisijainen, kun `userBenefit` puuttuu tai on `null`. Ohjelman ehdoilla
  on oma linkkinsä, jos sellainen on saatavilla.
- Kortit, joiden toiminto alkaa tekstillä `No referral ·`, näyttävät vain virallisen linkin. Vanhat
  kortit näyttävät aiemmat ohjeensa ja **Lunasta hyvitykset** -linkin.
- Kampanjoissa näytetään päättymispäivä, jos se on saatavilla. Linkit avautuvat uudessa välilehdessä
  määritteillä `noopener noreferrer`.

### Palveluntarjoajan otsake

Palveluntarjoajan nimi linkittää viralliselle verkkosivustolle. Kun suosittelu on saatavilla,
`ReferralDisclosure` näyttää **Suosittelulinkki**-linkin **Rekisteröidy**-linkin vieressä. Virallinen sivu
on ensisijainen toiminto. Ohjelman ehdoilla on oma linkkinsä, jos sellainen on saatavilla.

`ProviderDetailPageClient` lukee kiinteän luettelon osoitteesta `GET /api/radar/referrals`.
Radar-merkintä toimittaa otsakkeen linkit, kun sen tyyppi on `fixo`, `isDefault` on true,
`referralDisclosureOf(requiredAction)` palauttaa arvon `"referral"` ja `officialUrl` on
määritetty. Sen virallinen URL-osoite ja suosittelu ovat ensisijaisia luettelon linkkeihin nähden.

Jos mikään Radar-merkintä ei täytä ehtoja, `resolveProviderHeaderLinks()` käyttää luettelon
`website`-osoitetta ja valinnaista `referral`-kenttää. Tämä kattaa käytöstä poistetun Radarin,
synkronoinnin ilman suostumusta, tyhjän välimuistin ja palveluntarjoajan, jolla ei ole oletusarvoista
suosittelua. Vanhat sponsorilinkit käyttävät luettelon URL-osoitetta.

`ProviderSchema` tarkistaa palveluntarjoajien vakioissa olevan valinnaisen `referral`-kentän:

- `url` on HTTPS-muotoinen suosittelu-URL-osoite.
- `userBenefitKey` on avain englanninkielisen käyttöliittymän viesteissä tai `null`.
- `termsUrl` on ohjelman ehtojen pakollinen HTTPS-osoite.

---

## Syötteen isännöiminen itse

Haarukka tai oma isännöitsijä, joka haluaa hallita luetteloa täydellisesti, voi julkaista oman syötteensä koskematta asiakaskoodiin. Mikä tahansa staattinen isäntä, joka asettaa vastausotsikot polkua kohti, voi palvella sitä.

1. Rakenna JSON -luettelo, joka täyttää `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) ja `schemaVersion: 2`. Anna jokaiselle uudelle tilannekuvalle suurempi `version` kuin edelliselle. Katso [versio kerros](#version-floor).
2. Allekirjoita tarkat tiedostotavut Ed25519-avainparilla. Toimita tiedosto osoitteessa `GET /v1/catalog/latest` base64-allekirjoituksella `x-omniroute-feed-signature` -vastausotsikossa. Julkaise tiedosto ja sen allekirjoitus yhdessä, koska OmniRoute hylkää rungon, joka ei vastaa sen allekirjoitusta. Aseta myös `x-omniroute-feed-tier` arvoksi `community`. Ilman tätä otsikkoa OmniRoute käyttää allekirjoitetun rungon `tier` kenttää. OmniRoute lähettää `x-omniroute-radar-schema: 2` luettelopyynnön mukana, ja staattinen isäntä voi jättää sen huomiotta.
3. Aseta `RADAR_FEED_URL` uuteen perusavaimeen URL ja `RADAR_FEED_PUBKEY` vastaavaan julkiseen avaimeen (base64-DER SPKI tai PEM) — katso [env var -viite](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Kun tutkanäytöt ovat käytössä, valitse `POST /api/radar/settings` (`{ optIn: true }`) kautta.

Muita koodimuutoksia ei tarvita. — `verifyFeedBytes()` poimii ohituksen automaattisesti (`getFeedPublicKeys()` in `src/lib/radar/pinnedKeys.ts`), ja versiovertailu, skeeman vahvistus ja yhdistämissäännöt koskevat samalla tavalla itseisännöityä syötettä.

Viittauslinkit (katso [Viittauslinkit (ilmaiset krediitit)](#referral-links-free-credits) yllä) ovat erillinen, valinnainen artefakti: vain `/v1/catalog/latest` palveleva haarukka toimii edelleen täysin — `syncRadarReferrals()` heikkenee `{ status: "error" }` ksi `404` :n `/v1/referrals/latest` :ssä ja välimuisti pysyy tyhjänä, joten `GET /api/radar/referrals` palauttaa loput `{ fixed: [], campaigns: [], tier: null }` sivun epäonnistumisen sijaan. Jos haluat tarjota myös viittauslinkkejä, tarjoa `GET /v1/referrals/latest` satisfying `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) ja allekirjoita se samalla Ed25519-avainparilla kuin luettelosyöte.

Kampanjoissa käytetään valinnaista `GET /v1/promotions/latest` artefaktia. Tarjoa `parseRadarPromotionsFeed()` :n hyväksymä muoto `src/lib/radar/promotionsSchema.ts` ssä. Aseta `x-omniroute-feed-tier` -vastausotsikko arvoon `live` ja allekirjoita tarkat tavut samalla avaimella.

Intel on samalla tavalla valinnainen. Itsepalvelupalvelin voi palvella `GET /v1/intel/latest` käyttämällä `RadarIntelFeedSchema` :tä (`src/lib/radar/intelFeedSchema.ts`) ja allekirjoittaa tarkat tavut jaetulla Ed25519-avaimella. Tämän päätepisteen `404` tyhjentää paikallisen Intel-välimuistin.

---

## Aiheeseen liittyvät dokumentit

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — virhevastausmalli, jota
  `/api/radar/*`-reitit noudattavat.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — muuttujien `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` viite.

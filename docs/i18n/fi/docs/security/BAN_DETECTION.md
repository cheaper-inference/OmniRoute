# Account-Ban / Banned-Keyword Detection (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute etsii alkuvirran virhevastauksia signaaleille, jotka osoittavat palveluntarjoajan** tili on kuollut pysyvästi** (keskeytetty / deaktivoitu / käyttöehtojen estetty) ja, kun se osuu, siirtää kyseisen yhteyden** terminaalin `banned` tila** joten sitä ei enää valita pyyntöihin. Tämä on mitä** Asetukset → Resilience → Kielletyt avainsanat** asetuskortti määrittää ("Lisäavainsanat, jotka käynnistävät pysyvän tilikiellon havaitsemisen. Sisäänrakennetut avainsanat ovat aina voimassa.").

Tällä sivulla dokumentoidaan sisäänrakennettu luettelo, tunnistuskulku, sen laajuus, kuinka mukautettuja avainsanoja lisätään turvallisesti ja miten merkityn yhteyden palauttaminen onnistuu. Päätetila itsessään on osa joustavuusmallia — katso [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Terminal states").

**Totuuden lähde:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` ei-päätevarmennusluokalle (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) ja sitä kuluttavalle 403-haaralle.

## Sisäänrakennetut avainsanat

Nämä 7 alimerkkijonoa ovat aina voimassa (kirjainkoolla ei väliä), riippumatta mukautetusta luettelosta:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Tämä luettelo kehittyy, kun palveluntarjoajat muuttavat kieltojen sanamuotoaan. Virallinen kopio on `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; käsittele yllä olevaa lohkoa tilannekuvana.

### Ei kielto: operaattorin toiminnalliset vahvistuskehotteet

`verify your account to continue`** ennen oli** yllä olevassa luettelossa. Se ei ole kieltosignaali, ja se elää nyt `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` ssä, joka luokitellaan palautettavaksi `PROJECT_ROUTE_ERROR` ksi sen sijaan, että se päättäisi yhteyden.

Google Cloud Code / Antigravity palauttaa sen muodossa `403 VALIDATION_REQUIRED`. Se on** ohimenevä ja syttyy terveistä, täysin kiintiöisistä tileistä** — mitattuna reaaliaikaisessa käyttöönotossa (2026-09-25, `proxy_logs`): yksi Antigravity yhteys palautti 33 näistä 403:sta 10 minuutin sisällä ja pysyi `active`, kun taas sisarusyhteys, jolla oli 100 % kiintiöstään kaikissa 17 ikkunassa, kielsi pysyvästi** sinkku** yksi. Ainoa ero oli se, mikä yritys sattui palvelemaan.

Erotuksella on merkitystä, koska pääteosuma on `permanent: true` (1 vuoden cooldown, ei koskaan palautuu automaattisesti), kun taas operaattori tyhjentää varmennuskehotteen selaimessa. Ilmauksen pitäminen kieltoluettelossa teki myös `classifyProviderError` palautettavan pilvikoodin 403 haaran saavuttamattomaksi tälle sanamuodolle, koska `accountDeactivated` arvioidaan ensin — joten Gemini Code Assistille lisätty projektireitin palautus [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) ssä ja [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) ssä ei voinut koskaan toimia.

Kolme vierekkäistä,** erillinen** signaalitaulukot _eivät_ ole osa kiellettyjen avainsanojen tunnistusta:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota tyhjentynyt (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminaali `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** ei-pääte** ; Token-päivitys voi palautua.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** ei-pääte** ; operaattorin on vahvistettava tili uudelleen alkupäässä. Asuu `open-sse/services/errorClassifier.ts` ssä (kaksi muuta asuvat `accountFallback.ts` ssä). Katso yllä oleva kohta.

Huomaa: yleisiä ohimeneviä lauseita, kuten**`rate limit`** / `429` käsitellään nopeusrajoitus- / yhteys-jäähdytyspolulla ja ovat** ei** kieltosignaalit.

## Havaintovirta

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Ottelu on a** alamerkkijono, jossa kirjainkoolla ei ole merkitystä** etsi vastausta** kehon** (`isAccountDeactivated`, `accountFallback.ts`).
- A** sisäänrakennettu** avainsana lasketaan vain palveluntarjoajan omin sanoin. HTML sivu tulee välityspalvelimelta tai CDN ltä palveluntarjoajan edessä, joten se ei ole tuomio. Avainsana, jonka virhe toistuu vain lainausmerkkien välissä (`Unknown value: '...'`), ei myöskään ole yksi.** Mukautettu** avainsanoilla ei ole poikkeuksia.
- Pysyvä `banned`-pääte laukeaa kiellettyyn signaalikappaleeseen missä tahansa HTTP tilassa** paitsi 408, 429 ja 5xx** (lyhytaikainen tila, joka lainaa vain kieltolauseketta, ei ole kielto), kautta `markAccountUnavailable` → `checkFallbackError`. Mitä kapeampi**`deactivated`** otsikko on kirjoitettu rivin `chatCore.ts`-polulla**HTTP 401/403** (luokiteltu kautta `classifyProviderError` → `ACCOUNT_DEACTIVATED`), kun liitännässä ei ole ylimääräisiä API-näppäimiä ja yllä oleva asetus kytkee sen pois päältä. Kun asetus on pois päältä tai sen laajuuden ulkopuolella, polku kirjoittaa `banned` ja jättää `isActive` sellaisenaan. Huomaa, että `markAccountUnavailable()`-polku kirjoittaa _eri_ terminaalin tilan —**`expired`** — samalle `ACCOUNT_DEACTIVATED`-signaalille ( `resolveTerminalConnectionStatus` n kautta), joten sama ban voi esiintyä joko `deactivated` tai `expired` riippuen siitä, mikä polku käsitteli vastauksen. (Vanhempi koodikommentti sanoo "kun 401-runko sisältää nämä merkkijonot" —, joka aliarvioi nykyisen toiminnan.)
- `banned` yhteys jätetään valinnan ulkopuolelle kaikkialla, missä päätteiden tilat suodatetaan (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Laajuus — mitkä palveluntarjoajat tarkistetaan

**Kaikki palveluntarjoajat.** Tarkistus suoritetaan yleisessä virheenkäsittelyputkessa, että jokainen epäonnistunut ylävirran pyyntö kulkee — kautta.** ei** aidattu OAuth/subscription kaapimiin. Tuloksena oleva päätetila on per** yhteys** , ei palveluntarjoajan mukaan.

Sisäänrakennetut _merkkijonot_ on kuitenkin suunnattu subscription/OAuth palveluntarjoajille, joilla on todellinen estoriski (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). API-avaimen tarjoaja laukaisee ilmaisimen vain, jos sen virherunko sisältää kirjaimellisesti yhden alimerkkijonoista.

`autoDisableBannedScope` (`all` | `subscription`, oletus `all`) määrittää , kääntääkö haku myös `isActive=false`. `subscription` tarkoittaa kirjautumistyylisiä paikkoja (maksulliset tilaukset ja ilmaiset tilit, mukaan lukien verkkoevästeistunnot). Se tallentaa edelleen `testStatus=banned` prepaid- API-avaimille, mutta jättää ne reitityspooliin. Kestävä muotoilu on palveluntarjoaja- ja tilikohtainen ohitus; maailmanlaajuinen enum on ensimmäinen leikkaus.

Kun `autoDisableBannedAccounts` on pois käytöstä (oletus) tai sen ulkopuolella, hylätty tili säilyttää `isActive=true`. Se ei edelleenkään saa liikennettä, koska `banned` tila yksin sulkee sen pois valinnasta, ja säännöllinen valtuustietojen terveystesti ohittaa sen: läpäisevyyttä koskeva testi ei todista, että ylävirtaan on poistunut kieltäytyminen. Taustatyöt, jotka kutsuvat ylävirtaa itsestään (mallin synkronointi, mallin kuntotarkastus, kiintiön pingit ja heräämiset, hyvitysten palautus, päivittäinen sisäänkirjautuminen) ohittavat myös `banned` tilin. Tokenin päivitys, epäonnistunut yhteystesti tai uusi jäähdytys eivät korvaa päälle jätetyn tilin `banned`-tilaa.

## Mukautetut kielletyt avainsanat

Lisää tai poista avainsanoja** Asetukset → Resilience → Kielletyt avainsanat** (pysyi globaalina `customBannedSignals` asetuksena `PATCH /api/settings` kautta). He ovat** lisätty** sisäänrakennettu luettelo — ei koskaan korvaa — ja lataa uudelleen tallennuksen yhteydessä (ja käynnistyksen yhteydessä) `setCustomBannedSignals()` kautta. Jokaisen avainsanan enimmäispituus on 200 merkkiä; taulukon pituusrajaa ei ole.

**⚠ Väärin positiivinen riski — valitse tietyt lauseet.** Havaitseminen on raaka alimerkkijonoosuma koko vastauksen rungossa, ja vastaavuus on** pysyvä** (1 vuoden jäähdytys, manuaalinen palautus). Laaja avainsana voi estää täysin terveen yhteyden:

- **Huono:** `quota`, `limit`, `error`, `denied` — esiintyvät monissa ohimenevissä virheissä.
- **Hyvä:** täydet kieltolauseet, esim. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Valitse pisin yksiselitteinen lause, jonka palveluntarjoaja palauttaa todellisen kiellon yhteydessä. Jos olet epävarma, katso ensin yhteyden `lastError` ja lisää sitten tarkka sanamuoto.

## Palautetaan merkittyä yhteyttä

Terminaalin `banned` / `deactivated` tilat** ei koskaan palautuu automaattisesti** (ne jätetään pois proaktiivisen palautumisen tickistä — vain `unavailable` cooldownit toipuvat itsestään). Operaattorin on tyhjennettävä ne nimenomaisesti:

1. **Testaa yhteys uudelleen** — kojelautaan** Testata** toiminta (`POST /api/providers/{id}/test`); onnistunut koetin palauttaa `testStatus` arvoon `active` ja tyhjentää virhekentät.
2. **Todenna / muokkaa valtuustietoja uudelleen** — OAuth-palveluntarjoajille, kirjaudu sisään uudelleen; API-avaimen tarjoajat: tallenna uusi avain. Palveluntarjoaja create/import-reitit asettaa `isActive = true`. Pelkkä tunnuksen päivitys ei tyhjennä tiliä, joka oli jätetty päälle.
3. **Ota yhteys uudelleen käyttöön** — jos automaattinen poistaminen käytöstä aseta `isActive = false` (laajuus `all` tai `subscription` OAuth/cookie/session-yhteydelle), kytke se takaisin päälle tilin korjaamisen jälkeen. Jos tili jätettiin päälle, kytke se pois päältä ja uudelleen päälle. Joka tapauksessa seuraava määräaikaistunnistetesti voi tyhjentää tilan, paitsi Kimi Coding -tileillä, joiden kieltäytymistä mikään yhteystesti ei tyhjennä.

Ei ole erillistä "tyhjennä kieltomerkki" -painiketta. — palautus testataan uudelleen, todennetaan uudelleen tai otetaan uudelleen käyttöön, mikä vastaa [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) :n yleistä päätetilan sääntöä.

## Tarkistusten eristäminen (kaikkien mallien testaus)

**Tarkistuksesta peräisin oleva virhe** (kaikkien mallien testauksen / kuntotarkistuksen lähetykset, jotka suoritetaan
kohteen `runAsProbe` sisällä) ei koskaan poista yhteyttä poolista (#9817): se
**kirjataan näkyvyyttä varten** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), mutta se ohittaa **kaikki** reititysmuutokset — jäähtymisajat, lopullisen
tilan (`banned` / `deactivated` / `credits_exhausted`), mallikohtaiset lukitukset,
palveluntarjoajan katkaisijan, 5 minuutin kiintiövälimuistin, OAuth-tunnisteen päivityksen
ja automaattisen käytöstäpoiston. Vain todellisella pyyntöpolulla tapahtuva virhe poistaa yhteyden käytöstä. Kirjattu
virhe tekee merkityn tilin näkyväksi hallintapaneelissa samalla, kun se jatkaa
liikenteen palvelemista.

Ainoa päätöspiste on `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), jota käyttää **jokainen** kohta, joka voisi
muuttaa reititystilaa tarkistuksesta peräisin olevan virheen perusteella:

- `markAccountUnavailable` (`auth.ts`) — vain kirjaus (`lastError` raakana tekstinä,
  `lastErrorType`, `errorCode`, `lastErrorAt`; tarkoituksellisesti **ei**
  `backoffLevel`-arvoa, joka laukaisisi valinta-aikaisen automaattisen vaimenemisen ja pyyhkisi
  kirjauksen)
- `maybeAutoDisableBannedAccount` — ei automaattista käytöstäpoistoa
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (vain kirjaus,
  ei lopullista `credits_exhausted`-tilaa), GEO_BLOCKED (ei 24 tunnin poissulkemista),
  MODEL_NOT_FOUND (ei `lockModel`-kutsua), codexin 429-tilikierron vikasieto
  (ei `markCodexScopeRateLimited`-kutsua, ei pysyvää `rate_limited_until`-arvoa, ei
  istuntosidonnaisuuden tyhjennystä), `persistCodexQuotaState` (ei kiintiötilan kirjoitusta,
  ei välimuistin mitätöintiä), `recordKeyHealthStatus` (avainten kunnon kierrättäjään
  ei kosketa)
- OAuth-päivitys — sekä ennakoiva päivitys suorittimen kantaluokassa
  (`base.ts` `execute()`, päivitystunnisteen kiertoa ei kuluteta) että
  reaktiivinen 401/403-polku kohteessa `chatCore` (ei `expired`-käytöstäpoistoa)
- `chat.ts` — palveluntarjoajan katkaisijaa ja 5 minuutin kiintiövälimuistia
  (`markAccountExhaustedFrom429`) ei koskaan heikennetä

Kirjattu virhe tekee merkityn tilin näkyväksi hallintapaneelissa
samalla, kun se jatkaa liikenteen palvelemista. Huomautus: tarkistuskirjaus tallentaa **raa'an**
(katkaisemattoman) virhetekstin, toisin kuin todellisen polun `slice(0,100)`-katkaisu.

Ylläpitäjät, jotka käyttävät kaikkien mallien testausta ylläpitotyökaluna, voivat palauttaa aiemman
toiminnan (tarkistus lasketaan todelliseksi generoinniksi) jommallakummalla tavalla:

- `probeCanDisable`-asetus (`POST /api/settings` rungolla
  `{"probeCanDisable": true}` tai suora `key_value`-tietokantamuokkaus), tai
- ominaisuuslippu **`PROBE_CAN_DISABLE=true`** (ympäristö- tai tietokantaohitus; ohittaa
  asetuksen).

Vikasuojaus: jos lipun tai asetuksen haku aiheuttaa poikkeuksen, eristys pysyy KÄYTÖSSÄ.

## Lähdetiedostot

| Kohde                                                    | Tiedosto                                                                                                      |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Signaalitaulukot + täsmäytys                             | `open-sse/services/accountFallback.ts`                                                                        |
| Päättäminen / pysyväistallennus                          | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Automaattisen käytöstäpoiston laajuus                    | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Upotettu luokittelu                                      | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Päätetilan palautuksesta poissulkeminen                  | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Mukautettujen avainsanojen lataaminen suorituksen aikana | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Asetusten käyttöliittymä                                 | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

# CLI Machine-ID Token (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Yleiskatsaus

OmniRoute CLI -komennot todentautuvat paikalliselle hallinta-API:lle käyttämällä
`HMAC-SHA256(machine-id, salt)`-tunnistetta, joka lähetetään
`x-omniroute-cli-token`-pyyntöotsakkeessa.

Näin CLI-alikomennot (`omniroute status`, `omniroute providers` jne.) voivat
kutsua hallinnan päätepisteitä ilman, että käyttäjän tarvitsee antaa JWT:tä tai
salasanaa jokaisella suorituskerralla.

## Miten se toimii

1. `getMachineTokenSync()` lukee laitteistokoneen ID `node-machine-id` kautta (palautuu tyhjään merkkijonoon epäonnistuessa, mikä poistaa CLI todennusta käytöstä).
2. Se laskee `HMAC-SHA256(machine_id, salt)` ja palauttaa täydellisen 64-merkkisen heksadesimaattisen — tähän koneeseen sidotun deterministisen, palautumattoman tunnuksen.
3. CLI lähettää tunnuksen `x-omniroute-cli-token`-muodossa vain tämän koneen palvelimelle: silmukan URL (`localhost`, `127.0.0.0/8` tai loopback IPv6) kyseisen palvelimen portissa. Nämä ovat portit `PORT` :ssä (20128, kun sitä ei ole asetettu), `DASHBOARD_PORT` ja `API_PORT` sekä ne, jotka käynnissä oleva palvelin kirjoitti `<DATA_DIR>/server/.ports/` ssä. Toinen ohjelma voi vastata missä tahansa muussa portissa, joten käytä siellä API-näppäintä tai kontekstia. `OMNIROUTE_CLI_TOKEN` :ssä asettamasi tunnus menee mihin tahansa silmukaan URL. Tunnustetta kuljettavat pyynnöt käyttävät `redirect: error`-tunnusta, joten paikallinen uudelleenohjaus ei voi välittää sitä toiseen alkuperään. Etäkontekstit käyttävät sen sijaan suojattuja käyttöoikeuksia. Jos johtaminen ei ole käytettävissä, CLI jättää otsikon pois ja `omniroute doctor` raportoi epäonnistumisesta sen sijaan, että se käsittäisi tyhjän tunnuksen kelvollisena.
4. Palvelin (`src/server/authz/policies/management.ts`) laskee uudelleen odotetun tunnuksen samalla suolalla ja vertaa `timingSafeEqual` kautta ajoitukseen perustuvan purkamisen estämiseksi.

## Turvallisuusominaisuudet

| Omaisuus                          | Yksityiskohta                                                                                                                                                                                              |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vain takaisinkytkentä**         | Hyväksytään vain, kun palvelimen luotettu vertaispaikan leima (johdettu todellisesta TCP vertaisosoitteesta) sanoo silmukan. Asiakasohjattu `Host`-otsikko ei ole koskaan luotettava paikkakunnan suhteen. |
| **Jatkuvan ajan vertailu**        | `crypto.timingSafeEqual` estää ajoitushyökkäykset.                                                                                                                                                         |
| **Ei palautuva**                  | HMAC lähtö ei voi palauttaa konetunnusta.                                                                                                                                                                  |
| **`always` -protected-reiteillä** | Hyväksytty, kuten muillakin hallintareiteillä: token tarkistetaan ennen `isAlwaysProtectedPath()`, joka pitää nämä reitit lukittuina vain, kun kirjautuminen on estetty.                                   |
| **Ei vientikelpoinen**            | Tokenia ei koskaan kirjoiteta levylle tai kirjata lokiin.                                                                                                                                                  |

## Oletussuola (satunnainen asennuskohtaisesti)

Kun `OMNIROUTE_CLI_SALT`-muuttujaa ei ole asetettu, suolana käytetään satunnaista 64-merkkistä heksadesimaalijonoa, joka luodaan kerran ja tallennetaan pysyvästi tiedostoon `<DATA_DIR>/cli-token-salt.json` (tila `0600`) — ei lähdekoodiin sisällytettyä literaalia `omniroute-cli-auth-v1`. Sekä `src/lib/machineToken.ts`-tiedoston `getActiveSalt()` että sen vastine tiedostossa `bin/cli/utils/cliToken.mjs` lukevat saman tiedoston, joten palvelin ja jokainen tämän asennuksen CLI-kutsu käyttävät samaa arvoa. Lähdekoodiin sisällytettyä literaalia käytetään vain viimeisenä varavaihtoehtona, kun pysyvää tai ympäristömuuttujassa määritettyä suolaa ei vielä voida ottaa käyttöön (esimerkiksi tuoreessa pelkän CLI:n asennuksessa ennen kuin palvelinta on käynnistetty kertaakaan). Tämä korjaa vanhan kiinteän oletusliteraalin heikkouden: `/etc/machine-id` on yleensä kaikkien luettavissa, joten muuten kuka tahansa paikallinen käyttäjä voisi johtaa saman tunnisteen jokaiselle asennukselle, jossa `OMNIROUTE_CLI_SALT`-muuttujaa ei ole asetettu.

Jos suolaa ei voida lukea tai luoda, sekä palvelin että CLI antavat yhden varoituksen prosessia kohden ennen yhteensopivuuden varavaihtoehdon käyttämistä. Varoitus ei sisällä suolaa, tunnistetta, tiedostojärjestelmäpolkua eikä käsittelemätöntä virhettä. Palauta `DATA_DIR`-hakemiston käyttöoikeus tai aseta `OMNIROUTE_CLI_SALT` ja käynnistä sitten kyseinen prosessi uudelleen. Varoitus tekee ongelman näkyväksi, mutta se ei tee julkisesta varasuolasta yksityistä eikä poista CLI-todennusta käytöstä. Olemassa olevat kelvolliset pysyvästi tallennetut suolat ja eksplisiittiset ympäristömuuttujaohitukset säilyttävät aiemmat tunnistearvonsa.

## Suolan kierrätys

Aseta `OMNIROUTE_CLI_SALT`, jotta johdettu tunniste voidaan kierrättää ilman koodimuutoksia — se
on aina ensisijainen asennuskohtaisesti tallennettuun suolaan nähden. Kierrätyksen jälkeen kaikki tämän
koneen CLI-prosessit käyttävät uutta tunnistetta automaattisesti. Tämä on hyödyllistä, jos
prosessiluettelon vuoto on saattanut paljastaa aiemman johdetun arvon.

```bash
# Pysyvä kierrätys (lisää komentotulkin profiiliin)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Varmista, että uusi tunniste on käytössä
omniroute status
```

## Vanha muoto (SHA-256, 32 merkkiä) — hyväksytään edelleen

Ennen yllä kuvattua HMAC-muotoa CLI johti tunnisteensa kaavalla
`SHA-256(machineId + salt).hex[0..32]` (32 merkin etuliite) tiedostossa
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` tiedostossa `src/lib/machineToken.ts`).

Taaksepäin yhteensopivuuden vuoksi palvelin hyväksyy **molemmat** muodot: tarkistin muodostaa
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` ja vertaa
saapuvaa otsaketta kuhunkin käyttäen `timingSafeEqual`-funktiota
(`src/server/authz/policies/management.ts` ja `src/lib/middleware/cliTokenAuth.ts`).
Tunniste on siis kelvollinen, jos se vastaa **joko** 64 merkin HMAC-tiivistettä tai 32 merkin
vanhan SHA-256-muodon etuliitettä.

**Poistaminen käytöstä:** aseta `OMNIROUTE_DISABLE_CLI_TOKEN=true` (ympäristössä tai `.env`-tiedostossa), jotta CLI:n
tunnistemekanismi poistetaan kokonaan käytöstä; tällöin kaikki käyttö edellyttää nimenomaista API-avainta. Usean käyttäjän
isäntäkoneissa tätä suositellaan, koska `machine-id` on laitekohtainen (ei käyttäjäkohtainen) ja toinen
saman isäntäkoneen käyttäjä voisi laskea saman tunnisteen.

## Tiedostot

| Tiedosto                                  | Tarkoitus                                   |
| ----------------------------------------- | ------------------------------------------- |
| `src/lib/machineToken.ts`                 | Tokenin johtaminen (`getMachineTokenSync`)  |
| `bin/cli/utils/cliToken.mjs`              | Saman johdannon CLI-puolen peili            |
| `<DATA_DIR>/cli-token-salt.json`          | Jatkuva satunnainen asennuskohtainen suola  |
| `<DATA_DIR>/server/.ports/`               | Käynnissä olevien palvelimien Pid ja portit |
| `src/lib/runtime/serverPortsFile.ts`      | Kirjoittaa tiedostot `server/.ports/`       |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` vakio                    |
| `src/server/authz/policies/management.ts` | Palvelinpuolen vahvistus                    |
| `src/server/authz/routeGuard.ts`          | Paluuisäntätarkistus (`isLoopbackHost`)     |

## Katso myös

- `docs/security/ROUTE_GUARD_TIERS.md` — reittien suojaustasot
- `docs/architecture/AUTHZ_GUIDE.md` — koko valtuutusketju

# 🗜️ Prompt Compression Guide — OmniRoute (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Säästä automaattisesti 15–95 % soveltuvasta kontekstista. Katso nopea yleiskatsaus [README-tiedoston pakkausosiosta](../README.md#%EF%B8%8F-prompt-compression--save-15-95-eligible-tokens-automatically).

## Yleiskatsaus

OmniRoute toteuttaa modulaarisen kehotteiden pakkausputken, joka suoritetaan **ennakoivasti** ennen kuin pyynnöt saavuttavat ylävirran palveluntarjoajat. Näin tunnisteita säästyy läpinäkyvästi — työnkulkuusi ei tarvitse tehdä muutoksia.

```
Asiakaspyyntö
  → Pakkausstrategian valitsin
    → Yhdistelmän ohitus? → Käytä yhdistelmäasetusta
    → Automaattisen käynnistyksen kynnys? → Käytä automaattista tilaa
    → Oletustila? → Käytä yleistä asetusta
    → Pois käytöstä? → Ohita pakkaus
  → Valittu pakkaustila
    → Pois käytöstä: Ei pakkausta
    → Kevyt: Turvallinen välilyöntien/muotoilun siivous (~15 %)
    → Vakio: Luolamiestyylinen täytesanojen poisto (~30 %)
    → Aggressiivinen: Historian ikäännytys + tiivistäminen (~50 %)
    → Ultra: Heuristinen karsinta + koodilohkojen harvennus (~75 %)
    → RTK: Komennot huomioiva pääte-/työkalutulosteen suodatus (60–90 % ylävirran vaihteluväli)
    → Pinottu: Järjestetty usean moottorin putki, yleensä RTK ja sitten Caveman (78–95 % soveltuvasta sisällöstä)
  → Pakattu pyyntö → Palveluntarjoaja
```

---

## Pakkaustilat

### Pois käytöstä

Pakkausta ei käytetä. Kaikki viestit välitetään muuttumattomina.

### Lite-tila (~15 % säästö, <1 ms viive)

Turvallisin tila — muotoilun siistiminen. Sen työkalutulosten katkaisu aiheuttaa tietojen häviämistä, joten oletuspolku
(ilman `allow-lossy`-, `engine:lite`- tai nimetyn yhdistelmän käyttöönottoa) käyttää lite-tilaa asetuksella
`compressToolResults: false`: aiemmat työkalutulokset välitetään palveluntarjoajalle muuttumattomina.

| Tekniikka                | Kuvaus                                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Peräkkäisten tyhjien rivien ja rivin lopussa olevien välilyöntien yhdistäminen                                  |
| `dedupSystemPrompt`      | Järjestelmäviestien kaksoiskappaleiden poistaminen                                                              |
| `compressToolResults`    | Aiem­pien työkalutulosten katkaiseminen liten rajoitukseen (tietoja häviää: vain pyynnön yhteydessä sallittuna) |
| `removeRedundantContent` | Toistuvien ohjeiden poistaminen                                                                                 |
| `replaceImageUrls`       | Base64-kuvatietojen URI-osoitteiden lyhentäminen                                                                |

**Sopii parhaiten:** Aina käytettäväksi, turvallisuuskriittisiin työnkulkuihin.

### Standard-tila (~30 % säästö)

Inspiroitunut [Cavemanista](https://github.com/JuliusBrussee/caveman) — poistaa täytesanoja ja monisanaisia ilmauksia merkityksen säilyttäen:

- Poistaa täytesanoja (”please”, ”I think”, ”basically”, ”actually”)
- Tiivistää monisanaisia ilmauksia (”in order to” → ”to”, ”as a result of” → ”because”)
- Poistaa kohteliasta varovaisuutta ilmaisevia ilmauksia (”Would you mind...”, ”If you could possibly...”)
- Yli 30 koodauskehotteisiin optimoitua säännöllisen lausekkeen sääntöä

**Sopii parhaiten:** Päivittäisiin koodauksen työnkulkuihin, kustannustietoisille tiimeille.

### Aggressive-tila (~50 % säästö)

Älykäs historianhallinta pitkiin istuntoihin:

- **Viestien ikääntyminen** — vanhempia viestejä tiivistetään asteittain
- **Työkalutulosten pakkaus** — pitkät työkalutulosteet katkaistaan tai jätetään pois (ensimmäiset/viimeiset rivit,
  osumarivien suodatus, JSON-avainten tiivistäminen)
- **Rakenteen eheyden suojaukset** — varmistaa, että `tool_use`- ja `tool_result`-parit pysyvät yhdenmukaisina
- **Konteksti-ikkunan huomiointi** — noudattaa mallikohtaisia tunnisterajoituksia

**Sopii parhaiten:** Pitkiin virheenkorjausistuntoihin, suuriin koodikantoihin.

### Ultra-tila (~75 % säästö)

Suurin mahdollinen pakkaus tunnistekriittisiin tilanteisiin:

- **Heuristinen karsiminen** — proosan tunnisteisiin perustuva karsiminen
- **Rakenteen säilyttäminen** — koodilohkot, upotettu koodi, URL-osoitteet ja tunnisteet merkitään ja kootaan uudelleen
  sanatarkasti, eikä niitä koskaan karsita
- **Valinnainen SLM-taso** — pieni paikallinen malli voi tarkentaa karsimista, kun se on määritetty
- Riippumaton Aggressive-tilasta: se ei suorita viestien ikääntymistä, työkalutulosten pakkausta
  tai varayhteenvetäjää (vain SLM-tason virhe voi ohjata varakäsittelyyn aggressiivisen tilan kautta)

**Sopii parhaiten:** Kun kontek tirajat ylittyvät toistuvasti.

### RTK-tila (60–90 % ylemmästä vaihteluvälistä)

RTK-tila on optimoitu koodaajaistunnoissa esiintyville monisanaisille työkalutulosteille:

- Tunnistaa komento-/tulosluokkia, kuten `git status`, `git diff`, `git log`, testiajo-ohjelmat,
  TypeScript/Vite/Webpack-koontiversiot, ESLint/Biome/Prettier, npm audit/asennukset, Docker-lokit, infrastruktuurin
  tulosteet ja yleiset komentotulosteet
- Käyttää JSON-suodatinpaketteja hakemistosta `open-sse/services/compression/engines/rtk/filters/`
- Tuo RTK TOML -skeeman v1 suodattimet projektin tai globaalista `filters.toml`-tiedostosta, sisältäen upotetun testauksen
  validoinnin ja projektitiedostojen luottamuksenhallinnan
- Sisältää 56 sisäänrakennettua suodatinta, joissa on upotetut varmistenäytteet
- Poistaa ANSI-ohjaussekvenssit, edistymispalkit, toistuvat rivit ja toimimattoman kohinan
- Säilyttää epäonnistumiset, virheet, varoitukset, muuttuneet tiedostot, yhteenvedot ja pitkän tulosteen lopun
- Tukee luottamuksenhallinnalla suojattuja projektisuodattimia, globaaleja suodattimia ja valinnaista sensuroidun raakatulosteen palautusta

**Sopii parhaiten:** Agentti-istuntoihin, joissa käytetään komentotulosteita, koonteja, testejä, gitiä, greppiä ja tiedostotulosteita.

### Pinottu tila (78–95 % soveltuvalla vaihteluvälillä)

Pinottu tila suorittaa useita pakkausmoottoreita deterministisessä järjestyksessä. Oletusputki on:

```txt
RTK -> Caveman
```

Tämä järjestys pitää ensin pääte-/työkalutulosteet tiiviinä ja käyttää sitten Cavemanin semanttista tiivistämistä
jäljelle jäävään luonnollisen kielen kehotteeseen. Pinottuja putkia voidaan määrittää globaalisti tai reititysyhdistelmiin
liitettyjen pakkausyhdistelmien kautta.

**Sopii parhaiten:** Sekalaiseen kontekstiin, jossa on suuria työkalulokeja sekä ihmisten ohjeita tai avustajan yhteenvetoja.

## Upstream-säästöjen laskenta

OmniRoute dokumentoi pakkauksella saavutettavat säästöt kahdesta lähteestä: upstream-projektien vertailutuloksista ja
OmniRouten omasta moottoriyhdistelmästä.

| Lähde   | Tässä käytetty upstream-README:n luku                                                                                                        |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Caveman | `~75%` vähemmän tulostetokeneita, vertailujen keskimääräinen tulostesäästö `65%`, vaihteluväli `22-87%` ja syötteen pakkaustyökalulla `~46%` |
| RTK     | `60-90%` säästö komentojen tulosteissa; esimerkki-istunnossa `~118,000 -> ~23,900` tokenia eli säästö `79.7%` (`~80%`)                       |

Päällekkäisissä työkalu-/kontekstihyötykuormissa OmniRouten oletusyhdistelmä pinoaa moottorit:

```txt
RTK -> Caveman
```

Yhdistetyt säästöt ovat kertautuvia, eivät yhteenlaskettavia:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Tämä `78-95%`:n luku pätee, kun sekä RTK että Caveman voivat pienentää samaa syöte-/kontekstihyötykuormaa.
Cavemanin vastaustulostetila on erillinen: kun se on käytössä, käytä Cavemanin omia tulostesäästöjä (`65%`
keskimäärin, `~75%` otsikkolukuna, vaihteluväli `22-87%`). Laskutuksen kokonaissäästöt riippuvat kehotteidesi ja tulosteidesi suhteesta.

### Mitä "soveltuva" todellisuudessa tarkoittaa

Otsikossa ilmoitettu 15-95%:n vaihteluväli on todellinen, mutta se koskee vain **tarpeettomasti toistuvaa tai monisanaista** sisältöä — toistuvia
virherivejä, samaa varoitusta jatkuvasti tulostavaa koontilokia tai ylimitoitettua `grep`-/tiedostonlukutulostetta. Se
**ei** tarkoita, että jokainen pyyntö säästäisi näin paljon.

Empiirisesti varmennettu (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): `stacked`-ajo
(RTK + Caveman) Anthropic-muotoiselle `tool_result`-lohkolle, joka sisälsi 300 identtistä
virheriviä, tuotti **95.93% tokenisäästön / 96.26% merkkisäästön** — täsmälleen ilmoitetulla
vaihteluvälillä. Kun sama putki kuitenkin suoritetaan tavalliselle, ei-toistuvalle työkalutulosteelle (siistille `grep`-osumaluettelolle,
lyhyelle tiedostonluvulle tai tavalliselle keskustelutekstille), se tuottaa asianmukaisesti **lähes nollasäästön**, koska
poistettavaa toistoa ei ole ja `validateCompression()` (`validation.ts`) kieltäytyy toimittamasta
uudelleenkirjoitusta, joka poistaisi tai muuttaisi koodilohkoja, URL-osoitteita, otsikoita, versioita tai KOKONAAN_ISOILLA_KIRJOITETTUJA vakioiden tunnisteita.

Tämä on odotettua ja turvallista toimintaa, ei ohjelmistovirhe: koodausistunto, jossa enimmäkseen luetaan tai etsitään `grep`-komennolla siistejä tiedostoja,
saavuttaa vain maltillisia kokonaissäästöjä, vaikka pakkaus olisi kokonaan käytössä, kun taas epäonnistuvaan
silmukkaan tai monisanaiseen lintteriin törmäävä istunto saavuttaa kyseiselle liikenteelle täyden 78-95%:n vaihteluvälin. Älä pidä yksittäisen istunnon
alhaista kokonaissäästöprosenttia todisteena pakkauksen virheellisestä määrityksestä — tarkista ensin, oliko
taustalla oleva työkalutuloste todella toistuvaa.

---

## Tokenisäästöjen visualisointi

```
Ilman pakkausta:       LLM:lle lähetetään 47K tokenia
Lite-tilassa:          Lähetetään 40K tokenia          (15% säästö — turvallinen, aina käytössä)
Standard-tilassa:      Lähetetään 33K tokenia          (30% säästö — caveman-speak-säännöt)
Aggressive-tilassa:    Lähetetään 24K tokenia          (50% säästö — vanhentaminen + tiivistäminen)
Ultra-tilassa:         Lähetetään 12K tokenia          (75% säästö — heuristinen karsinta)
RTK:lla:               Lähetetään 19K-5K tokenia       (60-90% säästö komentojen/työkalujen tulosteissa)
Stacked-tilassa:       Lähetetään 10K-2.5K tokenia     (RTK+Caveman-yhdistelmän soveltuva 78-95%:n vaihteluväli)
```

---

## Määritys

### Koontinäyttö

Siirry kohtaan `Dashboard → Context & Cache`:

- **Caveman** — tilan valinta, kielipaketit, esikatselu ja yleiset oletukset
- **RTK** — komentosuodattimien esikatselu, RTK:n turvallisuusasetukset ja suodatinkatalogi
- **Compression Combos** — reititysyhdistelmille määritetyt nimetyt moottoriputket
- **Auto-Trigger Threshold** — ottaa pakkauksen automaattisesti käyttöön, kun tunnisteiden määrä ylittää kynnyksen

### Yhdistelmäkohtainen ohitus

Määritä pakkausyhdistelmä reititysyhdistelmälle kohdassa `Dashboard → Context & Cache → Compression Combos`:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Näin voit käyttää pinottua pakkausta ilmaisten/koodauspalveluntarjoajien kanssa ja säilyttää lite-tilan maksullisissa tilauksissa.

Tämä **yhdistelmäkohtainen ohitus** on eri hallintatoiminto kuin **reititysyhdistelmän pakkaustilan**
ohitus (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — kentän skeema hyväksyy myös
arvot `rtk`, `stacked` ja `omniglyph`) — tämä ohitus ei valitse nimettyä
pakkausyhdistelmäputkea, vaan määrittää `compressionMode`-kentän, jota
`resolveCompressionPlan` käyttää. Sen voi määrittää joko yhdistelmäkortissa (`Dashboard → Combos`) tai
julkaisusta #6760 lähtien reititysyhdistelmäkohtaisesti **Assign to routing** -luettelossa kohdassa
`Dashboard → Context & Cache → Compression Combos`, aivan edellä dokumentoidun
putkimäärityksen valintaruudun vieressä. Molemmat käyttöliittymät tallentavat tiedot saman
`PUT /api/combos/{id}`-päätepisteen kautta.

### Pyyntökohtainen ohitus

Lähetä `x-omniroute-compression`-pyyntöotsake ohittaaksesi pakkaussuunnitelman yksittäisessä
pyynnössä. Sillä on korkein etusija — se ohittaa reititysyhdistelmän ohituksen, aktiivisen profiilin,
automaattisen käynnistyksen ja paneelin oletuksen. Tuntemattomat arvot ohitetaan (pyyntöä ei koskaan
hylätä), ja yleinen pääkytkin rajoittaa edelleen kaikkea: kun pakkaus on yleisesti poissa käytöstä,
otsake ei voi ottaa sitä käyttöön. Arvot:

| Arvo          | Vaikutus                                                                                                                           |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `off`         | Ei pakkausta tässä pyynnössä.                                                                                                      |
| `default`     | Paneelista johdettu Default-profiili (ohittaa aktiivisen profiilin). Häviölliset moottorit jätetään pois käytöstä.                 |
| `safe`        | Sama kuin jos otsake jätettäisiin pois.                                                                                            |
| `allow-lossy` | Säilyttää tämän pyynnön operaattorisuunnitelman, mukaan lukien yhteenvedot, relevanssisuodattimet ja tyylin uudelleenkirjoitukset. |
| `engine:<id>` | Yksi käytössä oleva moottori, esimerkiksi `engine:rtk`. Tämä ottaa kyseisen moottorin käyttöön vain tässä pyynnössä.               |
| `<combo>`     | Nimetty yhdistelmä, joka haetaan ensin nimen (kirjainkoosta riippumatta) ja sitten tunnisteen perusteella.                         |

Ilman arvoa `allow-lossy`, `engine:<id>` tai nimettyä yhdistelmää häviöllisiä moottoreita ei käytetä.
Kun häviöllinen Default-, automaattisen käynnistyksen tai reititysohitus alennetaan, OmniRoute säilyttää
määritetyn pinotun putken tunnistetut häviöttömät vaiheet määritetyssä järjestyksessä.
Se käyttää varana yhdistelmää `session-dedup → lite` vain, jos määritettyjä häviöttömiä vaiheita ei
jää jäljelle.

Asetuspaneelin **Effective pipeline** -esikatselu näyttää tavallisen pysyvästi määritetyn
suunnitelman. Kun automaattinen käynnistys voi suorittaa toiminnon, sama esikatselu näyttää myös sen
ehdollisen tehokkaan putken, jotta paneelin ja ilman otsaketta toimivan ajonaikaisen määrityksen
tulokset pysyvät yhdenmukaisina.

Käytetty suunnitelma palautetaan `X-OmniRoute-Compression: <mode>; source=<source>`-vastausotsakkeessa,
jossa `<source>` on jokin seuraavista: `request-header`, `routing-override`, `active-profile`,
`auto-trigger`, `default` tai `off`.

### Ohjelmointirajapinta

```bash
# Hae pakkausasetukset
curl http://localhost:20128/api/settings/compression

# Päivitä pakkausasetukset
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"defaultMode":"stacked","autoTriggerMode":"stacked","autoTriggerTokens":32000}'

# Esikatsele tiettyä RTK-/pinottua hyötykuormaa
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# Luettele RTK-suodatinpaketit
curl http://localhost:20128/api/context/rtk/filters

# Testaa RTK:ta suoraan valinnaisten komentometatietojen kanssa
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Mitä suojataan

Pakkausmoottori **säilyttää aina:**

- ✅ Koodilohkot (aidatut ja tekstinsisäiset)
- ✅ URL-osoitteet ja tiedostopolut
- ✅ JSON-rakenteet ja jäsennellyt tiedot
- ✅ Tunnisteet ja suojatut tekniset tokenit
- ✅ Matemaattiset lausekkeet
- ✅ Työkalu- ja funktiokutsujen määritykset
- ✅ Järjestelmäkehotteet (lite-tilassa)

RTK:n raakatulosteen palautus peittää yleiset API-avaimet, bearer-tokenit, Slack-tokenit, AWS-käyttöavaimet,
salasanat, tokenit ja salaisuudet ennen kuin mitään tallennetaan pysyvästi.

---

## Pakkaustilastot

Jokainen pakattu pyyntö sisältää tilastot palvelimen lokeissa:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Vaiheiden etenemissuunnitelma

| Vaihe    | Tilat                                                                                                                                                                     | Tila         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Vaihe 1  | Off, Lite                                                                                                                                                                 | ✅ Julkaistu |
| Vaihe 2  | Standard, Aggressive, Ultra                                                                                                                                               | ✅ Julkaistu |
| Vaihe 3  | RTK, Stacked, pakkausyhdistelmät                                                                                                                                          | ✅ Julkaistu |
| Vaihe 4  | Tulostyylit, SLM-tason Ultra, eval-testikehys                                                                                                                             | ✅ Julkaistu |
| Vaihe 4C | Mukautuva kontekstibudjetti ("säädin") — laskentamoottori + API (`contextBudget` kohteessa `PUT /api/settings/compression`) + hallintapaneelin tila- ja käytäntöasetukset | ✅ Julkaistu |

---

## Kiitokset

Standard-tilan pakkaussäännöt ovat saaneet inspiraationsa **[Caveman](https://github.com/JuliusBrussee/caveman)**-projektista, jonka tekijä on **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — viraaliprojekti, jonka ajatuksena on "miksi käyttää monta tokenia, kun harva token riittää". Caveman raportoi `~75%` vähemmän tulostetokeneita, `65%`:n keskimääräisen tulostesäästön vertailutesteissä, `22-87%`:n tulostesäästövälin ja `~46%`:n syötteenpakkaustyökalun.

RTK-tila on saanut inspiraationsa **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** -projektista, jonka tekijä on **[RTK AI](https://github.com/rtk-ai)** — tehokas komentotulosteiden pakkausprojekti pääte-, koonti-, testi-, git- ja työkalutulosteiden suodattamiseen. RTK raportoi `60-90%`:n säästön, ja sen README-esimerkkisuoritus osoittaa `~80%`:n säästön.

---

## Kehittyneet pakkausjärjestelmät

Edellä kuvatun 7 tilan lisäksi (lähde hyväksyy myös `codex-responses` ja `omniglyph` -tilat, joita tämä opas ei kata), alla olevat osiot kattavat ominaisuudet, jotka toimivat näiden tilojen sisällä tai rinnalla: Tool Result Compression ja Progressive Aging ovat aggressiivisen moottorin vaiheita 1 ja 2 (Aggressiivinen tila ja `aggressive` vaihe pinotussa putkilinjassa). Cache-Aware Compression alentaa `aggressive` ja `ultra` arvoiksi `standard` välimuistipalveluntarjoajille, kun pakkaus on päällä, ja Caveman Output Mode ja Output Styles ovat valinnaisia järjestelmäkehoteohjeita, jotka ovat oletuksena pois päältä ja jotka muokkaavat mallin tulostetta pyynnön pakkaamisen sijaan.

### Välimuistitietoinen pakkaus

Jotkut palveluntarjoajat (kuten Anthropic nopealla välimuistilla) tukevat** nopea välimuisti** , jonka avulla he voivat tallentaa kehotteen osia välimuistiin kustannusten ja viiveen vähentämiseksi. Kun välimuisti on käytössä, aggressiivinen pakkaus voi itse asiassa** satuttaa** suorituskykyä, koska se muuttaa välimuistissa olevia tunnuksia ja mitätöi välimuistin.

`cachingAware.ts` moduuli ratkaisee tämän** havaita välimuistikonteksti** ja** pakkausstrategian säätäminen** vastaavasti.

#### Miten se toimii

1. **Tunnista välimuistikonteksti** — Etsii pyynnön rungosta `cache_control` merkkejä
2. **Tunnista välimuistin tarjoajat** — Tarkistaa, tukeeko kohdetoimittaja välimuistia
3. **Säädä strategiaa** — alentaa `aggressive`/`ultra` -versiota `standard` :ksi välimuistin tarjoajille
4. **Ohita järjestelmäkehote** — Järjestelmäkehotteet tallennetaan yleensä välimuistiin, joten älä pakkaa niitä

Strategia-apuohjelma palauttaa myös `deterministicOnly` lipun, mutta suunnitelman rakentaja kuluttaa vain strategian — eikä mikään alavirtaan lue lippua tänään.

#### Esimerkki koodista

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Milloin käyttää

Välimuistitietoinen pakkaus on** aina päällä** — ei vaadi konfigurointia. Se käynnistyy aina, kun pakkaus on päällä ja kohdetoimittaja tukee nopeaa välimuistia (Anthropic, OpenAI jne.); eksplisiittisiä `cache_control` -merkkejä ei vaadita. — välimuistin tarjoaja yksin laukaisee alennuksen, eivätkä merkit yksin koskaan (merkkien tunnistus syöttää välimuistin telemetriaa, ei strategiapäätöstä).

OpenRouter lasketaan välimuistin tarjoajaksi vain `anthropic/*` -malleissa: Claude -koodipyynnöt säilyttävät `cache_control` katkospisteensä (enintään 4) ja vartija suojaa etuliitettä, kun taas kaikki muut OpenRouter -perheet (`openai/`, `google/`, `qwen/`, …) pysyvät tyhjinä ja vartioimattomina.

#### Etuliitteen vakaus (liikkuvat keskeytyskohdat)

Palveluntarjoaja vastaa välimuistiin tallennettua etuliitettä sisällön perusteella, ei sen mukaan, missä keskeytyskohta sijaitsee —, vaan keskeytyskohta päättää, mikä etuliite välimuistiin tallennetaan.** lainkaan** . Kun asiakas siirtää keskeytyskohtaansa joka käänteessä (Claude Code merkitsee toiseksi viimeistä viestiä), muunnos, joka käyttäytyy eri tavalla merkityssä lohkossa, tuottaa rungon, jonka varhaiset viestit muuttuvat merkin edetessä. Palveluntarjoaja vastaa sitten vain viimeiseen keskeytyskohtaan, joka edelleen vastaa —, yleensä järjestelmä pyytää — ja laskuttaa uudelleen kaiken sen jälkeen.

Kompression on siksi pysyttävä a** sisällön puhdas tehtävä** : `cache_control` on metatieto, joka kulkee koskemattomana läpi, ei koskaan syytä ohittaa lohkoa. Tämä sääntö sitoo viestikohtaisia moottoreita; `session-dedup` (sisältö, joka on jo lähetetty tälle istunnolle), `read-lifecycle` (vasta kun myöhempi read/write koskettaa samaa polkua) ja progressiivinen vanheneminen (käännösetäisyys) eivät ole pelkästään viestin toimintoja, minkä vuoksi kyseiset tunnukset ovat deterministisen muistion sallittujen luettelon (`open-sse/services/compression/resultMemo.ts:59`) ulkopuolella. `open-sse/services/compression/engines/rtk/index.ts` pakkaa merkityn `tool_result` täsmälleen samalla tavalla kuin merkitsemättömän tästä syystä (regressio: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), ja elävä vyöhyke (`liveZone.ts`) pakottaa saman säännön yhden tason ylöspäin käyttämällä uudelleen jäädytettyä, tavuvakaa etuliitettä ja peittämällä vain nykyisen pyynnön merkit.

### Progressiivinen ikääntyminen

Pitkiin keskusteluihin kertyy monia viestikäänteitä, mutta vanhemmista käännöksistä tulee vähemmän merkityksellisiä. `progressiveAging.ts` moduuli** heikentää viestejä käännösetäisyydellä** (etäisyys mitattuna keskustelun lopusta). Toimitetuilla oletuksilla (`verbatim: 2, light: 2, moderate: 3`):

- **2 viimeistä kierrosta (etäisyys ≤ 2)** : Pidetään sanatarkasti
- **Etäisyys 3** : Caveman-puristus (täyteaineen poisto)
- **Etäisyys 4 +** : Avustajaviestien yhteenveto; käyttäjäviestit on pienennetty ensimmäiselle rivilleen, enimmäispituus 120 merkkiä; muut roolit koskemattomina. Järjestelmäkehotteet, jo vanhentuneet viestit ja uusin käyttäjäviesti säilytetään aina sanatarkasti etäisyydestä riippumatta. Mitään ei pudota suoraan, eikä `light` -kaistaa voida saavuttaa toimitetuilla oletusarvoilla (`light` on `verbatim`).

#### Esimerkki koodista

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Milloin käyttää

Progressiivinen ikääntyminen on** aina päällä** `aggressive` -tilassa — se on `compressAggressive()`:n vaihe 2. Ultra-tila ei käytä sitä. Se on erityisen tehokas:

- Pitkät koodausistunnot
- Monipäiväisiä keskusteluja
- Agenttityönkulkuja monilla työkalukutsuilla

### Caveman-lähtötila

Caveman-lähtötila lisää** järjestelmän ohjeita** jotka kysyvät mallilta itseltään suppeaa tulostetta — `lite` -taso pyytää tiiviitä vastauksia, jotka sisältävät kokonaisia lauseita, `full` pyytää sitä "vastaamaan ytimekkäästi kuin älykäs luolamies", ja `ultra` pyytää lennätystulostetta; ohjeet vain kysyvät, he eivät voi taata sitä. Pyynnöt vastaanottavat ne `applyOutputStyles()` :n (`open-sse/services/compression/outputStyles/apply.ts`) kautta: `open-sse/handlers/chatCore.ts` ratkaisee ensin valinnan back-compat välilevyllä (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`), joka, vaikka `outputStyles` on tyhjä, kartoittaa käytössä olevan `cavemanOutputMode` `terse-prose` -tulostyyliin kohdassa `cavemanOutputMode.intensity` (katso Back-compat alla); ei-tyhjää `outputStyles` -valintaa käytetään sellaisenaan, eikä `cavemanOutputMode.enabled` ja `intensity` llä ole silloin vaikutusta, vaikka sen `autoClarity` vaihtokytkin on edelleen voimassa. `outputMode.ts` sisältää ohjetekstit (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), sisällön ohituksen ja sijoitteluapuohjelman, jota injektio käyttää; sen omalla `applyCavemanOutputMode()` suuttimella ei ole tuotantokutsua.

#### Miten se toimii

Tämä tila ei pakkaa tuloa. Se lisää komentolohkon järjestelmäkehotteeseen (katso Kuinka injektio toimii alla), ja mikä tahansa pyynnölle valittu syötteen pakkaustila toimii edelleen sen jälkeen rungossa, joka nyt kuljettaa lohkoa. Ennen yhteisiä rajoja -lauseketta, johon jokainen taso päättyy, englanninkielinen `full` -taso kuuluu:

> "Vastaa ytimekkäästi kuin älykäs luolamies. Pudota artikkeleita (a/an/the), täyteaine (just/really/basically/actually/simply), miellytyksiä, suojauksia. Fragmentteja OK. Lyhyet synonyymit (iso ei laaja, korjaus ei toteuta). Pidä kaikki tekniset sisällöt, koodit, virheet, URLs, tunnisteet täsmällisinä."

Tämä toimii erityisen hyvin:

- Koodin luominen (terser-lähtö = vähemmän tunnuksia)
- Nopeat kysymykset ja vastaukset (ei tarvitse tarkkoja selityksiä)
- Eräkäsittely (maksimoi suoritusteho)

#### Milloin käyttää

Caveman-lähtötila on** opt-in** . Kun pakkaus on päällä (`enabled: true`, pääkytkin pakkausasetukset -sivulla), ota se käyttöön painamalla `cavemanOutputMode.enabled`; `intensity` valitsee `lite`, `full` tai `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Kompressioyhdistelmä** Lähtötila** toggle (`outputMode`, taso in `outputModeIntensity`) asettaa saman kytkimen pyynnöille, joita yhdistelmä koskee, ja `omniroute_set_compression_engine` MCP -työkalu kirjoittaa sen loogisen `outputMode` argumentin kautta. Ei-tyhjä `outputStyles` -valinta on etusijalla tämän kytkimen suhteen. Ota kojelaudassa käyttöön** Tiukkaa proosaa** tulostustyyli lisää saman lohkon (katso Tulostyylit alla).

### Tulostyylit (luettelo)

Luolamiesten lähtötila yllä on** vanha yksityylinen polku** . Vaihe 4 yleisti sen koottavien tulostyylien luetteloksi: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Jokainen tyyli on järjestelmäkehote, joka pyytää itse mallilta halvempaa tulosta; tyylit voidaan ottaa käyttöön yhdessä ja ne lisätään luettelojärjestyksessä.

| Tyyli                                  | `id`            | Mitä se tekee                                                                                                                                                                                                                                                     | Opetuskielet                                  |
| -------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Tiukkaa proosaa                        | `terse-prose`   | Pudota filler/articles/hedging; pitää tekninen sisältö täsmällisenä. Sama teksti kuin vanhassa luolamiehen tulostustilassa (viitattu, ei kirjoitettu uudelleen).                                                                                                  | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Vähemmän koodia                        | `less-code`     | YAGNI tikkaat: pienin toimiva muutos, ei pyytämättömiä abstraktioita.                                                                                                                                                                                             | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| poninhäntä (laiska vanhempi kehittäjä) | `ponytail`      | "Paras koodi on koodi, jota ei koskaan kirjoitettu": käytä uudelleen > uudelleenkirjoitusta, > oireiden syy, lyhin toimiva ero.                                                                                                                                   | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Minulla on ADHD (toiminta ensin)       | `i-have-adhd`   | Action first (command/path/snippet before prose), numbered bounded steps, ONE concrete next step, no preamble/recap/closers. Adapted from [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                                      | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Liukumaton UI suodatin                 | `antislop-ui`   | Jokaisen visuaalisen tekniikan on läpäistävä tarkoitustesti (hierarkia, identiteetti, luettavuus); ei oletusarvoista gradients/glass/glow, rajattu paletti, ei malliasetteluja. Molemmat antislop-tyylit lisäävät no-dead-controls / no-fabricated-claims -rajan. | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Liukumaton kopio ja ihmissuodatin      | `antislop-copy` | Tietty kopio (ei em-viivaa, yleinen CTAs, muotisanat, chatbot-sulkijat, keksityt faktat) sekä henkilösäännöt: WCAG AA -kontrasti, näkyvä kohdistus, näppäimistön kattavuus, empty/loading/error -tilat, mobiilireflow.                                            | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Terse CJK (文言)                       | `terse-cjk`     | `full`/`ultra` vastaus klassisella kiinalla (文言); `lite` pyytää vain lyhyitä vastauksia ilman funktiosanoja, miellytyksiä tai koristelua.                                                                                                                       | zh (paikallisesti rajattu, katso alla)        |

Jokaisella tyylillä on kolme intensiteettitasoa — `lite`, `full`, `ultra` — ja jokainen taso päättyy jaettuun rajalauseeseen (`SHARED_BOUNDARIES` in `outputMode.ts`), joka pitää koodilohkot, tiedostopolut, komennot, virheet ja URLs täsmällisenä. `terse-prose` ja `terse-cjk` -tason tekstit lisäävät tunnisteita tähän luetteloon.

`terse-cjk` on alue-porteilla `zh` :hen kahdessa paikassa. Pakkausasetukset-sivu näyttää rivinsä vain, kun kojelaudan UI -kieli on kiina (`zh-CN` tai `zh-TW`), ja `applyOutputStyles()` lisää sen vain, kun pyynnön ratkaistu kieli (katso Kielen valinta alla) on `zh`. Rivin piilottaminen ei tyhjennä tallennettua `terse-cjk` -valintaa: asetukset API hyväksyy minkä tahansa tyylitunnuksen, ja muiden tyylien tallentaminen sivulla säilyttää sen. Pyynnön yhteydessä `applyOutputStyles()` -kielen tarkistus on ainoa alueportti.

#### Kuinka injektio toimii

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) ratkaisee valinnan luettelosta (tuntemattomat tunnukset ja alueellisesti ristiriitaiset tyylit jätetään pois, ei koskaan virhettä; valinta, joka ratkaisee ei tyyliä, jättää tekstin ennalleen, ohitetaan muodossa `no_styles`), ketjuttaa valitut ohjeet luettelojärjestyksessä, liittää rajalauseen** kerran** (sekä turvalauseke, `SAFETY_BOUNDARIES` tai sen käännös, kun `less-code` tai `ponytail` on valittu), ja aloittaa lohkon yhdellä idempotenssimerkillä (`[OmniRoute Output Styles]`), joten uudelleenhaku on no-op. Kun ratkaistulla kielellä (katso Kielivalinta alla) on käännös, lokalisoitu ohje lisätään englannin sijaan.

Idempotenssitarkistus suoritetaan ennen sisällön ohitusta. Jos `[OmniRoute Output Styles]` merkki näkyy jo ylätason `system` kentässä, merkkijonosisältöä sisältävässä järjestelmäsanomassa tai vastaavan pyyntömuodon Responses `instructions` -kentässä, runko jätetään ennalleen muotoon `already_applied`. The** Automaattinen selkeyden ohitus** toggle (`cavemanOutputMode.autoClarity`, oletuksena päällä) tarkistaa ihmisen käyttäjän tekstin turvallisuuden, peruuttamattomien toimintojen, selvennysten tai järjestysherkkien avainsanojen varalta. Se ohittaa avustajan vastaukset, työkalun tulostuksen ja valjastaa `<system-reminder>` -segmenttejä käyttäjän tekstissä. Alkuperäinen muistutusteksti tavoittaa edelleen mallin. Oletuksena viimeisin ihmisen teksti päättää joka käänteessä. Kun `cavemanOutputMode.cacheStableDecision` on päällä (oletusarvoisesti pois päältä; aseta se `PUT /api/settings/compression` kautta), pyyntö, jonka kohde tukee välimuistia tai sisältää välimuistimerkin, antaa ensimmäisen ihmisen kehotteen määrittää keskustelun valinnan. Myöhemmät tekstikehotteet säilyttävät sitten saman järjestelmän etuliitteen ja tyylin olemassa olevat turvarajat. Automaattisen selkeyden poistaminen käytöstä ohittaa avainsanatarkistuksen. Mediaa kuljettavat pyynnöt ohittavat silti tyyliinjektion multimodaalisen maadoituksen säilyttämiseksi.

Kun ohitus päästää käännöksen viestien läpi, `placeSystemInstruction()` käyttää ensimmäistä vastaavaa sijaintia:

1. Johtava järjestelmäviesti, jossa on merkkijonosisältö: lohko liitetään sen tekstin jälkeen.
2. Ylätason `system` kenttä: lohko liitetään merkkijonon tekstin jälkeen tai lisätään uutena tekstilohkona sisältölohkotaulukkoon.
3. Ensimmäinen myöhempi järjestelmäviesti, jossa on merkkijonosisältö: lohko liitetään sen tekstin jälkeen.
4. Välimuistiin tallennettava Claude Messages -pyyntö ilman järjestelmäkehotetta, `cacheStableDecision` käytössä: uusi ylätason `system` kenttä säilyttää lohkon etuliitteessä.
5. Välimuistiin tallennettava Chat Completions -pyyntö ilman järjestelmäkehotetta, `cacheStableDecision` käytössä: johtava järjestelmäviesti pitää lohkon samassa paikassa.
6. Muussa tapauksessa liitä perässä oleva järjestelmäviesti. Claude translation käsittelee sen reitin järjestelmäkäännöskäytännön mukaisesti.

Vastausten rungossa Auto-Clarity tarkistaa `input` merkkijonon tai ihmiskäyttäjän käännökset `input` taulukossa. Lohko liitetään `instructions` -merkkijonoon tai siitä tulee `instructions`, jos rungossa on `input` eikä siinä ole `instructions` merkkijonoa. Kappale, jossa ei ole merkkijonoa `instructions` -kenttää eikä merkkijonoa tai taulukkoa `input`, jätetään ennalleen ja ohitetaan nimellä `no_messages`.

#### Kuinka ottaa käyttöön

Kojelaudassa:** Pakkauskonteksti → Pakkausasetukset** (`/dashboard/context/settings`), Tulostyylit-osio: yksi rivi per tyyli on/off -kytkimellä ja tasonvalitsimella. Tyylit lisätään, kun itse pakkaus on päällä (sivun pääkytkin, `enabled`). The** Automaattinen selkeyden ohitus** kytkin on päällä** Luolaihminen** sivu (`/dashboard/context/caveman`), sen** Lähtötila** kortti. Ohjelmallisesti pakkauskokoonpano säilyttää valinnan seuraavasti:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: kun `outputStyles` on tyhjä, vanha `cavemanOutputMode.enabled` -asetus liittyy `terse-prose` hen kohdassa `cavemanOutputMode.intensity`. Lohko alkaa sitten `[OmniRoute Output Styles]` -merkillä, johon vanha `applyCavemanOutputMode()` injektori kirjoitti `[OmniRoute Caveman Output Mode]`. Merkin alla oleva teksti vastaa vanhaa lisäystä en, pt-BR, es, de, fr, it, ru, id ja vi; ja ja zh sisältää yhden ylimääräisen välilyönnin ennen boundaries -lausetta. `terse-prose` kääntää kieliksi pt-BR, es, de, fr, it, ru, zh, ja, id ja vi, joten pyyntö, jonka ratkaistu kieli on `hu` saa englanninkielisen tekstin, jossa vanha injektori käytti unkarin kielen.

Tulostustyylinen kielen valinta (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): kun `languageConfig.enabled` on päällä, `autoDetect` ottaa näytteitä ihmisen käyttäjän tekstistä `messages` tai Responses `input` ja suorittaa Caveman-moottorin kielitunnistimen (`detectCompressionLanguage()`). Se lukee uusimman tekstiä sisältävän käyttäjäkehotteen tai ensimmäisen välimuistiin tallennettavan pyynnön yhteydessä, kun `cavemanOutputMode.cacheStableDecision` on päällä. Ilmaisin palauttaa `zh` tekstille, jossa on Han-merkkejä, mutta ei kanaa; muussa tapauksessa se palauttaa sen, mikä seuraavista: `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` ja `id` sisältää eniten vihjeitä, ja `en` kun mikään ei vastaa — -tekstiä, jota se ei voi luokitella, saa englanninkielistä, ei koskaan havaitse `defaultLanguage` `vi` tyyliä, vaikka tekstiä ei koskaan lähetetä `vi`. Kun pyynnössä ei ole ihmisen käyttäjätekstiä tai jos `autoDetect` on pois päältä, `defaultLanguage` on voimassa ja sitten englanti. Kun `languageConfig.enabled` on pois päältä, kieli on englanti — ellei pyyntöön sovelleta pakkausyhdistelmää (pyynnön reititysyhdistelmälle määritetty yhdistelmä tai oletuspakkausyhdistelmä chatCore palaa sisäänrakennetun pinotun liukuhihnan tapauksessa): yhdistelmän käyttäminen ottaa `languageConfig.enabled` käyttöön kyseiselle pyynnölle ja asettaa `defaultLanguage` -kielen, jos se on combo-arvo. combon paketit, muuten yhdistelmän ensimmäinen paketti, jonka oletuksena on `en`), kun taas tallennettu `autoDetect` (oletusarvoisesti päällä) on edelleen voimassa. Caveman-syöttömoottori valitsee sääntöpaketin kielen eri tavalla — tekstiosaa kohden ja, kun automaattinen tunnistus ei ole käytössä, portitettu `enabledPacks` lle.

Tyyli- × -kielimatriisi on kiinnitetty `tests/unit/compression/output-styles-i18n-matrix.test.ts`:llä: jokainen luettelotyyli tarvitsee merkinnän testin `BASELINE_LANGUAGES` ssä; tyylin, joka ei ole kielialueportti, on toimitettava pt-BR-käännös (alueportti `terse-cjk` on vapautettu tästä säännöstä), ellei sitä ole lueteltu kohdassa `KNOWN_ENGLISH_ONLY`, joka voi sisältää vain tyylejä, joissa ei ole käännöksiä ollenkaan. — listattu tyyli, jolla on käännös, läpäisee testin ja tyyli epäonnistuu testissä, kun se menettää kielen, jonka sen `BASELINE_LANGUAGES` -merkintä luetteloi. Jos haluat lisätä tyylin, katso [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Työkalu Tuloksen pakkaus

`compressToolResult()` in `open-sse/services/compression/toolResultCompressor.ts` pakkaa työkalun tuloksen tekstin kanssa** 5 strategiaa** . Se kokeilee niitä tässä järjestyksessä, ja ensimmäinen käytössä oleva strategia, jonka tarkistus vastaa sisältöä, ratkaisee tuloksen:

1. **`fileContent`** : 3 tai useamman rivin sisältö, jossa vähintään yksi rivi alkaa sisennystä huomioimatta `import `, `export `, `function `, `class `, `const `, `let `, `var ` tai `return ` (avainsana plus välilyönti), tai sen `if`, `for` tai `while` jälkeen `(` tai ` (` 5 viimeistä riviä, jossa välimerkki on merkitty.
2. **`grepSearch`** : sisältö, jossa on vähintään yksi rivi muotoa `<path>:<digits>:`, jossa ensimmäistä kaksoispistettä edeltävässä tekstissä ei ole välilyöntejä, säilytetään vain ne rivit, enintään 30, minkä jälkeen seuraa mahdollisten lisäosumien määrä ja vastaavien tiedostojen luettelo; joka toinen rivi pudotetaan. Yksi tällainen rivi riittää käynnistämään strategian, joten aikaleimalla, kuten `12:30:45` alkava lokirivi myös lasketaan.
3. **`shellOutput`** : tulos, joka sisältää ANSI CSI -sekvenssin (`ESC[` sitten numerot tai puolipisteet ja sitten kirjain, kuten värikoodeissa) tai `$` ja välilyönti missä tahansa tekstissä, menettää nämä sekvenssit (muut poistot, kuten `ESC[?25l` tai OSC ikkunan otsikkosekvenssi, säilytetään) ja säilyttää sen viimeiset 50 peräkkäistä riviä. Koska tämä tarkistus suoritetaan ennen `json` ja `errorMessage`, JSON tai virhetuloste, joka sisältää tällaisen `$`, ei koskaan saavuta niitä, kun `shellOutput` on päällä.
4. **`json`** : yli 2 000 merkin JSON hyötykuorma, joka alkaa kirjaimella `{` tai `[` (valinnaisen välilyönnin jälkeen) ja jäsentää, on yhteenveto: yli 7 alkion taulukko säilyttää ensimmäiset 5 ja 2 viimeistä alkiotaan ja kokonaismääränsä, ja objekti säilyttää 20 ensimmäistä avaimensa, ja kunkin taulukon pituus on korvattu sisäkkäisellä objektilla tai taulukolla. ja `{…N keys}` `_remaining_<N>_keys` merkki, joka laskee ensimmäisen 20:n jälkeen pudonneet avaimet. Skalaariarvot kopioidaan kokonaisina, joten enintään 20 avaimen objekti, jossa ei ole sisäkkäisiä arvoja, sisennetään vain uudelleen. — pienennetty yksi lisää merkkejä ja pysyy muuttumattomana.
5. **`errorMessage`** : tulos, joka sisältää missä tahansa ja missä tahansa kirjaimessa `error:`, `error ` (sana, jota seuraa välilyönti, kuten `no error found`), `[error]`, `exception:`, `exception `, `[exception]` tai `traceback` säilyttää ensimmäisen rivinsä, seuraavat 10 riviä ja viimeiset 3, ja niiden välissä on `… [N frames elided] …` merkki. Merkki tulee näkyviin vain, kun yli 13 riviä seuraa ensimmäistä riviä, joten enintään 14 rivin virhetulostusta ei lyhennetä (12 tai 13 rivillä viimeiset 3 riviä on jo säilytetty).

Strategian osumisen jälkeen, vaikka se ei säästä mitään, myöhempiä strategioita ei kokeilla. Kun täsmäytysstrategia ei tallenna arvioituja tunnuksia (pituus ÷ 4 pyöristettynä ylöspäin) — esimerkiksi koodin kaltainen tiedosto, jossa on enintään 25 riviä tai JSON taulukko, jossa on yli 2 000 merkkiä ja jossa on enintään 7 kohdetta — aggressiivinen moottori säilyttää alkuperäisen työkalutuloksen: sekä `compressAggressive()` että `compressAnthropicToolResultBlock()` kun `saved` alla, kun taas `compressToolResult()` itse palauttaa silti kyseisen strategian tuotoksen. Työkalu-tulos -vaihe ei ole viimeinen sana: moottorin varayhteenveto voi silti lyhentää `tool` tai `function` sanomia, jotka ovat yli 8 192 merkkiä (`maxTokensPerMessage`, 2 048, kertaa 4).

#### Milloin käyttää

Työkalun tuloksen pakkaus on aggressiivisen moottorin vaihe 1 (`compressAggressive()` in `open-sse/services/compression/aggressive.ts`), joten se toimii Aggressiivisessa tilassa ja pinotun liukuhihnan `aggressive` -vaiheessa. Se pakkaa OpenAI-muotoiset `tool` ja `function` viestit ja tekstin Anthropic `tool_result` -lohkoissa. Jokaisella strategialla on oma kytkimensä kohdassa `aggressive.toolStrategies`, kaikki oletuksena käytössä. Kojelaudan kytkimet ovat Caveman-sivulla** Edistynyt** Näytä, kun pakkaus on päällä ja oletustila on Aggressiivinen.

### Pinottu putki

Pinottu tila toimii** useita moottoreita peräkkäin** — yleensä RTK ensin (60-90% säästö työkalun tuotosta), sitten Caveman jäljellä olevasta tekstistä (~ 46% syöttösäästöt). Sävellys, se on** 78-95 % kelvollinen alue** (katso yllä olevaa Upstream Savings Mathia): `1 - (1 - 0.60..0.90) × (1 - 0.46)` on ≈ 89 %.

#### Miten se toimii

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Milloin käyttää

Käytä pinottua tilaa:

- Työkaluja vaativat työnkulut (agenttikoodaus, tutkimus)
- Kustannusherkkä eräkäsittely
- Kun tarvitset suurimmat token-säästöt

Pinotut liukuhihnat määritetään yleisen `stackedPipeline` pakkausasetuksen tai reititysyhdistelmälle määritetyn nimetyn pakkausyhdistelmän kautta (katso Yhdistelmäkohtainen ohitus yllä) — ei automaattisen yhdistelmän `modePack` kautta (tämä kenttä vain painottaa automaattisen yhdistelmän mallin valintaa, ja `stacked` ei ole kelvollinen paketin nimi).

---

## Pakkausyhdistelmäkohtaiset ohitukset

Voit ohittaa yleisen pakkaustilan **yhdistelmäkohtaisesti** hienosäätääksesi toimintaa
eri käyttötapauksissa:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Tästä on hyötyä seuraavissa tapauksissa:

- **Koodausyhdistelmät**: Käytä `aggressive`-tilaa pitkissä istunnoissa
- **Nopeat kysymys-vastausyhdistelmät**: Käytä `lite`-tilaa nopeisiin vastauksiin
- **Paljon työkaluja käyttävät yhdistelmät**: Käytä `stacked`-tilaa säästöjen maksimoimiseksi
- **Tuotantoyhdistelmät**: jätä ohitus pois käytöstä välimuistia käyttäville palveluntarjoajille — aina käytössä oleva
  välimuistitietoinen säätö vaihtaa `aggressive`-/`ultra`-tilan automaattisesti `standard`-tilaan
  (valittavaa `cache-aware`-tilaa ei ole)

---

## Katso myös

- [Ympäristöasetukset](../reference/ENVIRONMENT.md) — Pakkauksen ympäristömuuttujat
- [Arkkitehtuuriopas](../architecture/ARCHITECTURE.md) — Pakkausputken sisäinen toiminta
- [Käyttöopas](../guides/USER_GUIDE.md) — Pakkauksen käytön aloittaminen
- [RTK-pakkaus](./RTK_COMPRESSION.md) — RTK-suodattimet, luottamusmalli, varmennusportti ja raakatuotoksen palautus
- [Pakkausmoottorit](./COMPRESSION_ENGINES.md) — Caveman, RTK, pinottu tila, API:t, MCP ja hallintapaneeli
- [Pakkaussääntöjen muoto](./COMPRESSION_RULES_FORMAT.md) — JSON-sääntöpaketin muoto
- [Pakkauksen kielipaketit](./COMPRESSION_LANGUAGE_PACKS.md) — Kielikohtaiset Caveman-säännöt

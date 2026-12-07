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

## Edistyneet pakkausjärjestelmät

Edellä kuvattujen 7 tilan lisäksi (lähde hyväksyy myös tilat `codex-responses` ja
`omniglyph`, joita tämä opas ei käsittele) seuraavissa osioissa käsitellään ominaisuuksia,
jotka toimivat näiden tilojen sisällä tai niiden rinnalla: Tool Result Compression ja Progressive Aging
ovat aggressiivisen moottorin vaiheet 1 ja 2 (Aggressive-tila ja pinotun putken
`aggressive`-vaihe), Stacked Pipeline määrittää Stacked-tilan toiminnan, Cache-Aware Compression
muuttaa `aggressive`- ja `ultra`-tilat `standard`-tilaksi välimuistia käyttäville
palveluntarjoajille pakkauksen ollessa käytössä, ja Caveman Output Mode sekä Output Styles ovat
käyttöönotettavia järjestelmäkehotteen ohjeita, jotka ovat oletusarvoisesti poissa käytöstä
ja muokkaavat mallin tulostetta sen sijaan, että ne pakkaisivat pyynnön.

### Välimuistitietoinen pakkaus

Jotkin palveluntarjoajat (kuten Anthropic kehotteiden välimuistilla) tukevat **kehotteiden välimuistia**,
jonka avulla ne voivat tallentaa kehotteen osia välimuistiin kustannusten ja viiveen vähentämiseksi. Kun
välimuisti on käytössä, aggressiivinen pakkaus voi itse asiassa **heikentää** suorituskykyä,
koska se muuttaa välimuistissa olevia tokeneita ja mitätöi välimuistin.

`cachingAware.ts`-moduuli ratkaisee tämän **tunnistamalla välimuistikontekstin** ja
**muuttamalla pakkausstrategiaa** sen mukaisesti.

#### Näin se toimii

1. **Tunnista välimuistikonteksti** — Etsii pyynnön rungosta `cache_control`-merkintöjä
2. **Tunnista välimuistia käyttävät palveluntarjoajat** — Tarkistaa, tukeeko kohdepalveluntarjoaja välimuistia
3. **Muuta strategiaa** — Muuttaa `aggressive`/`ultra`-tilat `standard`-tilaksi välimuistia käyttäville palveluntarjoajille
4. **Ohita järjestelmäkehote** — Järjestelmäkehotteet tallennetaan yleensä välimuistiin, joten niitä ei pakata

Strategia-apuri palauttaa myös `deterministicOnly`-lipun, mutta suunnitelman muodostaja käyttää
vain strategiaa — mikään myöhempi osa ei tällä hetkellä lue lippua.

#### Esimerkki koodista

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Välimuistimerkintä
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Milloin sitä käytetään

Välimuistitietoinen pakkaus on **aina käytössä** — asetuksia ei tarvita. Se aktivoituu aina,
kun pakkaus on käytössä ja kohdepalveluntarjoaja tukee kehotteiden välimuistia (Anthropic, OpenAI
jne.); eksplisiittisiä `cache_control`-merkintöjä ei tarvita — pelkkä välimuistia käyttävä
palveluntarjoaja käynnistää heikennyksen, eivätkä merkinnät yksinään koskaan tee niin (merkintöjen
tunnistus syöttää välimuistitelemetriaa, ei strategiavalintaa).

OpenRouter lasketaan välimuistia käyttäväksi palveluntarjoajaksi vain `anthropic/*`-malleille: Claude Code -pyynnöt säilyttävät `cache_control`-katkaisukohtansa (enintään 4), ja suojaus säilyttää etuliitteen, kun taas kaikki muut OpenRouter-perheet (`openai/`, `google/`, `qwen/`, …) pysyvät ilman katkaisukohtia ja suojausta.

### Progressiivinen vanheneminen

Pitkiin keskusteluihin kertyy monia viestivuoroja, mutta vanhemmat vuorot muuttuvat vähemmän
olennaisiksi. `progressiveAging.ts`-moduuli **heikentää viestejä vuoroetäisyyden perusteella**
(etäisyys mitataan keskustelun lopusta). Toimitetuilla oletusarvoilla
(`verbatim: 2, light: 2, moderate: 3`):

- **Viimeiset 2 vuoroa (etäisyys ≤ 2)**: Säilytetään sellaisinaan
- **Etäisyys 3**: Caveman-pakkaus (täytesanojen poisto)
- **Etäisyys 4+**: Avustajan viestit tiivistetään; käyttäjän viestit lyhennetään ensimmäiseen
  riviinsä ja rajoitetaan 120 merkkiin; muut roolit jätetään ennalleen. Järjestelmäkehotteet,
  jo vanhentuneet viestit ja uusin käyttäjän viesti säilytetään aina sellaisinaan etäisyydestä
  riippumatta. Mitään ei poisteta kokonaan, ja
  `light`-alueeseen ei toimitetuilla oletusarvoilla päädytä (`light` on sama kuin
  `verbatim`).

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
  verbatim: 3, // viimeiset 3 vuoroa: sellaisinaan
  light: 8, // etäisyys <= 8: kevyt pakkaus
  moderate: 20, // etäisyys <= 20: caveman-pakkaus
  fullSummary: 5, // tyypin vaatima, mutta alueiden määrityskoodi ei lue tätä
  // etäisyys > 20: tiivistetty (avustaja) / ensimmäinen rivi säilytetään (käyttäjä)
});

// saved = säästettyjen tokenien määrä
```

#### Milloin sitä käytetään

Progressiivinen vanheneminen on **aina käytössä** `aggressive`-tilassa — se on
`compressAggressive()`-funktion vaihe 2. Ultra-tila ei suorita sitä. Se on
erityisen tehokas seuraavissa:

- Pitkäkestoiset koodausistunnot
- Useita päiviä kestävät keskustelut
- Agenttimaiset työnkulut, joissa on paljon työkalukutsuja

### Caveman-tulostustila

Caveman-tulostustila lisää **järjestelmäkehotteen ohjeita**, joissa mallia pyydetään tuottamaan
niukkaa tulostetta — `lite`-taso pyytää ytimekkäitä vastauksia, joissa säilytetään kokonaiset
lauseet, `full` pyytää sitä "vastaamaan ytimekkäästi kuin älykäs luolamies", ja `ultra` pyytää
sähkösanomatyylistä tulostetta; ohjeet ovat vain pyyntöjä eivätkä voi taata lopputulosta. Pyynnöt
saavat ne `applyOutputStyles()`-funktion kautta (`open-sse/services/compression/outputStyles/apply.ts`):
`open-sse/handlers/chatCore.ts` ratkaisee ensin valinnan taaksepäin yhteensopivalla sovittimella
(`resolveOutputStyleSelection()` tiedostossa
`open-sse/services/compression/outputStyles/backCompat.ts`), joka niin kauan kuin
`outputStyles` on tyhjä, yhdistää käytössä olevan `cavemanOutputMode`-tilan `terse-prose`-tulostustyyliin
osoitteessa `cavemanOutputMode.intensity` (katso jäljempänä Back-compat); kun `outputStyles`
-valinta ei ole tyhjä, sitä käytetään sellaisenaan, eikä `cavemanOutputMode.enabled`- ja
`intensity`-asetuksilla ole sen jälkeen vaikutusta, mutta sen `autoClarity`-kytkin on edelleen
käytössä. `outputMode.ts` sisältää ohjetekstit (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), sisällön
ohituksen ja sijoitteluapurin, jota injektointi käyttää; sen oma
`applyCavemanOutputMode()`-injektori ei ole tuotantokoodin kutsuma.

#### Näin se toimii

Tämä tila ei pakkaa syötettä. Se lisää ohjelohkon järjestelmäkehotteeseen
(katso alta kohta Miten injektointi toimii), ja pyynnölle valittu syötteen pakkaustila
suoritetaan edelleen sen jälkeen rungolle, joka nyt sisältää lohkon. Ennen kaikille
tasoille yhteistä rajauslauseketta englanninkielinen `full`-taso kuuluu näin:

> "Vastaa ytimekkäästi kuin älykäs luolamies. Jätä artikkelit (a/an/the), täytesanat (just/really/basically/actually/simply), kohteliaisuudet ja lieventävät ilmaukset pois. Katkelmat ovat OK. Käytä lyhyitä synonyymejä (big, ei extensive; fix, ei implement). Säilytä kaikki tekninen sisältö sekä koodi, virheet, URL-osoitteet ja tunnisteet täsmälleen."

Tämä toimii erityisen hyvin seuraavissa:

- Koodin generointi (ytimekkäämpi tuloste = vähemmän tokeneita)
- Nopeat kysymykset ja vastaukset (monimutkaisia selityksiä ei tarvita)
- Eräkäsittely (läpimenon maksimointi)

#### Milloin tätä käytetään

Luolamiestulostustila on **valinnainen**. Kun pakkaus on käytössä (`enabled: true`, Compression Settings -sivun pääkytkin
on käytössä), ota se käyttöön asetuksella `cavemanOutputMode.enabled`; `intensity`
valitsee vaihtoehdon `lite`, `full` tai `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Pakkausyhdistelmän **Output Mode** -kytkin (`outputMode`, taso asetuksessa
`outputModeIntensity`) asettaa saman kytkimen niiden pyyntöjen osalta, joihin yhdistelmä
sovelletaan, ja `omniroute_set_compression_engine` MCP-työkalu kirjoittaa arvon sen
boolean-argumentin `outputMode` kautta. Tyhjästä poikkeava `outputStyles`-valinta
ohittaa tämän kytkimen. Hallintapaneelissa **Terse prose** -tulostustilan käyttöönotto
injektoi saman lohkon (katso alta kohta Tulostustilat).

### Tulostustilat (luettelo)

Yllä kuvattu luolamiestulostustila on **vanha yhden tyylin polku**. Vaihe 4 yleistää
sen yhdisteltävien tulostustyylien luetteloksi: `OUTPUT_STYLE_CATALOG` tiedostossa
`open-sse/services/compression/outputStyles/catalog.ts`. Kukin tyyli on
järjestelmäkehotteen ohje, joka pyytää mallia itse tuottamaan kevyempää tulostetta;
tyylejä voi ottaa käyttöön yhdessä, ja ne injektoidaan luettelon mukaisessa järjestyksessä.

| Tyyli                                | `id`            | Mitä se tekee                                                                                                                                                                                                                                                                                                 | Ohjekielet                                    |
| ------------------------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Ytimekäs proosa                      | `terse-prose`   | Poistaa täytesanat, artikkelit ja lieventävät ilmaukset; säilyttää teknisen sisällön täsmällisenä. Sama teksti kuin vanhassa luolamiestulostustilassa (viitataan, ei kirjoiteta uudelleen).                                                                                                                   | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Vähemmän koodia                      | `less-code`     | YAGNI-portaat: pienin toimiva muutos, ei pyytämättömiä abstraktioita.                                                                                                                                                                                                                                         | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Poninhäntä (laiska seniorikehittäjä) | `ponytail`      | "Paras koodi on koodi, jota ei koskaan kirjoitettu": uudelleenkäyttö > uudelleenkirjoitus, juurisyy > oire, lyhyin toimiva diff.                                                                                                                                                                              | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Minulla on ADHD (toiminta ensin)     | `i-have-adhd`   | Toiminta ensin (komento/polku/koodikatkelma ennen proosaa), numeroidut rajatut vaiheet, YKSI konkreettinen seuraava vaihe, ei alustusta/kertausta/lopetusta. Mukautettu lähteestä [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                                          | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop-käyttöliittymäsuodatin      | `antislop-ui`   | Jokaisen visuaalisen tekniikan on läpäistävä tarkoitustesti (hierarkia, identiteetti, luettavuus); ei oletusarvoisia liukuvärejä/lasi-/hehkutehosteita, rajattu paletti, ei mallipohjaisia asetteluja. Molemmat antislop-tyylit lisäävät rajauksen, joka kieltää toimimattomat ohjaimet ja keksityt väitteet. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop-teksti- ja ihmisyyssuodatin | `antislop-copy` | Täsmällinen teksti (ei ajatusviivaa, yleisiä toimintakehotteita, muotisanoja, chatbotin lopetuksia tai keksittyjä faktoja) sekä ihmisiä koskevat säännöt: WCAG AA -kontrasti, näkyvä kohdistus, näppäimistökäyttö, tyhjät/lataus-/virhetilat, mobiilin uudelleenjärjestyminen.                                | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Ytimekäs CJK (文言)                  | `terse-cjk`     | Vastaa `full`-/`ultra`-tasolla klassisella kiinalla (文言); `lite` pyytää vain lyhyitä vastauksia ilman funktiosanoja, kohteliaisuuksia tai koristeellisuutta.                                                                                                                                                | zh (locale-rajoitettu, katso alta)            |

Jokainen tyyli sisältää kolme intensiteettitasoa — `lite`, `full`, `ultra` — ja jokainen taso
päättyy yhteiseen rajauslausekkeeseen (`SHARED_BOUNDARIES` tiedostossa `outputMode.ts`), joka
säilyttää koodilohkot, tiedostopolut, komennot, virheet ja URL-osoitteet täsmälleen. Tyylien
`terse-prose` ja `terse-cjk` tasoteksteissä tähän luetteloon lisätään tunnisteet.

`terse-cjk` on kielialueen perusteella rajoitettu arvoon `zh` kahdessa paikassa. Compression Settings -sivulla
sen rivi näytetään vain, kun hallintapaneelin käyttöliittymän kieli on kiina (`zh-CN` tai `zh-TW`), ja
`applyOutputStyles()` injektoi sen vain, kun pyynnön ratkaistu kieli (katso alta kohta Kielen
valinta) on `zh`. Rivin piilottaminen ei poista tallennettua `terse-cjk`-valintaa:
asetusten API hyväksyy minkä tahansa tyylitunnisteen, ja muiden tyylien tallentaminen sivulla
säilyttää sen. Pyynnön aikana `applyOutputStyles()`-kielitarkistus on ainoa kielialueen rajoitus.

#### Miten injektointi toimii

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) ratkaisee
valinnan luettelon perusteella (tuntemattomat tunnisteet ja väärän kielialueen tyylit
poistetaan, eikä siitä aiheudu koskaan virhettä; jos valinta ei ratkaise yhtään tyyliä,
runko säilyy muuttumattomana ja ohitetaan tilassa `no_styles`), yhdistää valitut ohjeet
luettelon mukaisessa järjestyksessä, lisää rajalausekkeen **kerran** (sekä turvalausekkeen,
`SAFETY_BOUNDARIES` tai sen käännöksen, kun `less-code` tai `ponytail` on valittuna) ja
aloittaa lohkon yhdellä idempotenssimerkinnällä (`[OmniRoute Output Styles]`), joten
uudelleenkäyttö ei tee mitään. Kun ratkaistulla kielellä (katso Kielivalinta jäljempänä)
on käännös, englanninkielisen tekstin sijaan lisätään lokalisoitu ohje.

Rungossa, jossa on ei-tyhjä `messages`-taulukko, idempotenssitarkistus suoritetaan ennen
sisällön ohitusta: kun `[OmniRoute Output Styles]` -merkintä on jo ylimmän tason
`system`-kentässä (merkkijonona tai sisältölohkojen taulukkona) tai järjestelmäviestissä,
jonka sisältö on merkkijono, runko jätetään muuttumattomaksi tilassa `already_applied`,
eikä avainsanatarkistusta suoriteta. Muussa tapauksessa sisältöohitus
(`shouldBypassCavemanOutputMode()` tiedostossa
`open-sse/services/compression/outputMode.ts`) tarkistaa kolmen viimeisen viestin tekstin
niiden roolista riippumatta ja ohittaa tyylit koko vuorolta, jos teksti vastaa sen
turvallisuuteen, peruuttamattomaan toimintaan tai tarkennukseen liittyviä avainsanoja tai
järjestyksestä riippuvaa sarjaa: `first`, `then`, `after that`, `before`, `rollback` tai
`backup`, joita seuraa 240 merkin sisällä jokin seuraavista: `delete`, `drop`, `migrate`,
`deploy` tai `release`. Ohitus suoritetaan, kun **Auto-Clarity Bypass** -valinta
(`cavemanOutputMode.autoClarity`, oletusarvoisesti käytössä) on päällä; valinnan
poistaminen käytöstä ohittaa avainsanatarkistuksen.

Kun ohitus päästää vuoron läpi, `placeSystemInstruction()` (sama tiedosto), joka ei
koskaan luo uutta `messages[0]`-alkiota, sijoittaa lohkon ensimmäiseen löytämäänsä
seuraavista:

1. Johtava järjestelmäviesti, jonka sisältö on merkkijono: lohko lisätään sen tekstin perään.
2. Ylimmän tason `system`-kenttä: lohko lisätään merkkijonon tekstin perään tai sisältölohkojen taulukkoon lisätään uusi tekstilohko.
3. Ensimmäinen myöhempi järjestelmäviesti, jonka sisältö on merkkijono: lohko lisätään sen tekstin perään.
4. Mikään edellä mainituista ei täyty: lohko lisätään uuteen järjestelmäviestiin `messages`-taulukon loppuun.

Rungossa, jossa ei ole `messages`-taulukkoa (tai jossa se on tyhjä), sisältöohitusta ei
suoriteta eikä ylimmän tason `system`-kenttää tarkastella. Lohko lisätään merkkijonona
olevan `instructions`-kentän tekstin perään, paitsi jos kentässä on jo
`[OmniRoute Output Styles]` -merkintä, jolloin runko jätetään muuttumattomaksi tilassa
`already_applied`. Kun rungossa ei ole merkkijonona olevaa `instructions`-kenttää mutta
siinä on `input` (merkkijono tai taulukko), lohkosta tulee `instructions`, ja se korvaa
kentän aiemman muun kuin merkkijonoarvon. Runko, jossa ei ole merkkijonona olevaa
`instructions`-kenttää eikä merkkijonoa tai taulukkoa sisältävää `input`-kenttää, jätetään
muuttumattomaksi ja ohitetaan tilassa `no_messages`.

#### Käyttöönotto

Kojelaudassa: **Compression Context → Compression Settings**
(`/dashboard/context/settings`), Output styles -osio: yksi rivi kutakin tyyliä kohti,
ja jokaisella rivillä käytöstä poistamisen ja käyttöön ottamisen valitsin sekä
tasovalitsin. Tyylit lisätään vain, kun pakkaus itsessään on käytössä (sivun
päävalitsin `enabled`). **Auto-Clarity Bypass** -valitsin on **Caveman**-sivulla
(`/dashboard/context/caveman`) sen **Output Mode** -kortissa. Ohjelmallisesti
pakkausasetukset tallentavat valinnan seuraavasti:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Taaksepäinyhteensopivuus: kun `outputStyles` on tyhjä, vanha
`cavemanOutputMode.enabled`-asetus yhdistetään tyyliin `terse-prose` arvolla
`cavemanOutputMode.intensity`. Lohko alkaa tällöin merkinnällä
`[OmniRoute Output Styles]`, kun taas vanha `applyCavemanOutputMode()`-lisääjä kirjoitti
merkinnän `[OmniRoute Caveman Output Mode]`. Merkinnän alapuolinen teksti vastaa vanhaa
lisäystä kielissä en, pt-BR, es, de, fr, it, ru, id ja vi; kielissä ja ja zh siinä on
yksi ylimääräinen välilyönti ennen rajalauseketta. `terse-prose` käännetään kielille
pt-BR, es, de, fr, it, ru, zh, ja, id ja vi, joten pyynnössä, jonka ratkaistu kieli on
`hu`, käytetään englanninkielistä tekstiä siellä, missä vanha lisääjä käytti unkarinkielistä
tekstiä.

Tulostustyylin kielivalinta (`resolveOutputStyleLanguage()` tiedostossa
`outputStyles/apply.ts`): kun `languageConfig.enabled` on käytössä, `autoDetect` poimii
pyynnön `messages`-taulukosta viimeisimmän tekstisisältöisen käyttäjäviestin
(merkkijonosisältö tai sen sisältöosien `text`) ja suorittaa sille Caveman-moottorin
tunnistimen (`detectCompressionLanguage()`). Tunnistin palauttaa arvon `zh`, jos tekstissä
on Han-merkkejä mutta ei kana-merkkejä; muussa tapauksessa se palauttaa sen arvoista
`it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` ja `id`, jolla on eniten osumia
tunnistusvihjeisiin, ja `en`, jos osumia ei ole. Teksti, jota se ei pysty luokittelemaan,
saa englannin, ei koskaan arvoa `defaultLanguage`, eikä `vi`-kieltä koskaan tunnisteta,
vaikka tyylit sisältävät `vi`-tekstiä. Responses API -runko säilyttää vuoronsa
`input`-kentässä, jota ei oteta näytteeksi, joten se saa arvon `defaultLanguage` ja sen
jälkeen englannin. Kun missään `messages`-taulukon käyttäjäviestissä ei ole tekstiä tai
kun `autoDetect` on poistettu käytöstä, käytetään arvoa `defaultLanguage` ja sen jälkeen
englantia. Kun `languageConfig.enabled` on poistettu käytöstä, kieli on englanti — paitsi
jos pyyntöön sovelletaan pakkausyhdistelmää (pyynnön reititysyhdistelmälle määritettyä
yhdistelmää tai oletusarvoista pakkausyhdistelmää, johon chatCore turvautuu sisäänrakennetun
pinotun käsittelyketjun yhteydessä): yhdistelmän käyttäminen ottaa
`languageConfig.enabled`-asetuksen käyttöön kyseistä pyyntöä varten ja määrittää
`defaultLanguage`-arvon yhdistelmän kielipaketeista (tallennettu arvo, jos se on jokin
yhdistelmän paketeista, muuten yhdistelmän ensimmäinen paketti, joka on oletusarvoisesti
`en`), mutta tallennettu `autoDetect`-asetus (oletusarvoisesti käytössä) on edelleen
voimassa. Caveman-syötemoottori valitsee sääntöpakkauksen kielen eri tavalla — kunkin
tekstiosan perusteella ja automaattisen tunnistuksen ollessa poistettuna
`enabledPacks`-asetuksen rajaamana.

Tyylien × kielten matriisi määritellään tiedostossa
`tests/unit/compression/output-styles-i18n-matrix.test.ts`: jokaisella luettelon tyylillä on oltava
merkintä testin `BASELINE_LANGUAGES`-kohdassa; tyylin, jota ei ole rajattu locale-kohtaisesti, on
toimitettava pt-BR-käännös (locale-kohtaisesti rajattu `terse-cjk` on vapautettu tästä säännöstä),
ellei sitä ole lueteltu kohdassa `KNOWN_ENGLISH_ONLY`, joka voi sisältää vain tyylejä, joilla ei ole
lainkaan käännöksiä — jos luettelossa olevalla tyylillä on yksikin käännös, testi epäonnistuu; testi
epäonnistuu myös, jos tyyliltä puuttuu kieli, jonka sen `BASELINE_LANGUAGES`-merkintä luettelee.
Lisätietoja tyylin lisäämisestä on kohdassa
[EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Työkalutulosten pakkaus

Tiedoston `open-sse/services/compression/toolResultCompressor.ts`
`compressToolResult()` pakkaa työkalutulosten tekstin **5 strategialla**. Se kokeilee niitä tässä
järjestyksessä, ja ensimmäinen käytössä oleva strategia, jonka tarkistus vastaa sisältöä, määrittää
tuloksen:

1. **`fileContent`**: vähintään 3 rivin sisältö, jossa vähintään yksi rivi aloittavasta
   sisennyksestä riippumatta alkaa muodolla `import `, `export `, `function `, `class `,
   `const `, `let `, `var ` tai `return ` (avainsana ja välilyönti), tai alkaa muodolla `if`,
   `for` tai `while`, jota seuraa `(` tai ` (`, säilyttää ensimmäiset 20 ja viimeiset 5 riviä ja
   merkitsee väliin jäävän keskiosan.
2. **`grepSearch`**: sisältö, jossa on vähintään yksi muotoa `<path>:<digits>:` oleva rivi ja
   jossa ensimmäistä kaksoispistettä edeltävässä tekstissä ei ole tyhjemerkkejä, säilyttää vain
   nämä rivit (enintään 30), minkä jälkeen ilmoitetaan mahdollisten muiden osumien määrä ja
   osuneiden tiedostojen luettelo; kaikki muut rivit poistetaan. Yksi tällainen rivi riittää
   käynnistämään strategian, joten myös aikaleimalla, kuten `12:30:45`, alkava lokirivi lasketaan
   mukaan.
3. **`shellOutput`**: tuloste, joka sisältää ANSI CSI -jakson (`ESC[` ja sen jälkeen numeroita tai
   puolipisteitä ja sitten kirjain, kuten värikoodeissa) tai tekstissä missä tahansa kohdassa
   `$`-merkin ja sitä seuraavan tyhjemerkin, poistaa nämä jaksot (muut escape-jaksot, kuten
   `ESC[?25l`, tai OSC-ikkunan otsikon jakso, säilytetään) ja säilyttää viimeiset 50 riviä,
   peräkkäiset toistuvat rivit yhdistettyinä. Koska tämä tarkistus suoritetaan ennen strategioita
   `json` ja `errorMessage`, JSON- tai virhetuloste, joka sisältää tällaisen `$`-merkin, ei koskaan
   päädy niihin, kun `shellOutput` on käytössä.
4. **`json`**: yli 2 000 merkkiä pitkä JSON-hyötykuorma, joka alkaa valinnaisen tyhjemerkin
   jälkeen merkillä `{` tai `[` ja jonka jäsennys onnistuu, tiivistetään: yli 7 alkion taulukosta
   säilytetään ensimmäiset 5 ja viimeiset 2 alkiota sekä kokonaismäärä, ja oliosta säilytetään
   ensimmäiset 20 avainta. Jokainen sisäkkäinen olio- tai taulukkoarvo korvataan
   `{…N keys}` -paikanvaraajalla (taulukossa N on sen pituus), ja
   `_remaining_<N>_keys`-merkki ilmoittaa ensimmäisten 20 avaimen jälkeen poistettujen avainten
   määrän. Skalaariset arvot kopioidaan kokonaisina, joten enintään 20 avaimen olio, jolla ei ole
   sisäkkäisiä arvoja, vain sisennetään uudelleen — tiivistetty versio saa lisää merkkejä ja
   säilyy muuttumattomana.
5. **`errorMessage`**: tuloste, joka sisältää missä tahansa ja kirjainkoosta riippumatta jonkin
   seuraavista: `error:`, `error ` (sanaa seuraava välilyönti, kuten ilmauksessa `no error found`),
   `[error]`, `exception:`, `exception `, `[exception]` tai `traceback`, säilyttää ensimmäisen rivin,
   seuraavat 10 riviä ja viimeiset 3 riviä. Niiden väliin jäävät rivit korvataan merkillä
   `… [N frames elided] …`. Merkki lisätään vain, kun ensimmäisen rivin jälkeen on yli 13 riviä,
   joten enintään 14 rivin virhetulostetta ei lyhennetä (12 tai 13 rivin tapauksessa viimeiset 3
   riviä toistavat jo säilytettyjä rivejä).

Kun strategia täsmää, myöhempiä strategioita ei kokeilla, vaikka osumasta ei syntyisi säästöä.
Kun täsmäävä strategia ei säästä arvioituja tokeneita (pituus ÷ 4, pyöristettynä ylöspäin) —
esimerkiksi koodimainen tiedosto, jossa on enintään 25 riviä, tai yli 2 000 merkkiä pitkä JSON-
taulukko, jossa on enintään 7 alkiota — aggressiivinen moottori säilyttää alkuperäisen
työkalutuloksen: molemmat kutsujat (`compressAggressive()` ja
`compressAnthropicToolResultBlock()`) säilyttävät alkuperäisen, kun `saved` on 0 tai pienempi,
kun taas `compressToolResult()` palauttaa edelleen kyseisen strategian tuloksen. Työkalutulosvaihe
ei ole viimeinen sana: moottorin varatiivistäjä voi edelleen lyhentää `tool`- tai `function`-viestin,
jonka pituus ylittää 8 192 merkkiä (`maxTokensPerMessage`, 2 048, kerrottuna neljällä).

#### Milloin tätä käytetään

Työkalutulosten pakkaus on aggressiivisen moottorin vaihe 1
(`compressAggressive()` tiedostossa `open-sse/services/compression/aggressive.ts`), joten sitä
käytetään Aggressive-tilassa ja pinotun putken `aggressive`-vaiheessa. Se pakkaa OpenAI-muotoiset
`tool`- ja `function`-viestit sekä Anthropicin `tool_result`-lohkojen tekstin. Jokaisella
strategialla on oma kytkimensä kohdassa `aggressive.toolStrategies`, ja kaikki ovat oletusarvoisesti
käytössä. Hallintapaneelissa kytkimet ovat Caveman-sivun **Advanced**-näkymässä, kun pakkaus on
käytössä ja oletustila on Aggressive.

### Pinottu putki

Pinottu tila suorittaa **useita moottoreita peräkkäin** — yleensä ensin RTK:n
(60–90 % säästö työkalutulosteessa) ja sen jälkeen Cavemanin jäljelle jäävälle tekstille (noin
46 % säästö syötteessä). Yhdessä tämä tarkoittaa **78–95 %:n soveltuvaa vaihteluväliä** (katso
edellä oleva Upstream Savings Math): `1 - (1 - 0.60..0.90) × (1 - 0.46)` on keskimäärin ≈89 %.

#### Miten se toimii

```
Syöte (1000 tokenia)
  → RTK (komentotietoinen suodatin) → 200 tokenia
    → Caveman (täytetekstin poisto) → 108 tokenia
  → Tuloste (108 tokenia, ~89 % säästö)
```

#### Milloin tätä käytetään

Käytä pinottua tilaa seuraavissa tilanteissa:

- Työkaluvaltaisissa työnkuluissa (agenttimuotoinen koodaus, tutkimus)
- Kustannusherkässä eräkäsittelyssä
- Kun tarvitset suurimman mahdollisen tokenisäästön

Pinotut putket määritetään globaalin `stackedPipeline`-pakkausasetuksen kautta tai nimetyn
pakkausyhdistelmän kautta, joka on määritetty reititysyhdistelmälle (katso edellä oleva
Per-Combo Override) — ei automaattisen yhdistelmän `modePack`-kentän kautta (tämä kenttä vain
painottaa automaattisen yhdistelmän mallivalintaa uudelleen, eikä `stacked` ole kelvollinen
paketin nimi).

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

# 🗜️ Prompt Compression Guide — OmniRoute (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Säästöt riippuvat moottorista ja kunkin pyynnön kelvollisesta sisällöstä. Katso [README-pakkauksen yleiskatsaus](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Ota pakkaus käyttöön ja tarkista se

1. Avata** Dashboard → Context → Asetukset** . Nopea puristus ja moottori sammuttaa aluksen. Ota kehotepakkaus käyttöön ja valitse sitten haluamasi moottorit. Valitse esimerkiksi** Vastaustyökalun tulos** tuetut työkalutulokset Responses API:ssä tai**RTK** kohinaa komentolähtöä varten.
2. Tarkista** Tehokas putkisto** mihin tavallinen pyyntö käyttää. Oletuksena tavalliset pyynnöt käyttävät turvasuunnitelmaa, kunnes operaattori hyväksyy sen. Ota käyttöön** Salli häviöllinen pakkaus ilman asiakasotsikkoa** kun haluat määrittää häviölliset vaiheet ilman, että jokaista asiakasta vaihdetaan. Voit määrittää tämän käytännön ennen kuin otat pakkauksen käyttöön. Kun häviölliset vaiheet sallitaan, Lite voi lyhentää aiemmat työkalutulokset oletuksena 2 000 merkkiin. Poista Liten katkaisu käytöstä avaamalla Lite-sivu ja sammuttamalla se** Katkaise pitkän työkalun tulokset ennakoivasti** .
3. Lähetä pyyntö sopivalla sisällöllä ja tarkista** Dashboard → Analytics → Compression** . Lyhyt kehotus tai työkalun tulos, jota moottori suojaa, ei voi säästää mitään edes moottorin käydessä.** Tehokas putkisto** kertoo, mitkä moottorit on valittu; analytics kertoo, mitä he säästivät. HTTP-pyynnössä `X-OmniRoute-Compression`-vastausotsikko, kun se on olemassa, identifioi valitun tilan ja lähteen.

**Päivitys 3.8.56:sta:** Tämä julkaisu vaatii [asiakkaan ohituksen](#per-request-override) häviöllisille vaiheille, vaikka niiden kytkimet ovat päällä. 3.8.57:ssä kojelaudan käyttöönotto on oletuksena pois päältä, joten nykyiset asennukset, joissa on jo valittu pakkaus- ja häviölliset moottorit, käyttävät turvasuunnitelmaa tavallisille pyynnöille päivityksen jälkeen, kunnes käyttäjä kääntyy** Salli häviöllinen pakkaus ilman asiakasotsikkoa** päällä. Tämä ei vaikuta sivustoihin, jotka jättävät pakkaamisen pois päältä.

## Yleiskatsaus

OmniRoute käyttää valittua kehotepakkausliukuhihnaa** ennen** pyyntöjen lähettäminen alkupäässä.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Pakkaustilat

### Pois

Ei käytetty pakkausta. Kaikki viestit kulkevat läpi ennallaan.

### Yksinkertaistettu tila (~ 15 % säästö, < 1 ms latenssi)

Lite puhdistaa muotoilun ja voi katkaista aiemmat työkalutulokset, kun `compressToolResults` on käytössä. Turvasuunnitelma käyttää Litea `compressToolResults: false` kanssa ja säilyttää ainutlaatuisen työkalun tulostuksen sanatarkasti.

| Tekniikka                | Kuvaus                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Yhdistä peräkkäiset tyhjät rivit ja välilyönnit                                        |
| `dedupSystemPrompt`      | Poista päällekkäiset järjestelmäviestit                                                |
| `compressToolResults`    | Lyhennä aiemmat työkalutulokset Lite-korkkiin, kun häviölliset vaiheet ovat sallittuja |
| `removeRedundantContent` | Poista toistetut ohjeet                                                                |
| `replaceImageUrls`       | Lyhennä base64-kuvadataa URIs                                                          |

**Paras:** Aina käytössä, turvallisuuden kannalta kriittisiä työnkulkuja.

### ~(30 % säästö)

[Cavemanin](https://github.com/JuliusBrussee/caveman) inspiroima — poistaa täytesanat ja monisanaiset lausekkeet säilyttäen samalla merkityksen:

- Poistaa täytesanat ("ole hyvä", "periaatteessa", "todella")
- Tiivistää monisanaiset lauseet ("jotta" → "to", "seurauksena" → "koska")
- Raivaa kohtelias kehystys ("Mietin, voisitko...", "Olisiko mahdollista...")
- Säilyttää epäilyksen sanat ("todennäköisesti", "luulen niin"), koska niiden leikkaaminen esittää arvauksen tosiasiana
- 30 + regex-sääntöä, jotka on viritetty koodauskehotteita varten

**Paras:** Päivittäiset koodaustyönkulut, kustannustietoiset tiimit.

### Aggressiivinen tila (~ 50 %)

Älykäs historianhallinta pitkille istunnoille:

- **Viesti ikääntyminen** — vanhemmat viestit pakataan asteittain
- **Työkalun tuloksen pakkaus** — pitkät työkalun ulostulot katkaistuina tai eliminoituina (first/last viivat, täsmäytysviivan suodatus, JSON näppäintiivistys)
- **Rakenteelliset eheyssuojat** — varmistaa, että `tool_use` + `tool_result`-parit pysyvät johdonmukaisina
- **Kontekstiikkunan tietoisuus** — noudattaa mallikohtaisia tunnusrajoja

**Paras:** Laajennetut virheenkorjausistunnot, suuret koodikannat.

### Ultra Mode (~ 75% säästö)

Suurin pakkaus tokenkriittisissä skenaarioissa:

- **Heuristinen karsiminen** —-pisteisiin perustuva proosan leikkaaminen
- **Rakenteen säilyttäminen** — aidatut koodilohkot, rivikoodi, URLs ja tunnisteet on haudattu ja ommeltu uudelleen sanatarkasti, ei koskaan leikattu
- **Valinnainen SLM-taso** — pieni paikallinen malli voi tarkentaa luumua, kun se on määritetty
- Aggressiivisesta tilasta riippumaton: se ei suorita viestien vanhentamista, työkalun tulosten pakkausta tai varayhteenvetoa (vain SLM-tason vika voi reitittää varakierron aggressiivisen läpi)

**Paras:** Kun törmäät kontekstin rajoihin toistuvasti.

### RTK-tila (60-90 % ylävirtaan)

RTK-tila on optimoitu monisanaisille työkalutuloille, jotka näkyvät koodausagentin istunnoissa:

- Tunnistaa command/output-luokat, kuten `git status`, `git diff`, `git log`, testiajot, TypeScript/Vite/Webpack-koontit, ESLint/Biome/Prettier, npm audit/installs, Docker-lokit, infra-ulostulot ja yleiset komentotulokset
- Käyttää JSON suodatinpaketteja `open-sse/services/compression/engines/rtk/filters/` ltä
- Tuo RTK TOML-skeema v1 -suodattimet projektitiedostoista tai maailmanlaajuisista `filters.toml` tiedostoista sekä projektitiedostojen sisäisen testitarkistuksen ja luottamuksen portin avulla
- Toimitetaan 56 sisäänrakennettua suodatinta, joissa on sisäänrakennetut tarkistusnäytteet
- Poistaa ANSI-ohjausjaksot, etenemispalkit, toistuvat viivat ja ei-toimivia kohinoita
- Säilyttää epäonnistumiset, virheet, varoitukset, muuttuneet tiedostot, yhteenvedot ja pitkän tulosteen lopputuloksen
- Tukee luotettavia projektisuodattimia, globaaleja suodattimia ja valinnaista redigoitua raakatulosteen palautusta

**Paras:** Agenttiistunnot shell-, build-, testi-, git-, grep- ja tiedostojen ulostulotranskripteillä.

### Pinottu tila (78–95 % kelvollinen alue)

Pinottu tila käyttää useita moottoreita järjestyksessä. Sisäänrakennettu** Normaalit säästöt** profiili alkaa kirjaimella `session-dedup → lite`. Esimerkki pinosta meluisalle työkalutulostukselle ja monisanaiselle proosalle on:

```txt
RTK -> Caveman
```

Tämä järjestys pitää terminal/tool ulostulon ensin kompaktina ja käyttää sitten Caveman-semanttista kondensaatiota jäljellä olevaan luonnollisen kielen kehotteeseen. Pinotut liukuhihnat voidaan määrittää maailmanlaajuisesti tai reitityskomboihin määritettyjen pakkausyhdistelmien avulla.

**Paras:** Sekakonteksti, jossa on suuria työkalulokeja sekä ihmisten ohjeita tai avustajan yhteenvetoja.

---

## Upstream Savings Math

OmniRoute dokumentoi pakkaussäästöt kahdesta lähteestä: alkupään projektin vertailuarvoista ja OmniRoute:n omasta moottorikoostumuksesta.

| Lähde        | Tässä käytetty ylävirran README numero                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Luolaihminen | `~75%` vähemmän lähtötunnisteita, `65%` benchmark keskimääräiset tuotossäästöt, `22-87%`-alue ja `~46%`-syötteen pakkaustyökalu |
| RTK          | `60-90%` komento-säästöt; näyteistunnon `~118,000 -> ~23,900` -tunnukset tai `79.7%` tallennettu (`~80%`)                       |

Päällekkäisiä tool/context-hyötykuormia varten RTK ja Caveman-esimerkissä moottorit pinotaan:

```txt
RTK -> Caveman
```

Yhdistetyt säästöt ovat moninkertaisia, eivät additiivinen:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Tämä `78-95%` luku pätee, kun sekä RTK että Caveman voivat vähentää samaa input/context hyötykuormaa. Caveman-vasteen lähtötila on erillinen: kun se on käytössä, käytä Cavemanin omia lähtösäästöjä (`65%` keskiarvo, `~75%`-otsikko, `22-87%`-alue). Laskutuksen kokonaissäästöt riippuvat prompt/output yhdistelmästäsi.

### Mitä "kelpoinen" oikeastaan tarkoittaa

Otsikon 15–95 prosentin vaihteluväli on todellinen, mutta se koskee vain** tarpeeton tai monisanainen** sisältö — toistuvia virherivejä, rakennusloki, joka lähettää saman varoituksen, ylisuuri `grep` /file-read-vedos. Se tekee** ei** tarkoittaa, että jokainen pyyntö säästää niin paljon.

Varmistettu empiirisesti (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): `stacked` (RTK + Caveman) ajetaan antrooppisen muodon `tool_result` lohkoa vastaan, joka sisältää 300 tuotettua identtistä virheviivaa** 95,93 % merkkien säästö / 96,26 % merkkien säästö** — selvästi mainostetulla alueella. Mutta sama liukuhihna, joka suoritetaan normaalia, ei-redundanttia työkalutulostusta vastaan (puhdas `grep`-osumaluettelo, lyhyt tiedoston luku, tavallinen keskusteluteksti) tuottaa oikein** lähes nollan säästöjä** , koska mitään toistuvaa poistettavaa ei ole ja `validateCompression()` (`validation.ts`) kieltäytyy lähettämästä uudelleenkirjoitusta, joka pudottaisi tai muuttaisi koodilohkoja, URLs, otsikoita, versioita tai ALL-CAPS-vakiotunnisteita.

Tämä on odotettua, turvallista toimintaa, ei vikaa: koodausistunto, jossa enimmäkseen reads/greps puhtaita tiedostoja, säästää kokonaisuutena vaatimattomat, vaikka pakkaus olisi täysin käytössä, kun taas istunto, joka osuu epäonnistuneeseen silmukaan tai keskusteluun, näkee koko 78–95 % liikenteestä. Älä käytä yhden istunnon alhaista kokonaissäästöprosenttia, koska todisteiden pakkaus on määritetty väärin. — Tarkista ensin, oliko taustalla oleva työkalun tulos todella tarpeeton.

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

## Kokoonpano

### Kojelauta

Avata** Konteksti** kojelaudassa:

- **Luolaihminen** —-tilan valinta, kielipaketit, esikatselu ja yleiset oletusasetukset
- **RTK** —-komentosuodattimen esikatselu, RTK turvaasetukset ja suodatinluettelo
- **Kompressioyhdistelmät** — nimesi moottorin putkilinjat, jotka on määritetty reitityskomboihin
- **Asetukset** —-pääkytkin, moottorin valinta, häviöllisen puristuksen valinta ja automaattisen laukaisun kynnys

### Yhdistelmäkohtainen ohitus

sisään** Dashboard → Context → Combos Combo** , määritä pakkausyhdistelmä reititysyhdistelmälle:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Tämän avulla voit käyttää pinottua pakkausta free/coding palveluntarjoajilla samalla, kun säilytät yksinkertaistetun tilan maksullisissa tilauksissa.

Tämä "Yhdistelmäkohtainen ohitus" on eri ohjausobjekti kuin** reititys-yhdistelmäpakkaustila** override (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — kentän skeema hyväksyy myös `rtk`, `stacked` ja `omniglyph`) — että ohitus ei valitse nimettyä pakkausyhdistelmäliukuhihnaa; se vain asettaa `compressionMode` kentän, jonka `resolveCompressionPlan` kuulee. Se voidaan asettaa joko yhdistelmäkortille (`Dashboard → Combos`) tai, koska #6760, reititysyhdistelmää kohden `Dashboard → Context & Cache → Compression Combos`"Assign to routing" -luettelossa, aivan yllä dokumentoidun liukuhihnan määrityksen valintaruudun vieressä. Molemmat pinnat jatkuvat saman `PUT /api/combos/{id}` päätepisteen läpi.

### Pyyntökohtainen ohitus

Jätä pois `x-omniroute-compression`, jos haluat käyttää määritettyä suunnitelmaa. Häviölliset vaiheet ohitetaan, ellei operaattori ole valinnut sitä. Lähetä otsikko ohittaaksesi suunnitelman HTTP-pyynnössä tai Codex Responses WebSocket-kättelyssä, jos haluat määrittää ohituksen jokaiselle yhteyden käännökselle. Yleiset ja näppäinkohtaiset poiskytkimet ovat edelleen voimassa; otsikko ei voi ottaa pakkausta takaisin käyttöön. Avain, jossa on selkeä moottoriluettelo, rajoittaa moottoreita, joita pyyntö voi käyttää.

| Arvo          | Vaikutus                                                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `off`         | Ei pakkausta tälle pyynnölle.                                                                                                |
| `default`     | Paneelista johdettu oletusprofiili (ohita aktiivisen profiilin). Häviölliset moottorit jätetään pois.                        |
| `safe`        | Käytä määritettyä suunnitelmaa, jossa häviölliset vaiheet on poistettu.                                                      |
| `allow-lossy` | Säilytä tämän pyynnön operaattorisuunnitelma, mukaan lukien yhteenvedot, osuvuussuodattimet ja tyylin uudelleenkirjoitukset. |
| `engine:<id>` | Yksi moottori, kun se on käytössä, esim. `engine:rtk`. Tämä on kyseisen moottorin pyyntökohtainen valinta.                   |
| `<combo>`     | Nimetty yhdistelmä, joka yhdistetään ensin nimellä (kirjainkoolla ei ole merkitystä) ja sitten tunnuksella.                  |

Esimerkiksi `x-omniroute-compression: engine:codex-responses` valitsee käytössä olevan** Vastaustyökalun tulos** moottori. `x-omniroute-compression: allow-lossy` säilyttää määritetyn suunnitelman. Paljaan tilan nimet, kuten `standard` eivät ole valitsimia, ellei tallennetulla pakkausprofiililla ole kyseistä nimeä. Tuntemattomat arvot ohitetaan, joten pyyntö noudattaa määritettyä käytäntöä.

Kun häviöllinen oletus, automaattinen laukaisu tai reitityksen ohitus alennetaan, OmniRoute pitää määritetyn pinotun liukuhihnan tunnistetut häviöttömät vaiheet järjestyksessä. Se palautuu `session-dedup → lite` hen vain, kun yhtään määritettyä häviötöntä askelta ei säily.

Asetukset-paneeli** Tehokas putkisto** esikatselu näyttää suunnitelman tavallisille pyynnöille ja, jos se on määritetty, erillisen suunnitelman pyynnöille, jotka täyttävät automaattisen käynnistyskynnyksen.

Sovellettu suunnitelma toistetaan takaisin `X-OmniRoute-Compression: <mode>; source=<source>` vastauksen otsikossa, jossa `<source>` on jokin seuraavista: `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` tai `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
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

Edellä kuvatun 7 tilan lisäksi (lähde hyväksyy myös `codex-responses` ja `omniglyph`-tilat, joita tämä opas ei kata), alla olevat osiot kattavat ominaisuudet, jotka toimivat näiden tilojen sisällä tai rinnalla: Tool Result Compression ja Progressive Aging ovat aggressiivisen moottorin vaiheita 1 ja 2 (Aggressiivinen tila ja `aggressive` vaihe pinotussa putkilinjassa). Cache-Aware Compression alentaa `aggressive` ja `ultra` arvoiksi `standard` välimuistipalveluntarjoajille, kun pakkaus on päällä, ja Caveman Output Mode ja Output Styles ovat valinnaisia järjestelmäkehoteohjeita, jotka ovat oletuksena pois päältä ja jotka muokkaavat mallin tulostetta pyynnön pakkaamisen sijaan.

### Välimuistitietoinen pakkaus

Jotkut palveluntarjoajat (kuten Anthropic nopealla välimuistilla) tukevat** nopea välimuisti** , jonka avulla he voivat tallentaa kehotteen osia välimuistiin kustannusten ja viiveen vähentämiseksi. Kun välimuisti on käytössä, aggressiivinen pakkaus voi itse asiassa** satuttaa** suorituskykyä, koska se muuttaa välimuistissa olevia tunnuksia ja mitätöi välimuistin.

`cachingAware.ts` moduuli ratkaisee tämän** havaita välimuistikonteksti** ja** pakkausstrategian säätäminen** vastaavasti.

#### Miten se toimii

1. **Tunnista välimuistikonteksti** — Etsii pyynnön rungosta `cache_control` merkkejä
2. **Tunnista välimuistin tarjoajat** — Tarkistaa, tukeeko kohdetoimittaja välimuistia
3. **Säädä strategiaa** — alentaa `aggressive`/`ultra`-versiota `standard` :ksi välimuistin tarjoajille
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

Välimuistitietoinen pakkaus on** aina päällä** — ei vaadi konfigurointia. Se käynnistyy aina, kun pakkaus on päällä ja kohdetoimittaja tukee nopeaa välimuistia (Anthropic, OpenAI jne.); eksplisiittisiä `cache_control`-merkkejä ei vaadita. — välimuistin tarjoaja yksin laukaisee alennuksen, eivätkä merkit yksin koskaan (merkkien tunnistus syöttää välimuistin telemetriaa, ei strategiapäätöstä).

OpenRouter lasketaan välimuistin tarjoajaksi vain `anthropic/*`-malleissa: pyynnöt säilyttävät asiakkaan lähettämät `cache_control` katkoskohdat (enintään 4) ja vartija suojaa etuliitettä, kun taas kaikki muut OpenRouter-perheet (`openai/`, `google/`, `qwen/`, …) pysyvät tyhjinä ja vartioimattomina.

#### Etuliitteen vakaus (liikkuvat keskeytyskohdat)

Palveluntarjoaja vastaa välimuistiin tallennettua etuliitettä sisällön perusteella, ei sen mukaan, missä keskeytyskohta sijaitsee —, vaan keskeytyskohta päättää, mikä etuliite välimuistiin tallennetaan.** lainkaan** . Kun asiakas siirtää keskeytyskohtaansa joka käänteessä (Claude Code merkitsee toiseksi viimeistä viestiä), muunnos, joka käyttäytyy eri tavalla merkityssä lohkossa, tuottaa rungon, jonka varhaiset viestit muuttuvat merkin edetessä. Palveluntarjoaja vastaa sitten vain viimeiseen keskeytyskohtaan, joka edelleen vastaa —, yleensä järjestelmä pyytää — ja laskuttaa uudelleen kaiken sen jälkeen.

Kompression on siksi pysyttävä a** sisällön puhdas tehtävä** : `cache_control` on metatieto, joka kulkee koskemattomana läpi, ei koskaan syytä ohittaa lohkoa. Tämä sääntö sitoo viestikohtaisia moottoreita; `session-dedup` (sisältö, joka on jo lähetetty tälle istunnolle), `read-lifecycle` (vasta kun myöhempi read/write koskettaa samaa polkua) ja progressiivinen vanheneminen (käännösetäisyys) eivät ole pelkästään viestin toimintoja, minkä vuoksi kyseiset tunnukset ovat deterministisen muistion sallittujen luettelon (`open-sse/services/compression/resultMemo.ts:59`) ulkopuolella. `open-sse/services/compression/engines/rtk/index.ts` pakkaa merkityn `tool_result` täsmälleen samalla tavalla kuin merkitsemättömän tästä syystä (regressio: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), ja elävä vyöhyke (`liveZone.ts`) pakottaa saman säännön yhden tason ylöspäin käyttämällä uudelleen jäädytettyä, tavuvakaa etuliitettä ja peittämällä vain nykyisen pyynnön merkit.

### Progressiivinen ikääntyminen

Pitkiin keskusteluihin kertyy monia viestikäänteitä, mutta vanhemmista käännöksistä tulee vähemmän merkityksellisiä. `progressiveAging.ts` moduuli** heikentää viestejä käännösetäisyydellä** (etäisyys mitattuna keskustelun lopusta). Toimitetuilla oletuksilla (`verbatim: 2, light: 2, moderate: 3`):

- **2 viimeistä kierrosta (etäisyys ≤ 2)** : Pidetään sanatarkasti
- **Etäisyys 3** : Caveman-puristus (täyteaineen poisto)
- **Etäisyys 4 +** : Avustajaviestien yhteenveto; käyttäjäviestit on pienennetty ensimmäiselle rivilleen, enimmäispituus 120 merkkiä; muut roolit koskemattomina. Järjestelmäkehotteet, jo vanhentuneet viestit ja uusin käyttäjäviesti säilytetään aina sanatarkasti etäisyydestä riippumatta. Mitään ei pudota suoraan, eikä `light`-kaistaa voida saavuttaa toimitetuilla oletusarvoilla (`light` on `verbatim`).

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

Progressiivinen ikääntyminen on** aina päällä** `aggressive`-tilassa — se on `compressAggressive()`:n vaihe 2. Ultra-tila ei käytä sitä. Se on erityisen tehokas:

- Pitkät koodausistunnot
- Monipäiväisiä keskusteluja
- Agenttityönkulkuja monilla työkalukutsuilla

### Caveman-lähtötila

Caveman-lähtötila lisää** järjestelmän ohjeita** jotka kysyvät mallilta itseltään suppeaa tulostetta — `lite`-taso pyytää tiiviitä vastauksia, jotka sisältävät kokonaisia lauseita, `full` pyytää sitä "vastaamaan ytimekkäästi kuin älykäs luolamies", ja `ultra` pyytää lennätystulostetta; ohjeet vain kysyvät, he eivät voi taata sitä. Pyynnöt vastaanottavat ne `applyOutputStyles()` :n (`open-sse/services/compression/outputStyles/apply.ts`) kautta: `open-sse/handlers/chatCore.ts` ratkaisee ensin valinnan back-compat välilevyllä (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`), joka, vaikka `outputStyles` on tyhjä, kartoittaa käytössä olevan `cavemanOutputMode` `terse-prose`-tulostyyliin kohdassa `cavemanOutputMode.intensity` (katso Back-compat alla); ei-tyhjää `outputStyles`-valintaa käytetään sellaisenaan, eikä `cavemanOutputMode.enabled` ja `intensity` llä ole silloin vaikutusta, vaikka sen `autoClarity` vaihtokytkin on edelleen voimassa. `outputMode.ts` sisältää ohjetekstit (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), sisällön ohituksen ja sijoitteluapuohjelman, jota injektio käyttää; sen omalla `applyCavemanOutputMode()` suuttimella ei ole tuotantokutsua.

#### Miten se toimii

Tämä tila ei pakkaa tuloa. Se lisää komentolohkon järjestelmäkehotteeseen (katso Kuinka injektio toimii alla), ja mikä tahansa pyynnölle valittu syötteen pakkaustila toimii edelleen sen jälkeen rungossa, joka nyt kuljettaa lohkoa. Ennen yhteisiä rajoja -lauseketta, johon jokainen taso päättyy, englanninkielinen `full`-taso kuuluu:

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

Kompressioyhdistelmä** Lähtötila** toggle (`outputMode`, taso in `outputModeIntensity`) asettaa saman kytkimen pyynnöille, joita yhdistelmä koskee, ja `omniroute_set_compression_engine` MCP-työkalu kirjoittaa sen loogisen `outputMode` argumentin kautta. Ei-tyhjä `outputStyles`-valinta on etusijalla tämän kytkimen suhteen. Ota kojelaudassa käyttöön** Tiukkaa proosaa** tulostustyyli lisää saman lohkon (katso Tulostyylit alla).

### Tulostyylit (luettelo)

Luolamiesten lähtötila yllä on** vanha yksityylinen polku** . Vaihe 4 yleisti sen koottavien tulostyylien luetteloksi: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Jokainen tyyli on järjestelmäkehote, joka pyytää itse mallilta halvempaa tulosta; tyylit voidaan ottaa käyttöön yhdessä ja ne lisätään luettelojärjestyksessä.

| Tyyli                                  | `id`            | Mitä se tekee                                                                                                                                                                                                                                                     | Opetuskielet                                  |
| -------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Tiukkaa proosaa                        | `terse-prose`   | Pudota filler/articles/hedging; pitää tekninen sisältö täsmällisenä. Sama teksti kuin vanhassa luolamiehen tulostustilassa (viitattu, ei kirjoitettu uudelleen).                                                                                                  | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Vähemmän koodia                        | `less-code`     | YAGNI tikkaat: pienin toimiva muutos, ei pyytämättömiä abstraktioita.                                                                                                                                                                                             | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| poninhäntä (laiska vanhempi kehittäjä) | `ponytail`      | "Paras koodi on koodi, jota ei koskaan kirjoitettu": käytä uudelleen > uudelleenkirjoitusta, > oireiden syy, lyhin toimiva ero.                                                                                                                                   | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Minulla on ADHD (toiminta ensin)       | `i-have-adhd`   | Action first (command/path/snippet before prose), numbered bounded steps, ONE concrete next step, no preamble/recap/closers. Adapted from [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                                      | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Liukumaton UI suodatin                 | `antislop-ui`   | Jokaisen visuaalisen tekniikan on läpäistävä tarkoitustesti (hierarkia, identiteetti, luettavuus); ei oletusarvoista gradients/glass/glow, rajattu paletti, ei malliasetteluja. Molemmat antislop-tyylit lisäävät no-dead-controls / no-fabricated-claims -rajan. | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Liukumaton kopio ja ihmissuodatin      | `antislop-copy` | Tietty kopio (ei em-viivaa, yleinen CTAs, muotisanat, chatbot-sulkijat, keksityt faktat) sekä henkilösäännöt: WCAG AA-kontrasti, näkyvä kohdistus, näppäimistön kattavuus, empty/loading/error-tilat, mobiilireflow.                                              | fi, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Terse CJK (文言)                       | `terse-cjk`     | `full`/`ultra` vastaus klassisella kiinalla (文言); `lite` pyytää vain lyhyitä vastauksia ilman funktiosanoja, miellytyksiä tai koristelua.                                                                                                                       | zh (paikallisesti rajattu, katso alla)        |

Jokaisella tyylillä on kolme intensiteettitasoa — `lite`, `full`, `ultra` — ja jokainen taso päättyy jaettuun rajalauseeseen (`SHARED_BOUNDARIES` in `outputMode.ts`), joka pitää koodilohkot, tiedostopolut, komennot, virheet ja URLs täsmällisenä. `terse-prose` ja `terse-cjk`-tason tekstit lisäävät tunnisteita tähän luetteloon.

`terse-cjk` on alue-porteilla `zh` :hen kahdessa paikassa. Pakkausasetukset-sivu näyttää rivinsä vain, kun kojelaudan UI-kieli on kiina (`zh-CN` tai `zh-TW`), ja `applyOutputStyles()` lisää sen vain, kun pyynnön ratkaistu kieli (katso Kielen valinta alla) on `zh`. Rivin piilottaminen ei tyhjennä tallennettua `terse-cjk`-valintaa: asetukset API hyväksyy minkä tahansa tyylitunnuksen, ja muiden tyylien tallentaminen sivulla säilyttää sen. Pyynnön yhteydessä `applyOutputStyles()`-kielen tarkistus on ainoa alueportti.

#### Kuinka injektio toimii

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) ratkaisee valinnan luettelosta (tuntemattomat tunnukset ja alueellisesti ristiriitaiset tyylit jätetään pois, ei koskaan virhettä; valinta, joka ratkaisee ei tyyliä, jättää tekstin ennalleen, ohitetaan muodossa `no_styles`), ketjuttaa valitut ohjeet luettelojärjestyksessä, liittää rajalauseen** kerran** (sekä turvalauseke, `SAFETY_BOUNDARIES` tai sen käännös, kun `less-code` tai `ponytail` on valittu), ja aloittaa lohkon yhdellä idempotenssimerkillä (`[OmniRoute Output Styles]`), joten uudelleenhaku on no-op. Kun ratkaistulla kielellä (katso Kielivalinta alla) on käännös, lokalisoitu ohje lisätään englannin sijaan.

Idempotenssitarkistus suoritetaan ennen sisällön ohitusta. Jos `[OmniRoute Output Styles]` merkki näkyy jo ylätason `system` kentässä, merkkijonosisältöä sisältävässä järjestelmäsanomassa tai vastaavan pyyntömuodon Responses `instructions`-kentässä, runko jätetään ennalleen muotoon `already_applied`. The** Automaattinen selkeyden ohitus** toggle (`cavemanOutputMode.autoClarity`, oletuksena päällä) tarkistaa ihmisen käyttäjän tekstin turvallisuuden, peruuttamattomien toimintojen, selvennysten tai järjestysherkkien avainsanojen varalta. Se ohittaa avustajan vastaukset, työkalun tulostuksen ja valjastaa `<system-reminder>`-segmenttejä käyttäjän tekstissä. Alkuperäinen muistutusteksti tavoittaa edelleen mallin. Oletuksena viimeisin ihmisen teksti päättää joka käänteessä. Kun `cavemanOutputMode.cacheStableDecision` on päällä (oletusarvoisesti pois päältä; aseta se `PUT /api/settings/compression` kautta), pyyntö, jonka kohde tukee välimuistia tai sisältää välimuistimerkin, antaa ensimmäisen ihmisen kehotteen määrittää keskustelun valinnan. Myöhemmät tekstikehotteet säilyttävät sitten saman järjestelmän etuliitteen ja tyylin olemassa olevat turvarajat. Automaattisen selkeyden poistaminen käytöstä ohittaa avainsanatarkistuksen. Mediaa kuljettavat pyynnöt ohittavat silti tyyliinjektion multimodaalisen maadoituksen säilyttämiseksi.

Kun ohitus päästää käännöksen viestien läpi, `placeSystemInstruction()` käyttää ensimmäistä vastaavaa sijaintia:

1. Johtava järjestelmäviesti, jossa on merkkijonosisältö: lohko liitetään sen tekstin jälkeen.
2. Ylätason `system` kenttä: lohko liitetään merkkijonon tekstin jälkeen tai lisätään uutena tekstilohkona sisältölohkotaulukkoon.
3. Ensimmäinen myöhempi järjestelmäviesti, jossa on merkkijonosisältö: lohko liitetään sen tekstin jälkeen.
4. Välimuistiin tallennettava Claude Messages pyyntö ilman järjestelmäkehotetta, kun `cacheStableDecision` on käytössä: uusi huipputason `system` kenttä pitää lohkon etuliitteessä.
5. Välimuistiin tallennettava Chat Completions -pyyntö ilman järjestelmäkehotetta, `cacheStableDecision` käytössä: johtava järjestelmäviesti pitää lohkon samassa paikassa.
6. Muussa tapauksessa liitä perässä oleva järjestelmäviesti. Claude translation käsittelee sen reitin järjestelmäkäännöskäytännön mukaisesti.

Vastausten rungossa Auto-Clarity tarkistaa `input` merkkijonon tai ihmiskäyttäjän käännökset `input` taulukossa. Lohko liitetään `instructions`-merkkijonoon tai siitä tulee `instructions`, jos rungossa on `input` eikä siinä ole `instructions` merkkijonoa. Kappale, jossa ei ole merkkijonoa `instructions`-kenttää eikä merkkijonoa tai taulukkoa `input`, jätetään ennalleen ja ohitetaan nimellä `no_messages`.

#### Kuinka ottaa käyttöön

Kojelaudassa:** Pakkauskonteksti → Pakkausasetukset** (`/dashboard/context/settings`), Tulostyylit-osio: yksi rivi per tyyli on/off-kytkimellä ja tasonvalitsimella. Tyylit lisätään, kun itse pakkaus on päällä (sivun pääkytkin, `enabled`). The** Automaattinen selkeyden ohitus** kytkin on päällä** Luolaihminen** sivu (`/dashboard/context/caveman`), sen** Lähtötila** kortti. Ohjelmallisesti pakkauskokoonpano säilyttää valinnan seuraavasti:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: kun `outputStyles` on tyhjä, vanha `cavemanOutputMode.enabled`-asetus liittyy `terse-prose` hen kohdassa `cavemanOutputMode.intensity`. Lohko alkaa sitten `[OmniRoute Output Styles]` -merkillä, johon vanha `applyCavemanOutputMode()` injektori kirjoitti `[OmniRoute Caveman Output Mode]`. Merkin alla oleva teksti vastaa vanhaa lisäystä en, pt-BR, es, de, fr, it, ru, id ja vi; ja ja zh sisältää yhden ylimääräisen välilyönnin ennen boundaries -lausetta. `terse-prose` kääntää kieliksi pt-BR, es, de, fr, it, ru, zh, ja, id ja vi, joten pyyntö, jonka ratkaistu kieli on `hu` saa englanninkielisen tekstin, jossa vanha injektori käytti unkarin kielen.

Tulostustyylinen kielen valinta (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): kun `languageConfig.enabled` on päällä, `autoDetect` ottaa näytteitä ihmisen käyttäjän tekstistä `messages` tai Responses `input` ja suorittaa Caveman-moottorin kielitunnistimen (`detectCompressionLanguage()`). Se lukee uusimman tekstiä sisältävän käyttäjäkehotteen tai ensimmäisen välimuistiin tallennettavan pyynnön yhteydessä, kun `cavemanOutputMode.cacheStableDecision` on päällä. Ilmaisin palauttaa `zh` tekstille, jossa on Han-merkkejä, mutta ei kanaa; muussa tapauksessa se palauttaa sen, mikä seuraavista: `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` ja `id` sisältää eniten vihjeitä, ja `en` kun mikään ei vastaa —-tekstiä, jota se ei voi luokitella, saa englanninkielistä, ei koskaan havaitse `defaultLanguage` `vi` tyyliä, vaikka tekstiä ei koskaan lähetetä `vi`. Kun pyynnössä ei ole ihmiskäyttäjätekstiä tai jos `autoDetect` on pois päältä, `defaultLanguage` on voimassa ja sitten englanti. Kun `languageConfig.enabled` on pois päältä, kieli on englanti — ellei pyyntöön sovelleta pakkausyhdistelmää (pyynnön reititysyhdistelmälle määritetty yhdistelmä tai oletuspakkausyhdistelmä chatCore palaa sisäänrakennetun pinotun liukuhihnan tapauksessa): yhdistelmän käyttäminen ottaa `languageConfig.enabled` käyttöön kyseiselle pyynnölle ja asettaa `defaultLanguage`-kielen, jos se on combo-arvo. combon paketit, muuten yhdistelmän ensimmäinen paketti, jonka oletuksena on `en`), kun taas tallennettu `autoDetect` (oletusarvoisesti päällä) on edelleen voimassa. Caveman-syöttömoottori valitsee sääntöpaketin kielen eri tavalla — tekstiosaa kohden ja, kun automaattinen tunnistus ei ole käytössä, portitettu `enabledPacks` lle.

Tyyli- ×-kielimatriisi on kiinnitetty `tests/unit/compression/output-styles-i18n-matrix.test.ts`:llä: jokainen luettelotyyli tarvitsee merkinnän testin `BASELINE_LANGUAGES` ssä; tyylin, joka ei ole kielialueportti, on toimitettava pt-BR-käännös (alueportti `terse-cjk` on vapautettu tästä säännöstä), ellei sitä ole lueteltu kohdassa `KNOWN_ENGLISH_ONLY`, joka voi sisältää vain tyylejä, joissa ei ole käännöksiä ollenkaan. — listattu tyyli, jolla on käännös, läpäisee testin ja tyyli epäonnistuu testissä, kun se menettää kielen, jonka sen `BASELINE_LANGUAGES`-merkintä luetteloi. Jos haluat lisätä tyylin, katso [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Työkalun tuloksen pakkaus

`compressToolResult()` in `open-sse/services/compression/toolResultCompressor.ts` pakkaa työkalun tuloksen tekstin kanssa** 5 strategiaa** . Se kokeilee niitä tässä järjestyksessä, ja ensimmäinen käytössä oleva strategia, jonka tarkistus vastaa sisältöä, ratkaisee tuloksen:

1. **`fileContent`** : 3 tai useamman rivin sisältö, jossa vähintään yksi rivi alkaa sisennystä huomioimatta `import`, `export`, `function`, `class`, `const`, `let`, `var` tai `return` (avainsana plus välilyönti) tai `if`, `for` tai `while` ja sen jälkeen `(` tai `(` 20 ja viimeiset 5 riviä, joissa keskimmäinen reuna on merkitty.
2. **`grepSearch`** : sisältö, jossa on vähintään yksi rivi muotoa `<path>:<digits>:`, jossa ensimmäistä kaksoispistettä edeltävässä tekstissä ei ole välilyöntejä, säilytetään vain ne rivit, enintään 30, minkä jälkeen seuraa mahdollisten lisäosumien määrä ja vastaavien tiedostojen luettelo; joka toinen rivi pudotetaan. Yksi tällainen rivi riittää käynnistämään strategian, joten aikaleimalla, kuten `12:30:45` alkava lokirivi myös lasketaan.
3. **`shellOutput`** : tulos, joka sisältää ANSI CSI-sekvenssin (`ESC[` sitten numerot tai puolipisteet ja sitten kirjain, kuten värikoodeissa) tai `$` ja välilyönti missä tahansa tekstissä, menettää nämä sekvenssit (muut poistot, kuten `ESC[?25l` tai OSC ikkunan otsikkosekvenssi, säilytetään) ja säilyttää sen viimeiset 50 peräkkäistä riviä. Koska tämä tarkistus suoritetaan ennen `json` ja `errorMessage`, JSON tai virhetuloste, joka sisältää tällaisen `$`, ei koskaan saavuta niitä, kun `shellOutput` on päällä.
4. **`json`** : yli 2 000 merkin JSON hyötykuorma, joka alkaa kirjaimella `{` tai `[` (valinnaisen välilyönnin jälkeen) ja jäsentää, on yhteenveto: yli 7 alkion taulukko säilyttää ensimmäiset 5 ja 2 viimeistä alkiotaan ja kokonaismääränsä, ja objekti säilyttää 20 ensimmäistä avaimensa, ja kunkin taulukon pituus on korvattu sisäkkäisellä objektilla tai taulukolla. ja `{…N keys}` `_remaining_<N>_keys` merkki, joka laskee ensimmäisen 20:n jälkeen pudonneet avaimet. Skalaariarvot kopioidaan kokonaisina, joten enintään 20 avaimen objekti, jossa ei ole sisäkkäisiä arvoja, sisennetään vain uudelleen. — pienennetty yksi lisää merkkejä ja pysyy muuttumattomana.
5. **`errorMessage`** : tulos, joka sisältää missä tahansa ja missä tahansa kirjaimessa `error:`, `error` (sana, jota seuraa välilyönti, kuten `no error found`), `[error]`, `exception:`, `exception` ja välilyönti, `[exception]` tai `traceback` säilyttää ensimmäisen rivinsä, seuraavat 10 riviä ja viimeiset 3, ja niiden välissä on `… [N frames elided] …` merkki. Merkki tulee näkyviin vain, kun yli 13 riviä seuraa ensimmäistä riviä, joten enintään 14 rivin virhetulostusta ei lyhennetä (12 tai 13 rivillä viimeiset 3 riviä on jo säilytetty).

Strategian osumisen jälkeen, vaikka se ei säästä mitään, myöhempiä strategioita ei kokeilla. Kun täsmäytysstrategia ei tallenna arvioituja tunnuksia (pituus ÷ 4 pyöristettynä ylöspäin) — esimerkiksi koodin kaltainen tiedosto, jossa on enintään 25 riviä tai JSON taulukko, jossa on yli 2 000 merkkiä ja jossa on enintään 7 kohdetta — aggressiivinen moottori säilyttää alkuperäisen työkalutuloksen: sekä `compressAggressive()` että `compressAnthropicToolResultBlock()` kun `saved` alla, kun taas `compressToolResult()` itse palauttaa silti kyseisen strategian tuotoksen. Työkalu-tulos -vaihe ei ole viimeinen sana: moottorin varayhteenveto voi silti lyhentää `tool` tai `function` sanomia, jotka ovat yli 8 192 merkkiä (`maxTokensPerMessage`, 2 048, kertaa 4).

#### Milloin käyttää

Työkalun tuloksen pakkaus on aggressiivisen moottorin vaihe 1 (`compressAggressive()` in `open-sse/services/compression/aggressive.ts`), joten se toimii Aggressiivisessa tilassa ja pinotun liukuhihnan `aggressive`-vaiheessa. Se pakkaa OpenAI-muotoiset `tool` ja `function` viestit ja tekstin Anthropic `tool_result`-lohkoissa. Jokaisella strategialla on oma kytkimensä kohdassa `aggressive.toolStrategies`, kaikki oletuksena käytössä. Kojelaudan kytkimet ovat Caveman-sivulla** Edistynyt** Näytä, kun pakkaus on päällä ja oletustila on Aggressiivinen.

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

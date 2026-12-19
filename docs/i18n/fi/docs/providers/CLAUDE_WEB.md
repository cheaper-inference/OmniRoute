# Providers — Claude Web (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` lähettää OpenAI-muotoisia chat-pyyntöjä todennetun `claude.ai` selainistunnon kautta. Toteuttaja normalisoi toimitetun evästeen, ratkaisee yhden autentikoidun organisaation, valmistelee keskustelutilan, valitsee suoran tai selaimen siirron ja kääntää tiukasti ylävirran SSE vastauksen. Orkesterisointi on `open-sse/executors/claude-web.ts:320`.

> **Uusi verkkoevästeiden tarjoajien käyttäjä?**
>
> Lukea**`docs/getting-started/WEB-COOKIE-GUIDE.md`** yleiseen asennusprosessiin, todennusohjeisiin, rajoituksiin ja vianetsintään ennen tämän toimittajakohtaisen oppaan noudattamista.

### Malliluettelo

Palveluntarjoajan rekisteri paljastaa täsmälleen nämä neljä staattista mallia IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Malli ID                 | Näyttönimi                 |
| ------------------------ | -------------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (verkko) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (verkko)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (verkko)   |
| `claude-3-opus-20240229` | Claude Opus 3 (verkko)     |

Kaikki muut ID -mallit hylätään 400:lla ennen kuin mitään lähetetään `claude.ai` lle.

> **Eläkkeellä oleva malli:** Ilmainen claude.ai-poimija ei enää tarjoa `claude-sonnet-4-6` (se kirjattiin poistuvaksi 2026-12-07 sieppauksessa ja poistettiin 2026-12-15), joten se ei ole rekisterissä. `cw/claude-sonnet-4-6` :hen kiinnitetyt pyynnöt palauttavat nyt 400; käytä sen sijaan luettelossa olevaa mallia (`claude-haiku-5-5` on oletusarvo).

Dynaamista mallin etsintää ei ole otettu käyttöön tälle palveluntarjoajalle. Yllä oleva luettelo on suoritusaikaluettelo.

> [!WARNING]
> **Claude Web on tapa ilmaisille claude.ai-käyttäjille tavoittaa Claude, ei tapa maksullisille käyttäjille.** Sitä käyttävä maksullinen tili on hyvin todennäköisesti pysyvästi estetty käyttöehtojen rikkomisen vuoksi. Tästä syystä tämän palveluntarjoajan malliluettelossa on vain mallit, joita ilmainen tili voi käyttää, sekä Opus 3, jota Claude Code ei tarjoa.** Maksullisia käyttäjiä kehotetaan käyttämään Claude -koodia tai Anthropic API -koodia sen sijaan** , elleivät he tarvitse Opus 3:a.

### Valtuustiedot ja organisaation ratkaisu

Anna joko täysi `claude.ai` Cookie -otsikko tai paljas istunnon arvo. Paljaat arvot normalisoidaan arvoon `sessionKey`; muut evästeet säilytetään, jos niitä toimitetaan. Suoritin hyväksyy evästeen `cookie` tai `apiKey` kautta ja lukee valinnaiset `deviceId` ja `orgId` -arvot yhteystiedoista (`open-sse/executors/claude-web.ts:72`).

Jos `orgId` puuttuu, suorittaja kutsuu `GET https://claude.ai/api/organizations` ja käyttää ensimmäistä organisaatiota, jonka todennettu Claude Web-istunto palauttaa (`open-sse/executors/claude-web.ts:141`). Se epäonnistuu sulkeutuessa, kun kelvollista organisaatiota ei palauteta, se raportoi hylätyn istunnon valtuutuksen numerona 401 ja erottaa Cloudflare -haasteen todennusvirheestä.

### Keskustelutoiminnot

Valinnainen huipputason `claude_web` -objekti on tiukka. Tuntemattomat kentät hylätään. Sen hyväksytyt kentät on määritelty `open-sse/executors/claude-web/session.ts:50`:ssä:

| Ala                   | Merkitys                                                         |
| --------------------- | ---------------------------------------------------------------- |
| `operation`           | `completion` oletuksena; käytä `retry` tä yrittääksesi uudelleen |
| `conversation_id`     | Selkeä UUID olemassa olevalle keskustelulle                      |
| `parent_message_uuid` | Selkeä UUID vanhemman avustajan viestille                        |
| `timezone`            | Kelvollinen IANA -aikavyöhykkeen nimi                            |
| `locale`              | Rakenteellisesti kelvollinen alue                                |
| `tool_states`         | Valinnainen tilin työkalutilataulukko, rajoitettu 128 merkintään |

Valmistetut pyynnöt käyttävät yhtä kahdesta ylävirran päätepisteestä (`open-sse/executors/claude-web.ts:203`):

- Uusi tai jatkovuoro lähettää osoitteeseen `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Uudelleenyritys lähetetään `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Uusi käännös sisältää `create_conversation_params`. Välimuistissa oleva tai eksplisiittisesti linkitetty seuranta sisältää `parent_message_uuid` ja jättää `create_conversation_params` pois. Uudelleenyritys vaatii sekä keskustelun että vanhemman viestin tilan eikä lähetä kehotetta (`open-sse/executors/claude-web/session.ts:254`). Uudet keskustelut avaavat autentikoidun UI osoitteessa `/new`; välimuistissa olevat tai eksplisiittisesti linkitetyt jatkotoimet avaavat tarkan keskustelusivun (`open-sse/executors/claude-web/session.ts:324`).

Keskustelutila on muistissa oleva välimuisti, joka on avattu SHA-256 -tilin laajuudella ja ensisijaisella soittajan transkriptiolla. Merkinnät vanhenevat 30 minuutin kuluttua ja välimuisti on rajoitettu 5 000 merkintään (`open-sse/executors/claude-web/session.ts:12`). Tila on sitoutunut vasta sen jälkeen, kun tiukka stream-jäsentäjä havaitsee `message_stop`; prosessi käynnistyy uudelleen, hävitä se. Välimuistin puuttuessa usean viestin pyyntö sarjoidaan yhdeksi palautuskehotteeksi sen sijaan, että aikaisemmat viestit poistettaisiin hiljaa.

Kieli- ja aikavyöhyke käyttävät tätä etusijaa: pyydä `claude_web` -arvoa, yhteyden arvoa, ajonaikaista arvoa, sitten `en-US` -aluetta tai `UTC` -aikavyöhykettä (`open-sse/executors/claude-web/session.ts:218`).

### Työkaluja ja tilauskuormia

Suorat pyynnöt muuntavat vain kutsujan toimittamat rakenteellisesti kelvolliset OpenAI funktiotyökalut. Ei ole olemassa valmistettua staattista oletustyökaluluetteloa (`open-sse/executors/claude-web/payload.ts:102`).

Sen sijaan selainpyynnöt sieppaavat todennettuja UI -pyyntöjä ja säilyttävät sen tilityökalut, työkalun tilat ja henkilökohtaiset tyylit. Valmistetut keskustelu-, malli-, päättely-, kehote- ja viestin UUID -kentät ohittavat silti siepatun pyynnön (`open-sse/executors/claude-web/browserTransport.ts:175`). Selainmallit on rajattu tilin, organisaation, evästeen, kieli- ja aikavyöhykkeen hajautusarvon mukaan, ja ne vanhenevat 30 minuutin kuluttua (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Kun suorassa pyynnössä ei ole soittajan työkaluja, se voi käyttää uudelleen kyseistä suojattua mallia. eksplisiittiset soittajan työkalut ovat etusijalla (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Kuljetuksen valinta

Oletuspolku on `sendClaudeWebDirect()`, joka kutsuu `tlsFetchClaude()` määritetyllä Chrome 146 -profiililla ja toimitetulla evästeellä (`open-sse/services/claudeTlsClient.ts:23`). Se ei käynnistä ratkaisijaa tai valmista korvaavaa evästettä.

Aseta `WEB_COOKIE_USE_BROWSER` arvoksi `1`, `true` tai `on` jotta tililaajuinen selainsovitin on ensisijainen siirto. Aseta `OMNIROUTE_BROWSER_POOL` johonkin samoista arvoista, jotta tunnistettu Cloudflare 403 -haaste palautuu suorasta siirrosta selainsovittimeen (`open-sse/executors/claude-web.ts:195`). Muut HTTP virheet eivät laukaise tätä varatoimintoa.

Selainsovitin säilyttää evästeet samassa pooloidussa Playwright kontekstissa, käyttää yllä kuvattua laajennettua hajautusavainta ja lähettää täydennyksen kyseisestä kontekstista (`open-sse/executors/claude-web/browserTransport.ts:444`). Se ei koskaan vie selaimella ratkaistua evästettä suoraan TLS asiakkaaseen. Selaimen uudelleenyritykset vaativat vanhentumattoman UI mallin, joka on sidottu samaan todelliseen Playwright kontekstiin (`open-sse/executors/claude-web/browserTransport.ts:467`). Selaimen vastauslukemat suoritetaan asteittain todennetulla sivulla, kunniapyynnön peruutus ja ylävirran rungon peruuttaminen heti, kun se ylittää 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Suoritin palauttaa muokatun tarkastusprojektion jaettuun pyyntöloggeriin: organisaatio, keskustelu ja viesti UUIDs, kehoteteksti, työkalumääritykset, evästeet ja laitetunnisteet jätetään pois (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Kuljetuspoikkeukset palauttavat myös yleisen yhteysvirheen heitetyn viestin sijaan.

### SSE käyttäytymistä

`createClaudeWebResponse()` käsittelee LF tai CRLF kehystystä ja monirivisiä `data:` kenttiä. Se kartoittaa tekstin deltat `content` hen, ajatteludeltat `reasoning_content` ään ja tunnetut metatietotapahtumat `claude_web` vastauslaajennukseen. Jokainen metatietotapahtuma projisoidaan oman kentän sallittujen luettelonsa (`open-sse/executors/claude-web/stream.ts:37`) kautta. Keskustelun, vanhemman viestin, avustajan viestin ja toiminnan metatiedot palautetaan myös `X-OmniRoute-Claude-Web-*` otsikoissa (`open-sse/executors/claude-web/stream.ts:364`).

Jäsentimen sulkeminen epäonnistuu väärin muotoillun JSON, ylävirran `error` tapahtumien, tuntemattomien tapahtumatyyppien, virheellisen järjestyksen, sisältölohkojen yhteensopimattomuuden tai EOF ennen `message_stop`. Suoratoistolähtö lähettää yhden viimeistelypalan ja yhden `[DONE]`:n; puskuroitu tulos käyttää samaa jäsennintä. Jäsenin käsittelee `message_stop` ää päätelaitteena välittömästi, peruuttaa perässä olevan ylävirran datan ja välittää alavirran peruutuksen ylävirran lukijalle (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Päättämättömien SSE rivien ja kertyneiden tapahtumien yläraja on 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Tiedostot

| Tiedosto                                                 | Tarkoitus                                   |
| -------------------------------------------------------- | ------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Staattinen palveluntarjoajan mallirekisteri |
| `open-sse/executors/claude-web.ts`                       | Toteuttaja orkestraatio                     |
| `open-sse/executors/claude-web/payload.ts`               | Hyötykuorman ja työkalujen muunnos          |
| `open-sse/executors/claude-web/session.ts`               | Käännä tila- ja transkriptiovälimuisti      |
| `open-sse/executors/claude-web/transport.ts`             | Suora kuljetussovitin                       |
| `open-sse/executors/claude-web/browserTransport.ts`      | Tilikohtainen selainsovitin                 |
| `open-sse/executors/claude-web/stream.ts`                | Tiukka SSE -käännös                         |
| `open-sse/services/claudeTlsClient.ts`                   | Alkuperäinen TLS -kuljetus                  |
| `open-sse/services/browserPool.ts`                       | Yhdistetty Playwright -konteksti            |

### Testaus

Suorita deterministinen Claude -verkkopaketti ilman todellisia valtuustietoja:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Näytelmäkirjoittajista riippuvat tapaukset `tests/unit/claude-web-auto-refresh.test.ts` on nimenomaisesti ohitettu. Tämä arkisto ei tällä hetkellä määritä valtuuksilla varustettua Claude Webin live-testiohjelmaa, joten nämä ohitetut tapaukset eivät ole ajonaikaisia.

### Asennus

1. Aloita OmniRoute `npm run dev` llä tai sisäänrakennetulla asennuksella.
2. Avaa Dashboard → Providers → Lisää tarjoaja.
3. Valitse Web Cookie -luokka ja Claude Web.
4. Liitä koko evästeen ylätunniste, joka on kopioitu todennetusta `claude.ai` pyynnöstä.

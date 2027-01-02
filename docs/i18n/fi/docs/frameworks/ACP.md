# ACP registry and registered CLI launchers (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute erottaa toisistaan **CLI-työkalujen tunnistamisen**, **natiivin Agent Client Protocol -toteutuksen** ja
**vanhat stdio-sovittimet**. Asennetun binääritiedoston löytyminen ei osoita sen
todennusta, malliyhteensopivuutta tai valmiutta käsitellä kehotetta.

Hallintapaneeli käyttää reittejä `GET /api/acp/agents` ja `POST /api/acp/agents` inventaarioon
ja mukautettujen agenttien rekisteröintiin. Nämä ovat vain paikalliseen käyttöön tarkoitettuja hallintareittejä, eivät
julkinen API prosessien käynnistämiseen tai kehotteiden lähettämiseen. Sisäinen
`AcpManager` ei muutu automaattisesti HTTP-palveluntarjoajan varajärjestelmäksi.

## Rekisteröityjä sopimuksia

`config/cli-tools-manifest.json` on sisäänrakennettujen käynnistysbinäärien, argumenttien ja taustatilojen totuuden lähde. Rekisteri saa määritelmänsä tästä luettelosta. Tunnistus tallennetaan välimuistiin 60 sekunnin ajan.

- `acp`: Gemini-sopimus käynnistää `gemini --acp`. Erillinen Antigravity CLI-merkintä (`agy`) tutkii `agy --version` ja käynnistää `agy acp`. Molemmat käyttävät rivinvaihdolla eroteltua ACP JSON-RPC:tä virallisen TypeScript SDK kautta.
- `stdio-adapter`: muut rekisteröidyt sopimukset säilyttävät vanhan rivinvaihtosyötteen, stdout-lähtösovittimen. Kahden sekunnin tyhjäkäyntijakso lopettaa sen vasteen. Tämä adapteri tekee** ei** varmentaa alkuperäisen ACP-tuen näille CLIs ille.

Katso [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) ja [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) n virallinen julkaisudokumentaatio. Asiakas käyttää [virallista ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) ää alustukseen, istunnon luomiseen, kehotteisiin, ilmoituksiin ja peruutukseen.

Mukautetun agentin määritykset pysyvät järjestelmänvalvojan ohjaamina käynnistyssopimuksina. Binaarin ja argumenttien rekisteröinti myönnetään, jotka käsittelevät palvelimen käyttäjän paikalliset suoritusoikeudet; rekisteröinti ei ole hiekkalaatikko. Versiotunnistukset hyväksyvät vain rekisteröidyn suoritettavan tiedoston ja tunnistetun versiolipun.

## Sisäinen laukaisu API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` ratkaisee suoritettavan tiedoston ja argumentit rekisteröidystä määritelmästä ja hyväksyy käynnistysvaihtoehdoiksi `cwd` ja `env`. Luotettu sovelluskoodi voi välittää erillisen kolmannen argumentin `httpMcpServers` kanssa ja työkalupäivityksen takaisinkutsun natiiviistunnossa. Oletusavustus on tyhjä. Agentin on mainostettava HTTP MCP-tukea ennen kuin se saa palvelimen kuvauksia `session/new` ssä. Ylläpitäjä kaappaa apurahan käynnistyksen yhteydessä ja käyttää samoja arvoja istunnon luomiseen. Antigravity:n julkaisussa käytetään `--process-per-session` tä tällaiseen apurahaan.

Lapsi perii saman käyttöjärjestelmän, päätteen, kieli- ja varmenteiden sallittujen luettelon kuin CLI käynnistimet. Server/provider salaisuuksia ei kopioida pääympäristöstä. Valitun CLI n tarvitsemat tunnistetiedot on välitettävä eksplisiittisesti tai toimitettava kyseisen CLI:n oman paikallisen todennuksen kautta. Lapsella on edelleen paikallisen käyttäjän tiedostojärjestelmän käyttöoikeudet ja hän voi lukea omia asetuksiaan.

## Alkuperäinen elinkaari ja rajat

1. Luo rekisteröity binaari, alusta ACP ja luo istunto, joka on juurtunut valittuun työhakemistoon. Alustus on kymmenen sekunnin raja.
2. Lähetä kehote ja kerää teksti-ilmoituksia vain kyseiseltä istunnosta. `sendPromptResult` palauttaa siepatun tekstin ja syyn, joka on raportoitu alkuperäisessä kehotteessa RPC-vastauksessa. `sendPrompt` palauttaa tekstin kummallekin taustaohjelmalle.
3. Käytä yhtä nopeaa määräaikaa, mukaan lukien kaikki keskeneräiset alustukset; oletus on 120 sekuntia. Samanaikaiset kehotteet samassa prosessissa hylätään.
4. Aloita alkuperäisen aikakatkaisun jälkeen `session/cancel` ja lopeta prosessi. Rajoitettu 100 ms:n ikkuna antaa ilmoituksen tyhjentyä ennen lopettamista.
5. Sulje kuljetustila ja poista istunto, kun alustus epäonnistuu, yhteys sulkeutuu, prosessi poistuu tai soittaja tappaa sen.

Työkalujen lupapyynnöt evätään. Tiedostojärjestelmän tai pääteasiakkaan ominaisuuksia ei mainosteta. Nämä rajoitukset eivät hiekkalaatikkoa itse lapsibinaaria tai korvaa CLI omia valtuutusasetuksia.

Sekä natiiviteksti että vanha stdout/stderr säilyttävät enintään 1 MiB merkkiä ja säilyttävät uusimman tulosteen katkaisuilmoituksen kanssa. Yksittäinen natiivi lankakehys on rajoitettu 2 MiB :iin tavua ennen SDK jäsennystä. Puskurit nollataan kehotteen mukaan.

`kill(sessionId)` lähettää SIGTERM, sitten SIGKILL viiden sekunnin kuluttua, jos prosessi ei ole poistunut. Vanhat kehotteiden aikakatkaisut vapauttavat kuuntelijat ja ajastimet, mutta jättävät istunnon käytettäväksi toista kehotetta varten. soittajat ovat edelleen vastuussa `kill()` tai `killAll()`, kun se on valmis.

## Tapahtumat ja katsastus

Manager lähettää `stdout`, `stderr` ja `exit`, joista jokaisessa on `sessionId`. `sessionError` raportoi desinfioidusta kuljetusvirheestä. Yhteensopivuus `error`-tapahtuma lähetetään vain, kun sillä on tilaaja, joten puuttuva binaari ei voi aiheuttaa käsittelemätöntä EventEmitter virhettä.

Valinnainen työkalupäivityksen takaisinsoitto tarkkailee `tool_call` ja `tool_call_update`-ilmoituksia aloittavan istunnon nykyisestä vuorosta. Jokainen päivitys sisältää työkalukutsun ID ja voi sisältää tulos- tai virhetietoja. Työntekijä suorittaa työkalukutsun ja saa sen tuloksen suoraan. Käsittele kaikkia havaittuja hyötykuormia epäluotettavina tietoina.

- `getSession(sessionId)` palauttaa hallitun istunnon tai `undefined`.
- `getActiveSessions()` ei sisällä pysäytettyjä tai pysäytettyjä istuntoja.
- `sendInput(sessionId, input)` on saatavana vain elävälle vanhalle sovittimelle; natiivi ACP hylkää raakasyötteen suojellakseen JSON-RPC-virtaansa.
- `killAll()` lopettaa jokaisen kyseisen ilmentymän hallitseman istunnon.

## Validoinnin rajat

Deterministiset testikalusteet kattavat natiivin kättelyn, tekstitulosteen, evätyt
käyttöoikeudet, peruutuksen, samanaikaiset kehotteet, epäonnistuneen alustuksen, prosessin
päättymisen, tulosterajoitukset ja salaisuuksien eristämisen. Aiemmat vanhojen puskurien ja kuuntelijoiden
regressiotestit säilyvät. Nämä testit eivät osoita toimivaa Gemini-kirjautumista
tai onnistunutta palveluntarjoajapäättelyä; ne edellyttävät erikseen valtuutettua smoke-testiä
kohdeympäristössä.

## Aiheeseen liittyvä dokumentaatio

- [Agenttiprotokollat](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI-käynnistyssopimukset](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI-työkalut](../reference/CLI-TOOLS.md)
- [A2A-palvelin](./A2A-SERVER.md)
- [Pilviagentit](./CLOUD_AGENT.md)

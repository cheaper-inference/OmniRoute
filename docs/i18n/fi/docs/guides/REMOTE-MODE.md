# Remote Mode (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Suorita `omniroute` CLI kannettavassasi, kun OmniRoute itse toimii jossain muualla ( VPS, kotipalvelin, toinen kone Tailnetissäsi). Kirjaudut sisään kerran komennolla `omniroute connect`, ja siitä lähtien CLI-komennot kohdistavat etäpalvelimeen — samat komennot, sama lähtö, vain suoritettu kaukosäätimellä. Jotkut voivat toimia vain koneella, jolla he käyttävät: katso [Komennot, jotka pysyvät koneessasi](#commands-that-stay-on-your-machine).

Toista asennustyökalua ei ole: etätila on tavallinen `omniroute` CLI plus Scod** pääsytunnukset** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Toimintaperiaate

```
kannettavasi                             OmniRoute-etäpalvelin (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute-CLI      │  POST /api/cli/connect  (salasana → tunnus)        │
│  konteksti: vps    │ ───────────────►  │ luo rajatun käyttöoikeus-     │
│  baseUrl, tunnus   │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ tunnuksen; jokaisen hallinta-  │
│ kirjoittaa määritykset│ ◄─────────────  │ reitin käyttö tarkistetaan     │
│ PAIKALLISESTI      │                   │ tunnuksen käyttöalueen mukaan  │
└────────────────────┘                   └───────────────────────────────┘
```

- **Kontekstit** tallentavat kukin yhden palvelimen (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` vaihtaa aktiivista palvelinta; `default` on paikallinen.
- **Käyttöoikeustunnukset** (`oma_live_…`) valtuuttavat hallintakomennot. Ne ovat
  erillisiä päättelyrajapinnan API-avaimista (`sk-…`, joita käytetään reitillä `/v1/chat/completions`).
- Palvelinpuolelle tallennetaan tunnuksesta vain SHA-256-tiiviste. Selväkielinen tunnus näytetään
  **kerran**, luonnin yhteydessä.

---

## Yhdistetään

### Hallintosalasanalla (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Salasanavirta lähtee an** järjestelmänvalvoja** token oletuksena (sinä pidät salasanaa, joten sinulla on jo täysi hallinta). Alaviiva `--scope` kanssa:

```bash
omniroute connect 192.168.0.15 --scope write
```

Vaihtoehdot: `--port <p>` (kun isännällä ei ole mitään), `--name <ctx>` (kontekstin nimi), `--scope read|write|admin`. Täysi URL arvostetaan sellaisenaan: `omniroute connect https://omni.example.com`.

Kun palvelimella on käytössä kojelaudan kaksivaiheinen todennus (Settings → Security), pelkkä salasana hylätään: CLI pyytää sitten koodia todennussovelluksesta (tai palautuskoodia). Ohita se eteenpäin `--totp <code>` :llä ei-interaktiiviseen käyttöön.

Salasanan kulku noudattaa kojelaudan kirjautumiskäytäntöä. Kun OIDC on ainoa kirjautumispolku tai vain salasanalla kirjautuminen on päällä, `omniroute connect` evätään `403` llä samalla tavalla kuin kojelaudan salasanan sisäänkirjautuminen. vain salasana -tilassa se toimii edelleen isännästä itsestään. Käytä sen sijaan valmiiksi luotua merkkiä (seuraava osio).

### Ennalta luodulla tunnuksella

Luo mittaustunnus kojelautaan (tai `omniroute tokens create`) ja liitä se — salasanaa ei tarvita:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI vahvistaa sen `GET /api/cli/whoami` kautta ja tallentaa sen aktiivisena kontekstina.

---

## Soveltamisalat

Kolme tasoa, hierarkkinen (`admin ⊃ write ⊃ read`):

| Laajuus | Voi tehdä                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------ |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                        |
| `write` | lukea**+** configure/apply — `setup-codex`, `config set`, yhdistelmät                            |
| `admin` | kirjoittaa**+** hallita — `tokens` CRUD, lisätä palveluntarjoajia, palveluita, käytäntöjä, oauth |

Palvelin päättelee kunkin reitin vaatiman laajuuden HTTP-menetelmästä (`GET` → read, mutaatiot → write) sekä herkkien pintojen järjestelmänvalvojan sallittujen luettelosta (`/api/cli/tokens`, `/api/providers` ja `/api/provider-nodes` mutaatiot, `/api/oauth`, `/api/services`, …). Katso [Hallintatodennus](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Token, jonka laajuus on riittämätön, saa `403` selkeällä viestillä.

> Reitit, jotka synnyttävät prosesseja (`/api/services/*`, `/api/mcp/*`, …) pysyvät** vain takaisinkytkentä** — etätunnus ei voi koskaan tavoittaa heitä laajuudesta riippumatta.

---

## Komennot, jotka jäävät koneellesi

Nämä komennot toimivat tietokannassa, tiedostoissa tai koneen prosesseissa, jossa ne toimivat:

| Komento                                                                                                                                                            | Käytä etäpalvelimelle                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` tavoittaa sen yhteensopivan solmun kohdalla) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                                  |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                                     |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                                    |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                                         |
| `status`                                                                                                                                                           | `health`                                                                            |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | sama komento kyseisessä koneessa                                                    |

Kun annat etäpalvelimen nimeksi `--context` tai `--base-url`, ne pysähtyvät, eivät muuta mitään ja tulostavat sen sijaan käytettävän komennon. Kun se tulee vain aktiivisesta kontekstista tai ympäristöstä, myös `keys add`, `keys list`, `keys remove` ja `providers rotate` pysähtyvät; muut toimivat sinun koneellasi ja sanovat niin.

`keys add`, `keys list`, `keys remove`, `providers rotate` ja `combo`-komennot kääntyvät koneen tietokantaan vain, kun kohteena on koneen oma palvelin ja palvelin on pois päältä. Kolme `keys`-komentoa tekevät sen myös silloin, kun kyseisellä palvelimella ei ole niiden tarvitsemaa reittiä. Koneesi oma palvelin tarkoittaa silmukkaosoitetta `PORT` (oletus `20128`), `DASHBOARD_PORT` tai `API_PORT`. Mikä tahansa muu silmukkaportti voi olla tunneli etäpalvelimeen, joten se lasketaan yhdeksi. Koneesi omissa porteissa olevaa tunnelia ei voi erottaa toisistaan: sulje se ennen kuin suoritat nämä komennot.

Jos muutat `PORT` kontekstin tallentamisen jälkeen, `default` konteksti säilyttää vanhan portin ja lasketaan myös etäpalvelimeksi. Tallenna konteksti uudella portilla ja vaihda siihen:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Antigravityn yhdistäminen etäasennuksessa

Antigravity käyttää Googlen firstparty/nativeapp-suostumusnäyttöä. Google
luovuttaa valtuutuskoodin vain, kun **loopback-uudelleenohjaus**
(`http://127.0.0.1:<port>/callback`) on **kirjautumisen hyväksyvän selaimen
saavutettavissa**. VPS-etäasennuksessa kyseinen loopback-osoite sijaitsee
palvelimella, ei omalla koneellasi, joten suostumusnäyttö **jää odottamaan ikuisesti
eikä koskaan tuota koodia** — tavanomaisessa ”liitä callback-URL” -varamenetelmässä
ei ole mitään liitettävää. (Tämä on Googlen asettama rajoitus: sama jumiutuminen
tapahtuu missä tahansa välityspalvelimessa, joka käyttää mukana toimitettua
Antigravity-työpöytäsovellusta, ei ainoastaan OmniRoutessa.)

Hallintapaneeli havaitsee tämän ennen kuin jäät jumiin: kun avaat muusta kuin
localhost-osoitteesta kohdan **Providers → Antigravity → Connect**, yleinen
”kopioi callback-URL” -ilmoitus korvataan alla olevilla kahdella ratkaisulla,
joihin isäntäsi ja porttisi on jo täytetty. (Myös LAN-osoite lasketaan —
`192.168.x.x` ei tämän callback-kutsun kannalta ole localhost.)

Antigravity voidaan yhdistää OmniRoute-etäasennukseen kahdella tuetulla tavalla.

### Vaihtoehto A — paikallinen kirjautumisavustaja (suositeltu)

Suorita OAuth **omalla tietokoneellasi**, jossa `127.0.0.1` on saavutettavissa.
Avustaja kommunikoi suoraan Googlen kanssa, joten suostumusprosessi valmistuu
siellä, missä hallintapaneelin versio ei siihen pysty.

**Jos yhteys on jo muodostettu** (`omniroute connect <host>`), mitään ei tarvitse
kopioida — avustaja toimittaa tunnistetiedon kyseiseen asennukseen puolestasi:

```bash
# PAIKALLISELLA koneellasi (vaatii Node.js:n ja selaimen):
omniroute connect 192.168.0.15        # kerran — luo järjestelmänvalvojan laajuisen kontekstitunnuksen
npx omniroute login antigravity
#   ↳ avaa Googlen suostumusnäkymän, vastaanottaa callback-kutsun paikallisessa loopback-portissa,
#     vaihtaa sen tunnistetiedoksi ja lähettää tunnistetiedon POST-pyynnöllä aktiiviseen kontekstiin:
#
#   Antigravity yhdistetty osoitteessa http://192.168.0.15:20128 (yhteys abc123).
#   Mitään ei tarvitse liittää — voit sulkea tämän päätteen.
```

Lähetys tapahtuu automaattisesti aina, kun aktiivinen konteksti osoittaa toiseen
koneeseen. Voit pakottaa sen kumpaan tahansa tilaan valinnoilla `--push` /
`--no-push` tai kohdistaa sen tiettyyn kontekstiin valinnalla `--context <name>`.

**Jos koneesi ei saa yhteyttä VPS-palvelimeen** (palomuuri estää yhteyden, ei
SSH-yhteyttä tai työpiste on eristetty verkosta), avustaja toimii silti — se
_tarvitsee_ yhteyden vain Googleen. Käytä valintaa `--no-push` tai anna lähetyksen
epäonnistua: avustaja tulostaa tällöin blobin sen sijaan, että jo suorittamasi
valtuutus hylättäisiin.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Avaa sitten **etäpalvelimen** hallintapaneelissa **Providers → Antigravity →
Connect** ja liitä `omniroute-cred-v1.…`-blob **Step 2** -kenttään (kenttä hyväksyy
joko callback-URL:n tai tunnistetietoblobin). OmniRoute purkaa sen, suorittaa
Cloud Code -käyttöönoton palvelinpuolella ja tallentaa yhteyden pysyvästi.

> Blob sisältää päivitystunnuksen — käsittele sitä kuin salasanaa. Lähetysmenetelmässä
> se lähetetään kerran kontekstisi todennetun yhteyden kautta ja liittämismenetelmässä
> hallintapaneeliyhteytesi kautta. Kummassakin tapauksessa se tallennetaan levylle
> salattuna, eikä onnistunut lähetys koskaan tulosta sitä päätteeseesi.

Valinnat: `--no-browser` (tulosta URL sen automaattisen avaamisen sijaan),
`--port <n>` (kiinnitä loopback-portti), `--timeout <ms>`, `--push` / `--no-push`
(ohita automaattinen toimitustapa), `--context <name>` (kohdista tiettyyn
kontekstiin).

### Vaihtoehto B — paikallinen SSH-porttiohjaustunneli

Jos sinulla on SSH-yhteys VPS-palvelimeen, välitä hallintapaneelin portti siten,
että loopback-callback ohjautuu tunnelin kautta takaisin palvelimelle:

```bash
# PAIKALLISELLA koneellasi:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# avaa sitten http://localhost:20128 PAIKALLISESSA selaimessasi ja yhdistä Antigravity
# normaalisti — 127.0.0.1:20128/callback-uudelleenohjaus saavuttaa nyt VPS-palvelimen SSH:n kautta.
```

Koska käytät hallintapaneelia osoitteessa `localhost:20128`, Googlen
suostumusprosessi valmistuu ja callback toimitetaan palvelimelle saman tunnelin
kautta — blobia ei tarvita. Pidä tunneli avoinna, kunnes yhteys näkyy aktiivisena.

Toisin kuin alla mainituilla kiinteää loopback-osoitetta käyttävillä
palveluntarjoajilla, **yksi porttiohjaus riittää** tässä tapauksessa:
Antigravityn callback käyttää itse hallintapaneelin porttia, joten toista
palveluntarjoajakohtaista porttia ei tarvitse tunneloida.

> Täysin headless-vaihtoehtona (ei avustajaa eikä tunnelia) voit määrittää **omat**
> Googlen OAuth-verkkotunnistetietosi ja julkisen perus-URL:n; katso palveluntarjoajan
> OAuth-ympäristömuuttujat. Kumpikaan yllä olevista vaihtoehdoista ei vaadi
> Googlen lisämäärityksiä.

---

## Codex / Grok yhdistäminen etäasennuksella (kiinteän silmukan tarjoajat)

Codex, xAI (`xai-oauth`) ja Grok CLI (`grok-cli`) rekisteröivät a** korjattu** loopback `redirect_uri` niiden ylävirran OAuth sovelluksella. OmniRoute ei voi muuttaa sitä — palveluntarjoaja lähettää aina selaimen takaisin samaan kovakoodatuun osoitteeseen:

| Palveluntarjoaja | Korjattu takaisinsoitto, johon palveluntarjoaja ohjaa |
| ---------------- | ----------------------------------------------------- |
| `codex`          | `http://localhost:1455/auth/callback`                 |
| `xai-oauth`      | `http://127.0.0.1:56121/callback`                     |
| `grok-cli`       | `http://127.0.0.1:56122/callback`                     |

`localhost` siellä tarkoittaa** koneessa, joka käyttää selainta** , kun taas OmniRoute:n PKCE takaisinsoittopalvelin kuuntelee** palvelimen** loopback. Avaa kojelauta LAN-osoitteeseen, kuten `http://192.168.0.15:20128`, ja nämä kaksi eivät koskaan kohtaa: valtuutuskoodi toimitetaan oman kannettavan tietokoneen `localhost:1455` laitteeseen, jossa mikään ei kuuntele, ja palveluntarjoaja epäonnistuu kirjautumisen havaitsematta virhettä.

Kojelauta havaitsee tämän ennen ponnahdusikkunan avaamista ja näyttää tunnel-komennon sen sijaan, että annat sisäänkirjautumisen epäonnistua hiljaa (#8046).

### Korjaa — eteenpäin** molemmat** portit

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Kaksi edelleenlähetystä vaaditaan, ja vain yhden edelleenlähetys epäonnistuu:

- **`20128`** (kojelaudan portti) tekee alkuperästä true-localhost, mikä saa OmniRoute käynnistämään PKCE takaisinsoittopalvelimen ollenkaan — LAN alkuperä ei koskaan saavuta tätä haaraa.
- **`1455`** (palveluntarjoajan kiinteä takaisinsoittoportti) on paikka, johon selain lähetetään takaisin; sen on tunneloitava palvelimen takaisinkytkentään.

Vaihda `1455` muotoon `56121`/`56122` kun liität xAI tai Grok CLI, ja `20128` varsinaiseen kojelautaporttiin. Pidä tunneli auki, kunnes yhteys näkyy aktiivisena.

> **Eikö SSH ole pääsyä?** Codex ja Grok CLI hyväksyvät myös liitetyn tunnuksen — the** Liitä API-avain** /** Tuo auth.json** -välilehti yhteysvalintaikkunassa. Tällä polulla ei ole takaisinsoittoa, joten se toimii mistä tahansa lähteestä. Codex hyväksyy lisäksi paljaan käyttöoikeustunnuksen tai `~/.codex/auth.json`-istuntoblobin. Läpinäkymätön Codex henkilökohtainen käyttöoikeustunnus (`at-...`) menee sisään** Käyttöoikeustunnus** -välilehti. Tili tarkistetaan ennen tunnuksen tallentamista. Tokenilla on rajallinen käyttöikä, ja sitä tulee kiertää, vaikka liikkeeseenlaskija ei tarjoaisi voimassaoloaikaa. Paikallisen yhteyden poistaminen ei peruuta ylävirran merkkiä. Peruuta se osoitteessa <https://chatgpt.com/admin/access-tokens>. Tämä on yhteensopiva luotettavan yksityisen käyttöönoton virallisen valtuustodistuksen kanssa, ei hyväksyntää. Omalla käyttöoikeussivulla kuvataan tällä hetkellä Business- ja Enterprise-työtilat; yleiset Codex-todennusdokumentit kuvaavat edelleen Enterprisea.

---

## Tunnusten hallinta

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ tulostaa salaisuuden KERRAN — kopioi se heti
omniroute tokens list                 # peitetty: tunnus, nimi, scope, etuliite, tila, vanhentuminen
omniroute tokens revoke <id|prefix>   # peruuta välittömästi
omniroute tokens scopes               # selittää kolme scope-laajuutta
```

`tokens`-komennot vaativat **admin**-tason tunnistetiedot. Voit hallita tunnuksia myös dashboardissa kohdassa **Asetukset → Käyttötunnukset** (luo, peruuta, kopioi kerran).

Tunnusta ei voi koskaan myöntää enemmillä oikeuksilla kuin sen luojalla on. `admin`-tunnuksen voi luoda vain operaattori: dashboard-istunto, paikallinen CLI palvelimella itsessään tai `omniroute connect` salasanalla. Koneen tunnistetiedot (`admin`-käyttötunnus tai API-avain, jolla on `manage`/`admin`-laajuus) voivat myöntää vain `write`- ja `read`-tunnuksia. Jos ne pyytävät `--scope admin`, vastaus on `403`. Kirjautumisen poistaminen käytöstä ei avaa tunnusten myöntämistä: millä tahansa laajuudella oleva käyttötunnus on tunnistetieto, jonka aina todennetut reitit hyväksyvät, joten anonyymi kutsu saa `401`-virheen kaikilla laajuuksilla.

---

## Koodauksen CLI määrittäminen etäluettelosta

`omniroute configure` lukee** aktiiviset palvelimet** live-malliluettelo ja kirjoittaa konfiguraation** sinun** kone.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Poimija säilyttää vain mallin IDs (ei koskaan URLs tai valtuustietoja) paikallisessa `model-preferences.json` tiedostossa kontekstin ja CLI kohteen mukaan. Suosikit näytetään ennen viimeaikaisia valintoja; Käytä `--unfavorite` poistaaksesi valitun mallin context/target luettelosta.

Kirjoitettu profiili viittaa päättelyavaimeen env var (`OMNIROUTE_API_KEY`) — salaisuutta ei koskaan kirjoiteta levylle. Katso kertaluonteinen Codex perusasetus ( `[model_providers.omniroute]` lohko), katso [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI käynnistäminen kaukosäätimellä (konfiguraatiota ei kirjoitettu)

`omniroute run <target>` kunnioittaa myös aktiivista kontekstia: etätukipohjainen URL ja kontekstin tunnistetiedot syötetään vain synnytettyyn prosessiin.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Kohteet: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (yksi lähde: `bin/cli/cli-manifest.mjs`). Qwen ja Gemini toimivat väliaikaisesti eristetyssä kodissa, joka poistetaan poistuttaessa, joten laukaisu ei koskaan kosketa — tai vuoda —-työkaluasi.

### CLI-kohtaiset asennuskomennot

Jokaisella tuetulla CLI on etätietoinen asennuskomento (kaikki kunnioittavat aktiivista kontekstia tai `--remote <url> --api-key <key>`). Työkalu tarvitsee API avaimen, koska käyttöoikeustunnus ei ole malleille. Komennot, jotka tallentavat avaimen työkalun asetuksiin, ottavat näistä ensimmäisen olemassa olevan: `--api-key`, kontekstiin tallennettu API-avain, `OMNIROUTE_API_KEY`.

| CLI         | Komento                    | Mitä se kirjoittaa                                                                                                                                                                 |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml`-profiilit (mallikohtainen)                                                                                                                           |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (mallikohtainen)                                                                                                                         |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — `omniroute` openai -yhteensopiva palveluntarjoaja jokaisessa luettelomallissa (suorita `opencode -m omniroute/<model>`)                       |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI-tila) + tulostaa VS-koodilaajennusasetukset liitettäväksi (OpenAI-yhteensopiva, Base URL** ilman** `/v1`)                          |
| Kilo koodi  | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Koodi `kilocode.*` asetukset — OpenAI-yhteensopiva, Base URL** kanssa** `/v1`                                                           |
| Jatkaa      | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** kanssa** `/v1`, avain `${{ secrets.OMNIROUTE_API_KEY }}` kautta                         |
| Cursor      | `omniroute setup-cursor`   | tulostaa sovelluksen sisäiset vaiheet (Asetukset → Mallit → Ohita OpenAI Base URL** kanssa** `/v1` + avain + malli). Cursor-asetus on vain läpinäkymätön SQLite —-chat-paneeli     |
| Roo Code    | `omniroute setup-roo`      | kirjoittaa Roon tuonti JSON (`~/.omniroute/roo-settings.json`) + asettaa `roo-cline.autoImportSettingsPath` + tulostaa UI vaiheet (OpenAI-yhteensopiva, Base URL** kanssa** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` palveluntarjoaja, `base_url`** kanssa** `/v1`, avain `$OMNIROUTE_API_KEY` kautta                                                    |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **with** `/v1`, key read by Zed from `$OMNIROUTE_API_KEY` (never written)                 |
| Hanhi       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** ilman** `/v1` + `GOOSE_MODEL`) + env -resepti                                                             |
| Aideri      | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** ilman** `/v1` + `model: openai/<id>`) + env resepti (`aider --message --yes`)                                                             |
| Qwen koodi  | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` merkintä + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                                |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode on myös rikkaampi** laajennus** integrointi: `omniroute setup opencode` (nyt etätietoinen `--remote` kautta) asentaa `@omniroute/opencode-plugin`. `setup-opencode` on kevyt openai-yhteensopiva vaihtoehto. API-avaimeen viitataan `{env:OMNIROUTE_API_KEY}` kautta — jota ei koskaan kirjoiteta levylle.
>
> Käytä OpenCode v2:ssa sen sijaan `@omniroute/opencode-plugin-v2` :tä: sama luettelo, eri lataussopimus. Se lukee avaimen OpenCode:n omasta tunnistetietovarastosta, kun integrointi on yhdistetty, joten etäyhdyskäytävä ei tarvitse avainta `opencode.json` ssä ollenkaan.

---

## Kontekstien hallinta (palvelimien välillä vaihtaminen)

A** yhteydessä** on tallennettu palvelin (baseUrl + credential + Scope). `omniroute connect` luo sellaisen ja aktivoi sen; siitä lähtien komennot kohdistuvat siihen. Hallitse ja vaihda niitä `omniroute contexts` lla:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Vaihda palvelimia** —-komennot seuraavat aktiivista kontekstia, paitsi [ne, jotka jäävät koneellesi](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Valitse yhden komennon palvelin** ilman vaihtoa. `--context` nimeää tallennetun palvelimen, `--base-url` ottaa minkä tahansa osoitteen ja `--api-key` on lähetysavain. Ne toimivat ennen ja jälkeen komennon:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Järjestys on: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, aktiivinen konteksti. `launch`, `launch-codex`, `fcc-claude` ja `setup-*`-komennot eivät lue `OMNIROUTE_BASE_URL`. Komennossa, jossa on myös `--port`, `--base-url` ja `--context` voittaa sen.
- Kontekstin tunnistetiedot menevät vain kyseisen kontekstin palvelimelle.
- Tyhjä arvo ja konteksti, jota ei ole tallennettu, ovat virheitä, eikä pyyntöä lähetetä.
- Komento, joka lähettää muutoksen toiselle palvelimelle tai pyytää sinua vahvistamaan sen, tulostaa ensin osoitteen stderr:iin: `Server: https://staging.example.com:20128`. `--quiet` piilottaa sen.
- Muutamat komennot käyttävät jotakin näistä nimistä jollekin muulle. `nodes add` jälkeen `--base-url` on solmun osoite; `cost` jälkeen `--api-key` näyttää vain avaimen, jolla on sama nimi tai tunnus. Ennen komentoa molemmat valitsevat edelleen palvelimen ja avaimen.

**Lisää konteksti manuaalisesti** ( `connect` sijaan), tarkasta tai nimeä uudelleen:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Poista konteksti** — pyytää vahvistusta; ohita se antamalla `--yes` (pakollinen komentosarjoille / ei-interaktiivisille komentotulkeille, jotka muuten hylätään turvallisesti):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) ei voi poistaa. Aktiivisen kontekstin poistaminen palaa kohtaan `default`. Vinkki: kontekstin poistaminen vain pudottaa** paikallinen** tallennetut valtuustiedot — peruuttaa palvelimen tunnuksen `omniroute tokens revoke <id>` llä estääksesi pääsyn.

**Vienti / tuonti** konteksteihin (esim. siirtämään niitä koneiden välillä). Viedissä kirjautumistiedot jätetään pois oletusarvoisesti, mukaan lukien varatiedoston tallentamat tunnistetiedot. Käytä `--include-secrets` nimenomaisesti, kun tarvitaan kannettava valtuustietoa sisältävä varmuuskopio:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` ratkaisee avainnipuviittaukset ennen vientiä ja epäonnistuu, jos mitään viitattua valtuustietoa ei voida lukea. `--no-secrets` on aina etusijalla. Vientitiedostot kirjoitetaan atomisesti mode `0600` llä . Käsittele eksplisiittistä salaisuutta sisältävää vientiä salaisena materiaalina. Päättömässä järjestelmässä ilman käyttökelpoista OS-avainnippua CLI palautuu `config.json`-tilaan `0600`-tilassa ja tulostaa kertavaroituksen; oletusvienti jää poistetuksi tässä tilassa.

---

## Nopea päästä päähän -tarkistus

Kopioitava ja liitettävä elinkaari etäasennuksen tarkistamiseen alusta alkaen — muodosta yhteys, luo
rajatun käyttöalueen token, reititä komento, vaihda takaisin ja pura määritys. Korvaa
`192.168.0.15` palvelimesi isäntänimellä/IP-osoitteella (Tailscale, LAN tai julkinen
`https://…`-URL).

```bash
# 1. Muodosta yhteys (salasana → admin-token, tallennetaan aktiiviseksi tulevana kontekstina)
omniroute connect 192.168.0.15                 # tai: --key oma_live_xxxx  (ei salasanaa)
omniroute contexts current                     # näyttää etäpalvelimen ja käyttöalueen

# 2. Käytä sitä — hallintakomennot suoritetaan nyt etäpalvelinta vasten
omniroute tokens create --name laptop --scope read   # luo käyttöalueeltaan suppeampi token
omniroute tokens list                                 # peitetty luettelo etäpalvelimelta

# 3. Vaihda edestakaisin
omniroute contexts use default                 # → paikallinen
omniroute contexts use 192-168-0-15            # → takaisin etäpalvelimeen (nimi komennosta `contexts list`)

# 4. Pura määritys. HUOMAUTUS: `contexts remove` poistaa vain PAIKALLISEN tunnistetiedon —
#    se EI peruuta tokenia palvelimella. Peruuta se ensin palvelimelta, jos
#    haluat todella poistaa käyttöoikeuden.
omniroute tokens revoke <id|prefix>            # poistaa käyttöoikeuden palvelimella
omniroute contexts remove 192-168-0-15 --yes   # poista paikallinen konteksti (vaikka se olisi aktiivinen → vaihtaa default-kontekstiin), ei vahvistuspyyntöä
```

> `--yes` tekee `contexts remove` -komennosta ei-vuorovaikutteisen (vaaditaan komentosarjoissa/CI:ssä; ilman
> sitä ei-vuorovaikutteinen komentotulkki kieltäytyy turvallisesti jumiutumisen sijaan). **Aktiivisen**
> kontekstin poistaminen vaihtaa automaattisesti `default`-kontekstiin.

---

## Tietoturvahuomautukset

- Tokenin selväkielinen arvo näytetään kerran; vain SHA-256-tiiviste tallennetaan (samoin kuin API-avaimissa).
- `omniroute connect` käyttää samaa kirjautumisen väsytyshyökkäysten estävää lukitusta ja auditointilokitusta.
- Käytä tiedonsiirtoon mieluiten HTTPS-yhteyttä tai Tailnet-verkkoa; pelkkä isäntänimi käyttää oletusarvoisesti `http://`-protokollaa lähiverkko- ja Tailscale-käytön helpottamiseksi — käytä täydellistä `https://…`-URL-osoitetta TLS-yhteyttä varten.
- Suositeltu paikallinen kontekstitiedosto on `~/.omniroute/config.json` (`chmod 600`), joka sisältää vain `credentialRef`-viittauksen; itse token tallennetaan käyttöjärjestelmän avainnippuun (`keytar`), eikä sitä koskaan tulosteta lokeihin. Ilman toimivaa natiivia avainnippua tehdyt käyttöliittymättömät asennukset käyttävät erikseen määritettynä vararatkaisuna samaa `0600`-tiedostoa ja antavat varoituksen kerran. Käytä komentoa `omniroute contexts migrate --yes` avainnippu-taustajärjestelmän asentamisen jälkeen.

---

## API-päätepisteet (viite)

| Method | Route                 | Auth                        | Scope                              |
| ------ | --------------------- | --------------------------- | ---------------------------------- |
| POST   | `/api/cli/connect`    | salasana; 2FA, jos käytössä | — (julkinen, salasanalla suojattu) |
| GET    | `/api/cli/whoami`     | käyttöoikeustunnus          | read                               |
| GET    | `/api/cli/tokens`     | käyttöoikeustunnus          | admin                              |
| POST   | `/api/cli/tokens`     | käyttöoikeustunnus          | admin                              |
| DELETE | `/api/cli/tokens/:id` | käyttöoikeustunnus          | admin                              |

Katso [openapi.yaml](../openapi.yaml) täydellisiä skeemoja varten.

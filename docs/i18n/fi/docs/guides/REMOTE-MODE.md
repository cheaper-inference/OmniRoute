# Remote Mode (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Suorita `omniroute`-CLI:tä kannettavallasi samalla, kun OmniRoute itse toimii muualla
(VPS-palvelimella, kotipalvelimella tai toisella Tailnet-verkkosi koneella). Kirjaudut kerran sisään
komennolla `omniroute connect`, minkä jälkeen **jokainen** CLI-komento kohdistuu kyseiseen
etäpalvelimeen — samat komennot ja sama tuloste, mutta suoritus tapahtuu etäpalvelimella.

Asennettavaa erillistä työkalua ei ole: etätila käyttää tavallista `omniroute`-CLI:tä
sekä rajattuja **käyttöoikeustunnuksia**.

```bash
npm install -g omniroute                 # tavallinen CLI
omniroute connect 192.168.0.15           # kirjaudu sisään (salasana → rajattu tunnus)
omniroute models list                    # ← listaa nyt ETÄPALVELIMEN mallit
omniroute configure codex                # ← kirjoittaa paikallisen Codex-profiilin etäluettelosta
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

## Käyttöalueet

Kolme hierarkkista tasoa (`admin ⊃ write ⊃ read`):

| Käyttöalue | Sallitut toiminnot                                                                              |
| ---------- | ----------------------------------------------------------------------------------------------- |
| `read`     | luettelointi/tarkastelu — `models list`, `providers status`, `logs`, `usage`, `cost`            |
| `write`    | luku **+** määritys/käyttöönotto — `setup-codex`, `keys add`, `config set`, yhdistelmät         |
| `admin`    | kirjoitus **+** hallinta — `tokens`-CRUD, palveluntarjoajien lisäys, palvelut, käytännöt, oauth |

Palvelin päättelee kunkin reitin edellyttämän käyttöalueen HTTP-metodista
(`GET`→read, muutokset→write) sekä arkaluonteisten kohteiden admin-sallittujen luettelosta
(`/api/cli/tokens`, `/api/providers`-muutokset, `/api/oauth`, `/api/services`, …).
Jos tunnuksen käyttöalue ei riitä, palvelin palauttaa tilakoodin `403` ja selkeän viestin.

> Prosesseja käynnistävät reitit (`/api/services/*`, `/api/mcp/*`, …) pysyvät
> **vain loopback-yhteyksille sallittuina** — etätunnuksella niitä ei voi koskaan käyttää käyttöalueesta riippumatta.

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

`localhost` siellä tarkoittaa** koneessa, joka käyttää selainta** , kun taas OmniRoute:n PKCE takaisinsoittopalvelin kuuntelee** palvelimen** loopback. Avaa kojelauta LAN -osoitteeseen, kuten `http://192.168.0.15:20128`, ja nämä kaksi eivät koskaan kohtaa: valtuutuskoodi toimitetaan oman kannettavan tietokoneen `localhost:1455` laitteeseen, jossa mikään ei kuuntele, ja palveluntarjoaja epäonnistuu kirjautumisen havaitsematta virhettä.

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

> **Eikö SSH ole pääsyä?** Codex ja Grok CLI hyväksyvät myös liitetyn tunnuksen — the** Liitä API -avain** /** Tuo auth.json** -välilehti yhteysvalintaikkunassa. Tällä polulla ei ole takaisinsoittoa, joten se toimii mistä tahansa lähteestä. Codex hyväksyy lisäksi paljaan käyttöoikeustunnuksen tai `~/.codex/auth.json` -istuntoblobin. Läpinäkyvä Codex henkilökohtainen käyttöoikeustunnus (`at-...`) menee sisään** Käyttöoikeustunnus** -välilehti. Tili tarkistetaan ennen tunnuksen tallentamista. Tokenilla on rajallinen käyttöikä, ja sitä tulee kiertää, vaikka liikkeeseenlaskija ei tarjoaisi voimassaoloaikaa. Paikallisen yhteyden poistaminen ei peruuta ylävirran merkkiä. Kumoa se https://chatgpt.com/admin/access-tokens. ssä Tämä on yhteensopivuus luotettavan yksityisen käyttöönoton virallisen valtuutuksen kanssa, ei hyväksyntä. Omalla käyttöoikeussivulla kuvataan tällä hetkellä Business- ja Enterprise-työtilat; yleiset Codex -todennusdokumentit kuvaavat edelleen Enterprisea.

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

## Koodauksen CLI-työkalun määrittäminen etäluettelosta

`omniroute configure` lukee **aktiivisen palvelimen** reaaliaikaisen mallikatalogin ja kirjoittaa asetustiedoston **sinun** koneellesi.

```bash
omniroute configure codex
#   Palveluntarjoajat: glm, kmc, ollamacloud, opencode-go, …
#   Palveluntarjoaja: glm
#   Mallin tunnus: glm/glm-5.2
#   ✔ Kirjoitettu ~/.codex/glm52.config.toml
#   Käyttö:  codex --profile glm52

# ei-interaktiivinen
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# pidä usein käytetty malli interaktiivisen valitsimen yläosassa
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Valitsin säilyttää paikallisessa tiedostossa `model-preferences.json` vain mallitunnukset (ei koskaan URL-osoitteita tai tunnistetietoja), rajattuina kontekstin ja CLI-kohteen mukaan. Suosikit näytetään ennen viimeisimpiä valintoja. Käytä `--unfavorite`-lippua poistaaksesi valitun mallin kyseisen kontekstin ja kohteen luettelosta.

Kirjoitettu profiili viittaa päättelyavaimeen ympäristömuuttujan `OMNIROUTE_API_KEY` kautta. Salaisuutta ei kirjoiteta levylle koskaan. Kertaluonteisesta Codex-perusasetuksesta (`[model_providers.omniroute]`-lohko) on lisätietoja tiedostossa [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI:n käynnistäminen etäpalvelimelle (asetuksia ei kirjoiteta)

`omniroute run <target>` huomioi myös aktiivisen kontekstin: etäpalvelimen perus-URL ja kontekstin tunnistetiedot injektoidaan vain käynnistettyyn prosessiin.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → etä
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Esikatsele tarkalleen, mitä käynnistettäisiin (vain ympäristömuuttujien nimet, ei arvoja):
omniroute run codex --dry-run --json
```

Kohteet: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (ainoa lähde: `bin/cli/cli-manifest.mjs`). Qwen ja Gemini käynnistyvät väliaikaisessa eristetyssä kotihakemistossa, joka poistetaan lopetettaessa, joten käynnistys ei koskaan koske henkilökohtaisiin työkalujen asetuksiisi eikä vuoda niihin.

### Asennuskomennot CLI-työkaluittain

Jokaisella tuetulla CLI-työkalulla on etätietoinen asennuskomento (kaikki noudattavat aktiivista kontekstia tai `--remote <url> --api-key <key>`):

| CLI         | Komento                    | Mitä se kirjoittaa                                                                                                                                                                                                     |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml`-profiilit (mallikohtaisesti)                                                                                                                                                             |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (mallikohtaisesti)                                                                                                                                                           |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json`: palveluntarjoaja `omniroute` openai-yhteensopivalla rajapinnalla ja kaikki katalogin mallit (suorita `opencode -m omniroute/<model>`)                                              |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI-tila) + tulostaa VS Code -laajennuksen asetukset liitettäväksi (OpenAI-yhteensopiva, Base URL **ilman** `/v1`)                                                         |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*`-asetukset: OpenAI-yhteensopiva, Base URL **kanssa** `/v1`                                                                                                 |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI): `provider: openai`, `apiBase` **kanssa** `/v1`, avain `${{ secrets.OMNIROUTE_API_KEY }}`-kautta                                                              |
| Cursor      | `omniroute setup-cursor`   | tulostaa vaiheet sovellukseen (Settings → Models → Override OpenAI Base URL **kanssa** `/v1` + avain + malli). Cursorin asetukset ovat läpinäkymätön SQLite-tietokanta, joten se koskee vain chat-paneelia             |
| Roo Code    | `omniroute setup-roo`      | kirjoittaa Roo-tuontitiedoston JSON-muodossa (`~/.omniroute/roo-settings.json`) + asettaa `roo-cline.autoImportSettingsPath`-arvon + tulostaa käyttöliittymän vaiheet (OpenAI-yhteensopiva, Base URL **kanssa** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json`: palveluntarjoaja `openai-compat`, `base_url` **kanssa** `/v1`, avain `$OMNIROUTE_API_KEY`-kautta                                                                                         |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json`: `language_models.openai_compatible.omniroute`, `api_url` **kanssa** `/v1`, Zed lukee avaimen `$OMNIROUTE_API_KEY`-muuttujasta (ei koskaan kirjoiteta)                                   |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **ilman** `/v1` + `GOOSE_MODEL`) + env-resepti                                                                                                  |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **ilman** `/v1` + `model: openai/<id>`) + env-resepti (`aider --message --yes`)                                                                                                 |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json`, V4-merkintä `modelProviders.openai` + `OMNIROUTE_API_KEY` tiedostossa `~/.qwen/.env`                                                                                                          |

```bash
# OpenCode (openai-yhteensopiva palveluntarjoaja, kaikki katalogin mallit, etä-VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # pidä vain vastaavat mallit
opencode -m omniroute/glm/glm-5.2 "..."          # vie ensin OMNIROUTE_API_KEY
```

> OpenCodella on myös rikkaampi **plugin**-integraatio: `omniroute setup opencode`
> (nyt etätietoinen `--remote`-lipun kautta) asentaa paketin `@omniroute/opencode-plugin`.
> `setup-opencode` on kevyempi openai-yhteensopiva vaihtoehto. API-avainta viitataan
> `{env:OMNIROUTE_API_KEY}`-muodossa, eikä sitä kirjoiteta koskaan levylle.
>
> OpenCode v2:ssa käytä sen sijaan pakettia `@omniroute/opencode-plugin-v2`: sama katalogi,
> mutta eri latauskontrakti. Se lukee avaimen OpenCoden omasta tunnistetietovarastosta,
> kun integraatio on yhdistetty, joten etägateway ei tarvitse avainta `opencode.json`-tiedostossa lainkaan.

---

## Kontekstien hallinta (palvelimien välillä vaihtaminen)

**Konteksti** on tallennettu palvelin (baseUrl + tunnistetieto + laajuus). `omniroute connect` luo sellaisen ja tekee siitä aktiivisen; siitä eteenpäin jokainen komento kohdistuu siihen. Hallitse ja vaihda niiden välillä komennolla `omniroute contexts`:

```bash
omniroute contexts list            # kaikki kontekstit; aktiivinen on merkitty ●
omniroute contexts current         # aktiivinen palvelin, todennustila, laajuus
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Vaihda palvelimia** – jokainen seuraava komento noudattaa aktiivista kontekstia:

```bash
omniroute contexts use vps         # → kaikki komennot kohdistuvat nyt etä-VPS:ään
omniroute tokens list              #   (ajetaan VPS:ää vasten)

omniroute contexts use default     # → takaisin localhostiin
omniroute tokens list              #   (ajetaan paikallista palvelinta vasten)
```

**Lisää konteksti manuaalisesti** (`connect`-komennon sijaan), tarkastele tai nimeä uudelleen:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # yhden kontekstin kaikki tiedot
omniroute contexts rename staging stg
```

**Poista konteksti** – pyytää vahvistusta; ohita se `--yes`-lipulla (tarvitaan skripteissä / ei-interaktiivisissa kuorissa, jotka muuten kieltäytyvät turvallisesti):

```bash
omniroute contexts remove stg --yes
```

> `default`-kontekstia (localhost) ei voi poistaa. Aktiivisen kontekstin poistaminen palauttaa oletukseksi `default`-kontekstin. Vinkki: kontekstin poistaminen poistaa vain **paikallisesti** tallennetun tunnistetiedon – kumoa tunnus palvelimelta komennolla `omniroute tokens revoke <id>` poistaaksesi pääsyn kokonaan.

**Vie / tuo** konteksteja (esim. siirtääksesi niitä koneiden välillä). Vienti jättää tunnistetiedot oletuksena pois, mukaan lukien tiedostovarmistuksen tallentamat tunnistetiedot. Käytä `--include-secrets`-lippua eksplisiittisesti, kun tarvitaan siirrettävä tunnistetietoja sisältävä varmuuskopio:

```bash
omniroute contexts export --out contexts.json     # sensuroitu; oletuskohde: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # ylikirjoita; --merge säilyttää olemassa olevat
omniroute contexts migrate --yes                  # siirrä vanhat selväkieliset tunnukset avainnippuun
```

`--include-secrets` ratkaisee avainnippuviittaukset ennen vientiä ja epäonnistuu, jos jotakin viitattua tunnistetietoa ei voida lukea. `--no-secrets` on aina etusijalla. Vientitiedostot kirjoitetaan atomisesti tilassa `0600`. Käsittele eksplisiittistä salaisuuksia sisältävää vientiä salaisena materiaalina. Päätteettömissä järjestelmissä, joissa ei ole käyttökelpoista käyttöjärjestelmän avainnippua, CLI palautuu `config.json`-tiedostoon tilassa `0600` ja tulostaa kertaluonteisen varoituksen; oletusvienti pysyy sensuroituna tässä tilassa.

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

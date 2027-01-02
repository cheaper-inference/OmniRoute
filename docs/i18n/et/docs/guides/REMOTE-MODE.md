# Remote Mode (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Käivitage oma sülearvutis `omniroute` CLI samal ajal kui OmniRoute ise töötab kusagil mujal ( VPS, koduserver, mõni muu masin teie Tailnetis). Logite sisse üks kord `omniroute connect` abil ja sealt edasi sihivad CLI käsud sellele kaugserverile — samad käsud, sama väljund, just kaugjuhtimispuldi vastu käivitatud. Mõned saavad tegutseda ainult selles masinas, milles nad töötavad: vaadake [jaotist Käsud, mis jäävad teie masinasse](#commands-that-stay-on-your-machine).

Installimiseks pole teist tööriista: kaugrežiim on tavaline `omniroute` CLI plus Scod** juurdepääsumärgid** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Kuidas see töötab

```
sinu sülearvuti                          OmniRoute'i kaugserver (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (parool → tõend)           │
│  kontekst: vps     │ ───────────────►  │ väljastab piiratud õigustega   │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ juurdepääsutõendi; iga haldus-  │
│ kirjutab seadistus-│ ◄───────────────  │ marsruut kontrollib tõendi     │
│ failid KOHALIKULT  │                   │ õigustaset                     │
└────────────────────┘                   └───────────────────────────────┘
```

- **Kontekstid** salvestavad igaüks ühe serveri (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` vahetab aktiivset serverit; `default` on kohalik.
- **Juurdepääsutõendid** (`oma_live_…`) lubavad kasutada halduskäske. Need
  erinevad inferentsi API-võtmetest (`sk-…`, mida kasutatakse marsruudil `/v1/chat/completions`).
- Serveri poolel salvestatakse ainult tõendi SHA-256 räsi. Lihttekstina kuvatakse seda
  loomisel **ainult üks kord**.

---

## Ühendamine

### Haldusparooliga (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Paroolivoog loob an** admin** vaikimisi token (teil on parool, nii et teil on juba täielik kontroll). Allakäik `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Valikud: `--port <p>` (kui hostil seda pole), `--name <ctx>` (konteksti nimi), `--scope read|write|admin`. Täisväärtust URL austatakse sellisel kujul, nagu see on: `omniroute connect https://omni.example.com`.

Kui serveris on armatuurlaua kahefaktoriline autentimine lubatud (Settings → Security), keeldutakse ainult parooli andmisest: CLI küsib seejärel autentimisrakendusest koodi (või taastekoodi). Andke see mitteinteraktiivseks kasutamiseks ette `--totp <code>`.

Paroolivoog järgib armatuurlaua sisselogimispoliitikat. Kui OIDC on ainus sisselogimistee või ainult pääsukoodiga sisselogimine on sisse lülitatud, keeldutakse `omniroute connect` koos `403` samamoodi nagu armatuurlaua parooli sisselogimine; ainult parooli režiimis töötab see ikkagi hostist endast. Kasutage selle asemel eelnevalt loodud märki (järgmine jaotis).

### Eelgenereeritud märgiga

Looge armatuurlaual (või `omniroute tokens create` abil) ulatusega token ja kleepige see — parooli pole vaja:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI kinnitab selle `GET /api/cli/whoami` kaudu ja salvestab selle aktiivse kontekstina.

---

## Ulatused

Kolm taset, hierarhiline (`admin ⊃ write ⊃ read`):

| Ulatus  | Saab teha                                                                                  |
| ------- | ------------------------------------------------------------------------------------------ |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                  |
| `write` | lugeda**+** configure/apply — `setup-codex`, `config set`, kombod                          |
| `admin` | kirjutada**+** — `tokens` CRUD haldamine, pakkujate, teenuste, poliitika, oauth'i lisamine |

Server tuletab iga marsruudi nõutava ulatuse HTTP meetodist (`GET` → lugemine, mutatsioonid → kirjutamine) pluss tundlike pindade administraatori lubade loend (`/api/cli/tokens`, `/api/providers` ja `/api/provider-nodes` mutatsioonid, `/api/oauth`, `/api/services`, ...). Vaadake [jaotist Halduse autentimine](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Ebapiisava ulatusega märk saab selge sõnumiga `403`.

> Marsruudid, mis tekitavad protsesse (`/api/services/*`, `/api/mcp/*`, …), jäävad alles** ainult tagasisilmus** — kaugtoken ei jõua nendeni kunagi, olenemata ulatusest.

---

## Käsud, mis jäävad teie masinasse

Need käsud töötavad andmebaasis, failides või masina protsessides, milles nad töötavad:

| Käsk                                                                                                                                                               | Kaugserveri jaoks kasutage                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` jõuab selleni ühilduva sõlme jaoks) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                         |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                            |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                           |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                                |
| `status`                                                                                                                                                           | `health`                                                                   |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | sama käsk sellel masinal                                                   |

Kui annate kaugserverile nimeks `--context` või `--base-url`, siis nad peatuvad, ei muuda midagi ja prindivad selle asemel kasutatava käsu. Kui see tuleb ainult aktiivsest kontekstist või keskkonnast, peatuvad ka `keys add`, `keys list`, `keys remove` ja `providers rotate` ; teised tegutsevad sinu masina peal ja ütlevad seda.

`keys add`, `keys list`, `keys remove`, `providers rotate` ja `combo` käsud pöörduvad teie masina andmebaasi ainult siis, kui sihtmärk on teie masina enda server ja see server on välja lülitatud. Kolm `keys`-käsku teevad seda ka siis, kui sellel serveril pole vajalikku marsruuti. Teie masina enda server tähendab `PORT` (vaikimisi `20128`), `DASHBOARD_PORT` või `API_PORT` loopback aadressi. Mis tahes muu loopback-port võib olla kaugserveri tunnel, nii et see loetakse üheks. Ühes teie masina pordis olevat tunnelit ei saa eristada: sulgege see enne nende käskude käivitamist.

Kui muudate `PORT` pärast konteksti salvestamist, säilitab `default` kontekst vana pordi ja loetakse ka kaugserveriks. Salvestage kontekst uue pordiga ja lülituge sellele:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Antigravity ühendamine kauginstallatsiooniga

Antigravity kasutab Google'i esimese osapoole / omarakenduse nõusolekukuva. Google
väljastab autoriseerimiskoodi ainult siis, kui **tagasisuunamise loopback-aadress**
(`http://127.0.0.1:<port>/callback`) on **sisselogimise kinnitanud brauserist
ligipääsetav**. VPS-i kauginstallatsiooni korral asub see loopback-aadress
serveris, mitte teie arvutis, mistõttu nõusolekukuva **jääb igaveseks ootele ega
väljasta kunagi koodi** — tavapärase varuvariandi „kleebi tagasikutse URL” puhul
pole midagi kleepida. (See on Google'i-poolne piirang: sama hangumine ilmneb igas
puhverserveris, mis kasutab komplekti kuuluvat Antigravity töölauaklienti, mitte
ainult OmniRoute'is.)

Juhtpaneel tuvastab selle enne, kui kinni jääte: kui avate **Providers → Antigravity →
Connect** aadressilt, mis pole localhost, asendatakse üldine teade „kopeeri tagasikutse
URL” kahe alltoodud lahendusega, milles teie host ja port on juba sisestatud.
(Ka LAN-aadress läheb arvesse — selle tagasikutse seisukohast pole `192.168.x.x`
localhost.)

Antigravity ühendamiseks OmniRoute'i kauginstallatsiooniga on kaks toetatud viisi.

### Variant A — kohalik sisselogimisabiline (soovitatud)

Käivitage OAuth **oma arvutis**, kus `127.0.0.1` on ligipääsetav. Abiline
suhtleb otse Google'iga, mistõttu saab nõusolekuprotsess lõpule jõuda seal, kus
juhtpaneeli versioon seda teha ei saa.

**Kui olete juba ühendatud** (`omniroute connect <host>`), pole vaja midagi
kopeerida — abiline edastab identimisteabe teie eest sellesse installatsiooni:

```bash
# Teie KOHALIKUS arvutis (vajab Node.js-i ja brauserit):
omniroute connect 192.168.0.15        # üks kord — loob administraatori ulatusega kontekstitõendi
npx omniroute login antigravity
#   ↳ avab Google'i nõusolekukuva, püüab tagasikutse kinni kohalikus loopback-pordis,
#     vahetab selle ning POSTib identimisteabe aktiivsesse konteksti:
#
#   Antigravity on ühendatud aadressil http://192.168.0.15:20128 (ühendus abc123).
#   Midagi pole vaja kleepida — võite selle terminali sulgeda.
```

Saatmine toimub automaatselt alati, kui aktiivne kontekst osutab teisele
masinale. Selle saab kummaski suunas sundida suvandiga `--push` / `--no-push` või
suunata kindlasse konteksti suvandiga `--context <name>`.

**Kui teie arvuti ei pääse VPS-ile ligi** (tulemüüriga blokeeritud, SSH puudub,
arvuti on võrgust eraldatud), töötab abiline ikkagi — see _vajab_ ainult Google'it.
Kasutage suvandit `--no-push` või laske saatmisel lihtsalt nurjuda: juba lõpule
viidud autoriseerimise hülgamise asemel kuvatakse varuvariandina identimisteabe
plokk.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Seejärel avage **kaugserveri** juhtpaneelil **Providers → Antigravity → Connect** ja
kleepige `omniroute-cred-v1.…` plokk väljale **Step 2** (see aktsepteerib nii
tagasikutse URL-i kui ka identimisteabe plokki). OmniRoute dekodeerib selle, käivitab
serveris Cloud Code'i kasutuselevõtu ja salvestab ühenduse püsivalt.

> Plokk sisaldab värskendustõendit — käsitlege seda nagu parooli. Saatmise korral
> edastatakse see üks kord teie konteksti autenditud ühenduse kaudu; kleepimise korral
> teie juhtpaneeli ühenduse kaudu. Mõlemal juhul talletatakse see krüptitult ning
> õnnestunud saatmise korral ei kuvata seda kunagi teie terminalis.

Suvandid: `--no-browser` (URL-i kuvamine automaatse avamise asemel), `--port <n>`
(loopback-pordi fikseerimine), `--timeout <ms>`, `--push` / `--no-push` (automaatse
edastamise alistamine), `--context <name>` (kindla konteksti sihtimine).

### Variant B — SSH kohaliku pordiedastuse tunnel

Kui teil on VPS-ile SSH-ligipääs, edastage juhtpaneeli port nii, et
loopback-tagasikutse jõuaks tunneli kaudu tagasi serverisse:

```bash
# Teie KOHALIKUS arvutis:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# seejärel avage oma KOHALIKUS brauseris http://localhost:20128 ja ühendage Antigravity
# tavapäraselt — ümbersuunamine aadressile 127.0.0.1:20128/callback jõuab nüüd SSH kaudu VPS-i.
```

Kuna pääsete juhtpaneelile ligi aadressil `localhost:20128`, viiakse Google'i
nõusolekuprotsess lõpule ja tagasikutse edastatakse sama tunneli kaudu serverisse —
identimisteabe plokki pole vaja. Hoidke tunnel avatuna, kuni ühendus kuvatakse
aktiivsena.

Erinevalt allpool kirjeldatud fikseeritud loopback-aadressiga pakkujatest piisab
siin **ühest pordiedastusest**: Antigravity tagasikutse kasutab juhtpaneeli enda
porti, seega pole vaja tunnelida teist pakkujapõhist porti.

> Täielikult ilma kasutajaliideseta alternatiivina (ilma abilise ja tunnelita) saate
> seadistada **enda** Google OAuth-i veebirakenduse identimisteabe ja avaliku baas-URL-i;
> vaadake pakkuja OAuth-i keskkonnamuutujaid. Kumbki ülaltoodud variant ei vaja
> Google'is lisaseadistust.

---

## Codex / Grok ühendamine kauginstalli abil (fikseeritud silmuse pakkujad)

Codex, xAI (`xai-oauth`) ja Grok CLI (`grok-cli`) registreerivad a** fikseeritud** loopback `redirect_uri` nende ülesvoolu OAuth rakendusega. OmniRoute ei saa seda muuta — pakkuja saadab brauseri alati tagasi samale kõvakodeeritud aadressile:

| Pakkuja     | Parandatud tagasihelistamine, kuhu teenusepakkuja ümber suunab |
| ----------- | -------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                          |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                              |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                              |

`localhost` seal tähendab** brauserit töötav masin** , samas kui OmniRoute PKCE tagasihelistamisserver kuulab** serveri oma** loopback. Avage armatuurlaud LAN-aadressil (nt `http://192.168.0.15:20128` ja need kaks ei kohtu kunagi: autoriseerimiskood saadetakse teie sülearvuti `localhost:1455`, kus midagi ei kuula ja teenusepakkuja ebaõnnestub sisselogimisel, ilma et tekiks viga.

Armatuurlaud tuvastab selle enne hüpikakna avamist ja näitab tunneli käsku selle asemel, et lasta sisselogimisel vaikselt nurjuda (#8046).

### Parandage — edasi** mõlemad** sadamad

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Vaja on kahte edastamist ja ainult ühe edastamine ebaõnnestub:

- **`20128`** (armatuurlaua port) muudab lähtekoha tõeliseks kohalikuks hostiks, mistõttu OmniRoute käivitab üldse PKCE tagasihelistamisserveri — a LAN päritolu ei jõua kunagi sellesse haru.
- **`1455`** (teenusepakkuja fikseeritud tagasihelistamisport) on see, kuhu brauser tagasi saadetakse; see peab läbima serveri loopbacki.

Vahetage `1455` `56121`/`56122` vastu, kui ühendate xAI või Grok CLI, ja `20128` oma tegeliku armatuurlaua pordi vastu. Hoidke tunnel avatuna, kuni ühendus kuvatakse aktiivsena.

> **Kas SSH pole juurdepääsu?** Codex ja Grok CLI aktsepteerivad ka kleebitud märgi — the** Kleepige API võti** /** Importige auth.json** ühendamise dialoogi vahekaart. Sellel teel pole tagasihelistamist, seega töötab see mis tahes päritolust. Codex aktsepteerib lisaks palja juurdepääsu luba või `~/.codex/auth.json` seansi blobi. Läbipaistmatu Codex isiklik juurdepääsuluba (`at-...`) läheb sisse** Juurdepääsuluba** sakk. Kontot kontrollitakse enne märgi salvestamist. Tokenil on piiratud kasutusiga ja seda tuleks pöörata, isegi kui väljastaja ei paku aegumist. Kohaliku ühenduse kustutamine ei tühista ülesvoolu luba. Tühista see <https://chatgpt.com/admin/access-tokens>. See on ühilduvus usaldusväärse privaatse juurutamise ametliku mandaadiga, mitte kinnitus. Spetsiaalsel juurdepääsulubade lehel kirjeldatakse praegu ettevõtte ja ettevõtte tööruume; üldised Codex autentimisdokumendid kirjeldavad endiselt Enterprise'i.

---

## Tokenite haldamine

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ kuvab saladuse ÜKS kord — kopeeri see kohe
omniroute tokens list                 # maskeeritud: id, nimi, scope, eesliide, staatus, aegumine
omniroute tokens revoke <id|prefix>   # tühista kohe
omniroute tokens scopes               # selgitab kolme scope-ulatust
```

`tokens`-käsud nõuavad **admin**-mandaati. Tokeneid saab hallata ka armatuurlaual jaotises **Seaded → Juurdepääsutokenid** (loo, tühista, kopeeri üks kord).

Tokenit ei saa kunagi väljastada suurema õiguse ulatusega, kui selle looja omab. `admin`-tokeni saab luua ainult operaator: armatuurlaua seanss, kohalik CLI serveril endal või `omniroute connect` parooliga. Masinmandaadid (`admin`-juurdepääsutoken või API-võti `manage`/`admin`-ulatusega) saavad väljastada ainult `write`- ja `read`-tokeneid. Kui nad küsivad `--scope admin`, tagastatakse `403`. Sisselogimise väljalülitamine ei ava tokenite väljastamist: mis tahes ulatusega juurdepääsutoken on mandaat, mida alati autenditud marsruudid aktsepteerivad, seega saab anonüümne kutse igas ulatuses vastuseks `401`.

---

## Kodeerimise CLI seadistamine kaugkataloogist

`omniroute configure` loeb** aktiivne server** reaalajas mudelikataloog ja kirjutab konfiguratsiooni** sinu** masin.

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

Valija hoiab kohalikus `model-preferences.json` failis ainult mudelit IDs (mitte kunagi URLs ega mandaate), mille ulatus on konteksti ja CLI sihtmärk. Lemmikud kuvatakse enne hiljutisi valikuid; kasutage `--unfavorite`, et eemaldada valitud mudel sellest context/target loendist.

Kirjalik profiil viitab env var (`OMNIROUTE_API_KEY`) — järeldusvõtmele, saladust ei kirjutata kunagi kettale. Ühekordse Codex põhiseadistuse ( `[model_providers.omniroute]` ploki) kohta vaadake [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI käivitamine kaugjuhtimispuldi vastu (konfiguratsiooni pole kirjutatud)

`omniroute run <target>` austab ka aktiivset konteksti: kaugbaas URL ja konteksti mandaat sisestatakse ainult loodud protsessi.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Sihtmärgid: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (üks allikas: `bin/cli/cli-manifest.mjs`). Qwen ja Gemini töötavad ajutise isoleeritud koduga, mis eemaldatakse väljumisel, nii et käivitamine ei puuduta kunagi — ega leki — teie isikliku tööriista konfiguratsiooni.

### CLI-põhised häälestuskäsud

Igal toetatud CLI on kaugteadlik häälestuskäsk (kõik austavad aktiivset konteksti või `--remote <url> --api-key <key>`). Tööriist vajab API-võtit, kuna juurdepääsuluba pole mudelite jaoks mõeldud. Käsud, mis salvestavad võtme tööriista sätetesse, võtavad neist esimese olemasoleva: `--api-key`, kontekstis salvestatud API klahv, `OMNIROUTE_API_KEY`.

| CLI         | Käsk                       | Mida see kirjutab                                                                                                                                                                |
| ----------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profiilid (mudeli kohta)                                                                                                                           |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (mudeli kohta)                                                                                                                         |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — `omniroute` openai-ga ühilduv pakkuja iga kataloogimudeliga (käivita `opencode -m omniroute/<model>`)                                       |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI režiim) + prindib kleepimiseks VS koodilaiendi sätted (OpenAI-ga ühilduv, Base URL** ilma** `/v1`)                               |
| Kilo kood   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kood `kilocode.*` — OpenAI-ga ühilduv, Base URL** koos** `/v1`                                                                        |
| Jätka       | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** koos** `/v1`, võti `${{ secrets.OMNIROUTE_API_KEY }}` kaudu                           |
| Cursor      | `omniroute setup-cursor`   | prindib rakendusesisesed sammud (Seaded → Mudelid → Alista OpenAI Base URL** koos** `/v1` + võti + mudel). Cursor konfiguratsioon on ainult läbipaistmatu SQLite — vestluspaneel |
| Roo kood    | `omniroute setup-roo`      | kirjutab Roo import JSON (`~/.omniroute/roo-settings.json`) + seab `roo-cline.autoImportSettingsPath` + prindib UI sammud (OpenAI-ga ühilduv, Base URL** koos** `/v1`)           |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat`, `base_url`** koos** `/v1`, võti `$OMNIROUTE_API_KEY` kaudu                                                                       |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** koos** `/v1`, klahvi luges Zed `$OMNIROUTE_API_KEY` st (pole kunagi kirjutatud)       |
| Hani        | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** ilma** `/v1` + `GOOSE_MODEL`) + env retsept                                                             |
| Abimees     | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** ilma** `/v1` + `model: openai/<id>`) + env retsept (`aider --message --yes`)                                                            |
| Qwen kood   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` sisestus + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                              |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode on ka rikkam** pistikprogramm** integreerimine: `omniroute setup opencode` (nüüd kaugteadlik `--remote` kaudu) installib `@omniroute/opencode-plugin`. `setup-opencode` on kerge openai-ühilduv alternatiiv. API-klahvile viidatakse `{env:OMNIROUTE_API_KEY}` kaudu. — pole kunagi kettale kirjutatud.
>
> OpenCode v2 puhul kasutage selle asemel `@omniroute/opencode-plugin-v2` : sama kataloog, erinev laadimisleping. See loeb võtit OpenCode enda mandaadisalvest, kui integratsioon on ühendatud, nii et kauglüüs ei vaja `opencode.json` üldse võtit.

---

## Kontekstide haldamine (serverite vahel vahetamine)

A** konteksti** on salvestatud server (baseUrl + mandaadi + ulatus). `omniroute connect` loob selle ja muudab selle aktiivseks; sellest ajast sihivad käsud seda. Hallake ja vahetage neid `omniroute contexts` abil:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Vaheta servereid** — käsud järgivad aktiivset konteksti, välja arvatud [need, mis jäävad teie masinasse](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Valige ühe käsu server** ilma ümberlülitamiseta. `--context` nimetab salvestatud serverit, `--base-url` võtab suvalise aadressi ja `--api-key` on saatmise võti. Nad töötavad enne ja pärast käsku:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Järjekord on: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, aktiivne kontekst. `launch`, `launch-codex`, `fcc-claude` ja `setup-*` käsud ei loe `OMNIROUTE_BASE_URL`. Käskluses, millel on ka `--port`, võidavad selle üle `--base-url` ja `--context`.
- Konteksti mandaat läheb ainult selle konteksti serverisse.
- Tühi väärtus ja kontekst, mida ei salvestata, on vead ja päringut ei saadeta.
- Käsk, mis saadab muudatuse teise serverisse või palub teil muudatuse kinnitada, prindib esmalt stderrile aadressi: `Server: https://staging.example.com:20128`. `--quiet` peidab selle.
- Mõned käsud kasutavad ühte neist nimedest millegi muu jaoks. Pärast `nodes add` on `--base-url` sõlme aadress; pärast `cost`, `--api-key` näitab ainult selle nime või ID-ga võtit. Enne käsku valivad mõlemad ikkagi serveri ja võtme.

**Lisage kontekst käsitsi** ( `connect` asemel), kontrollige või nimetage ümber:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Eemaldage kontekst** — küsib kinnitust; selle vahelejätmiseks läbige `--yes` (nõutav skriptide / mitteinteraktiivsete kestade jaoks, mis muidu ohutult langevad):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) ei saa eemaldada. Aktiivse konteksti eemaldamine langeb tagasi `default`. Näpunäide: konteksti eemaldamisel langeb ainult** kohalik** salvestatud mandaat — tühistab `omniroute tokens revoke <id>` ga serveris oleva loa, et tegelikult juurdepääs kaotada.

**Eksport / import** kontekstides (nt masinate vahel teisaldamiseks). Eksportides jäetakse vaikimisi välja mandaadid, sealhulgas faili varufaili salvestatud mandaadid. Kasutage `--include-secrets` selgesõnaliselt, kui on vaja kaasaskantavat mandaati kandvat varukoopiat:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` resolves keychain references before exporting and fails if any referenced credential cannot be read. `--no-secrets` always takes precedence. Export files are written atomically with mode `0600`. Treat an explicit secret-bearing export as secret material. On headless systems without a usable OS keychain, the CLI falls back to `config.json` with mode `0600` and prints a one-time warning; a default export remains redacted in this mode.

---

## Kiire täielik kontroll

Kopeeritav ja kleebitav töövoog kaugseadistuse nullist kontrollimiseks — ühenduse loomine, piiratud
ulatusega tokeni väljastamine, käsu suunamine, tagasi vahetamine ja eemaldamine. Asendage
`192.168.0.15` oma serveri hostinime/IP-ga (Tailscale, LAN või avalik
`https://…` URL).

```bash
# 1. Loo ühendus (parool → administraatori token, salvestatakse kontekstina, mis muutub aktiivseks)
omniroute connect 192.168.0.15                 # või: --key oma_live_xxxx  (paroolita)
omniroute contexts current                     # kuvab kaugserveri ja ulatuse

# 2. Kasuta seda — halduskäsud käivitatakse nüüd kaugserveri suhtes
omniroute tokens create --name laptop --scope read   # väljasta kitsama ulatusega token
omniroute tokens list                                 # kaugserverist saadud maskitud loend

# 3. Vaheta edasi-tagasi
omniroute contexts use default                 # → kohalik
omniroute contexts use 192-168-0-15            # → taas kaugserver (nimi pärineb käsust `contexts list`)

# 4. Eemalda seadistus. MÄRKUS: `contexts remove` kustutab ainult KOHALIKU mandaadi —
#    see EI tühista tokenit serveris. Vajaduse korral tühista see esmalt serveris,
#    et juurdepääs tegelikult lõpetada.
omniroute tokens revoke <id|prefix>            # lõpetab juurdepääsu serveris
omniroute contexts remove 192-168-0-15 --yes   # eemalda kohalik kontekst (isegi kui aktiivne → võetakse kasutusele default), kinnitust küsimata
```

> `--yes` muudab käsu `contexts remove` mitteinteraktiivseks (nõutav skriptides/CI-s; ilma
> selleta keeldub mitteinteraktiivne kest turvaliselt, selle asemel et ootele jääda). **Aktiivse**
> konteksti eemaldamisel võetakse automaatselt kasutusele `default`.

---

## Turvamärkused

- Tokeni avateksti kuvatakse üks kord; püsivalt salvestatakse ainult SHA-256 räsi (nagu API võtmete puhul).
- `omniroute connect` kasutab sama jõuründekatsete blokeerimist ja auditilogimist nagu sisselogimine.
- Eelista transpordiks HTTPS-i või Tailneti; protokollita host kasutab vaikimisi `http://`-i
  LAN-i/Tailscale'i mugavuse huvides — TLS-i kasutamiseks edasta täielik `https://…` URL.
- Eelistatud kohalik kontekstifail on `~/.omniroute/config.json` (`chmod 600`),
  mis sisaldab ainult välja `credentialRef`; token ise salvestatakse operatsioonisüsteemi
  võtmehoidlasse (`keytar`) ja seda ei väljastata kunagi logidesse. Ilma toimiva
  natiivse võtmehoidlata ekraanita installid kasutavad selgesõnaliselt sama `0600`
  faili varuvariandina ja väljastavad ühe korra hoiatuse. Pärast võtmehoidla
  taustsüsteemi installimist kasuta käsku `omniroute contexts migrate --yes`.

---

## API lõpp-punktid (viide)

| Meetod | Marsruut              | Autentimine              | Ulatus                         |
| ------ | --------------------- | ------------------------ | ------------------------------ |
| POST   | `/api/cli/connect`    | parool; 2FA, kui lubatud | — (avalik, parooliga kaitstud) |
| GET    | `/api/cli/whoami`     | juurdepääsutoken         | read                           |
| GET    | `/api/cli/tokens`     | juurdepääsutoken         | admin                          |
| POST   | `/api/cli/tokens`     | juurdepääsutoken         | admin                          |
| DELETE | `/api/cli/tokens/:id` | juurdepääsutoken         | admin                          |

Täielikud skeemid leiate failist [openapi.yaml](../openapi.yaml).

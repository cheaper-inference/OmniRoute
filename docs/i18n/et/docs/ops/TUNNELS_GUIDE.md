# Tunnels Guide (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Tõe allikas:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute saab oma kohaliku serveri (`http://localhost:20128`) avaldada avalikule Internetile kolme tunneli taustaprogrammi kaudu. See on kasulik:

- OAuth tagasihelistamised pilveteenuse pakkujatelt (Antigravity, Gemini, Cursor), mis vajavad avalikult kättesaadavat ümbersuunamist URL.
- Jagage oma kohalikku eksemplari meeskonnakaaslastega ilma VM kasutamata.
- Mobiilne, kaug- või võrkudevaheline testimine.

Kõiki kolme taustaprogrammi hallatakse protsessisiseselt — OmniRoute starts/stops aluseks olevat binaarfaili või SDK armatuurlaualt või REST API. Pöördpuhverserverit ega süsteemset seadistamist pole vaja.

## Taustsüsteemide ülevaade

| Taustsüsteem                | Püsivus                                                          | Maksumus                     | Seadistamine                                                   |
| --------------------------- | ---------------------------------------------------------------- | ---------------------------- | -------------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Ajutine (URL muutub iga taaskäivituse korral)                    | Tasuta                       | Puudub — installib `cloudflared` automaatselt                  |
| **ngrok**                   | Püsiv, kui seadistatud on tasuline pakett või fikseeritud domeen | Tasuta pakett + tasuline     | Vajab ngroki kontot + authtoken'it                             |
| **Tailscale Funnel**        | Püsiv sõlmepõhiselt teie tailnet'is                              | Isiklikuks kasutuseks tasuta | Vajab Tailscale'i installimist + sisselogimist + Funneli ACL-i |

Teostused asuvad failides `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` ja `src/lib/tailscaleTunnel.ts`. Kõik kolm tagastavad
ühise struktuuriga `status`-objekti väljadega `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` ja `lastError`, et juhtpaneel saaks neid ühtemoodi kuvada.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` käitab `cloudflared`-i alamprotsessina. See toetab
kahte režiimi, mille valik sõltub sellest, kas nimega tunneli konfiguratsioon on antud:

- **Kiirtunnel (vaikimisi).** Käitab käsku `cloudflared tunnel --url
http://localhost:<apiPort>` ja parsib standardsest väljundist määratud `*.trycloudflare.com` URL-i.
  URL-id on ajutised ja muutuvad iga taaskäivituse korral.
- **Nimega tunnel (valikuline).** Kui `CLOUDFLARED_CONFIG` osutab kohalikult hallatavale
  cloudflaredi failile `config.yml`, käitab OmniRoute käsku `cloudflared tunnel --no-autoupdate
--config <path> run`, mis annab teile **püsiva nimega hostinime**. Konfiguratsioon
  sisaldab tunneli UUID-d, `credentials-file`-i ja `ingress`-marsruutimist, mistõttu
  parameetrit `--url` ei edastata ning Zero Trusti juhtpaneeli luba pole vaja. `run` loeb
  mandaate konfiguratsioonis määratud `credentials-file`-i absoluutselt teelt — faili `cert.pem`
  pole vaja (seda kasutatakse ainult tunneli elutsükli haldamiseks).

Põhikäitumised:

- **Automaatne installimine.** Esmakordsel kasutamisel laadib OmniRoute alla uusima `cloudflared`-i
  binaarfaili ametlikest GitHubi väljalasetest (hallatud install asub kataloogis
  `DATA_DIR/cloudflared/`). Allalaaditud artefakti SHA256 kontrollitakse enne käivitamist
  väljalaske manifesti alusel.
- **Protsessi järelevalve.** Cloudflaredi PID ja tuvastatud URL talletatakse failis
  `quick-tunnel-state.json`, et juhtpaneel saaks pärast uuesti laadimist oleku taastada.

### Nimega tunneli seadistamine (püsiv hostinimi)

1. Looge cloudflaredi CLI abil kohalikult hallatav tunnel (ühekordselt):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Looge fail `~/.cloudflared/config.yml`, mis marsruudib teie hostinime OmniRoute'i kohalikku
   API porti (vaikimisi 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Suunake OmniRoute konfiguratsioonile ja (taas)käivitage tunnel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # valikuline — alistab hostinime, mille OmniRoute esitab; vastasel juhul loetakse see
   # konfiguratsiooni esimesest ingress-reeglist:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Lubage tunnel samamoodi nagu kiirtunnel (REST-i / juhtpaneeli / alltoodud CLI
   kaudu). Nimega tunnel ei väljasta avalikku URL-i, mida saaks eraldada, seega tuvastatakse
   valmisolek cloudflaredi registreeritud servavõrguühenduse põhjal ning `publicUrl`/`apiUrl`
   esitatakse `CLOUDFLARED_HOSTNAME`-i (või konfiguratsiooni esimese ingress-hostinime) alusel.

### Lubamine / keelamine REST-i kaudu

Lõpp-punkt kasutab päringukeha `{action: "enable" | "disable"}`, mitte eraldi
`start`/`stop` teid. Vajalik on haldusautentimine (administraatori seanss või administraatori API võti).

```bash
# Luba
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Olek
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Keela
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Või juhtpaneeli kaudu: **Settings → Tunnels → Cloudflare**.

### Valikulised keskkonnamuutujad

| Muutuja                                              | Otstarve                                                                                                                                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Kahendfaili tee alistamine. Kui see on määratud ja kehtiv, kasutab OmniRoute seda allalaadimise asemel.                                                                          |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transpordiprotokoll (vaikimisi `http2`; toetatud on ka `quic` ja `auto`).                                                                                                        |
| `CLOUDFLARED_CONFIG`                                 | Kohalikult hallatava cloudflaredi faili `config.yml` tee. Kui see on määratud, käivitab OmniRoute kiirtunneli asemel **nimelise/püsiva** tunneli (`tunnel --config <path> run`). |
| `CLOUDFLARED_HOSTNAME`                               | Alistab nimelise tunneli avaliku hostinime (nt `ai.example.com`). Kui see pole määratud, loetakse hostinimi konfiguratsiooni esimesest `ingress`-kirjest.                        |

## 2. ngrok

`src/lib/ngrokTunnel.ts` kasutab**`@ngrok/ngrok` SDK** (protsessis, CLI alamprotsess puudub). Algmoodul imporditakse esimesel käivitamisel laisalt, nii et platvormid, millel pole eelkoostatud binaarfaile, ei riku rakendust alglaadimisel.

### Eeldused

1. Registreeruge aadressil <https://ngrok.com>.
2. Kopeerige oma autentik ngrok armatuurlaualt.
3. Esitage see järgmiselt:
   - `.env`: `NGROK_AUTHTOKEN=<token>` või
   - Armatuurlaud:** Seaded → Tunnelid → ngrok** , või
   - REST body (ühekordne): `{"action":"enable","authToken":"<token>"}`, aktsepteeritakse ainult sellest masinast või selle kohalikust võrgust (loopback või privaatne LAN, mitte kunagi pöördpuhverserveri kaudu). Kaugjuhtpaneel võimaldab luua tunneli serveri `NGROK_AUTHTOKEN`.

Kui kumbki pole konfigureeritud, tagastab olek `phase: "needs_auth"`.

### Luba / keela REST kaudu

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Vastus sisaldab määratud `publicUrl` (nt `https://abcd-1234.ngrok-free.app`). Kohandatud domeenid, piirkonnad ja poliitikareeglid tuleb konfigureerida ngrok armatuurlaual. — OmniRoute ise edastab ainult kohaliku sihtmärgi URL SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` korraldab süsteemi `tailscale` CLI, et paljastada kohalik API port** Lehter** (Tailscale avaliku Interneti väljapääs teenindamiseks). See toetab kogu elutsüklit: installimine, sisselogimine, deemoni käivitamine, lubamine, keelamine.

Rakendus kutsub esile `tailscale funnel --bg <port>` (taustarežiim). Avalik URL on kujuga `https://<machine>.<tailnet>.ts.net/`.

### Eeldused

1. Installige Tailscale (või laske OmniRoute seda teha — vaadake `install` lõpp-punkti allpool).
2. Logige sisse (`tailscale login` või OmniRoute `login` lõpp-punkti kaudu).
3. Lubage oma tagavõrgu jaoks Tailscale administraatorikonsoolis kanal:
   <https://login.tailscale.com/admin/settings/features>.

Linux ja macOS puhul vajab deemon (`tailscaled`) juhtimiseks `sudo`. POST lõpp-punktid aktsepteerivad valikulist `sudoPassword` välja, mis edastatakse kõne ajaks OmniRoute MITM parooli vahemällu (`getCachedPassword` / `setCachedPassword`). Windows kasutab vaiketeenuse installimist aadressil `C:\Program Files\Tailscale\tailscale.exe`.

### Mida lubada ja peatada

OmniRoute haldab ühte sisestust Tailscale: `/` pordis 443, osutades omaenda API pordile.

**Luba** avab selle kirje. Kui port 443 on juba mõne teise Tailscale kirje kasutuses või kui praeguseid kirjeid ei saa lugeda, vastab see `409` koos põhjusega ega muuda midagi.

**Peatus** sulgeb selle kirje ja loeb seejärel kirjed uuesti selle kinnitamiseks. Kui seda ei saa kinnitada, vastab see `500`, tunnel jääb märgituks lubatuks ja saate olekut kontrollida nupuga `tailscale funnel status`. Vastusel on veel kaks välja:

| Väli     | Väärtus          | Tähendus                                                                       |
| -------- | ---------------- | ------------------------------------------------------------------------------ |
| `funnel` | `closed`         | Lehter on suletud                                                              |
| `funnel` | `closed_port`    | Lehter on suletud ja lehter on nüüd kogu pordi 443 jaoks välja lülitatud       |
| `funnel` | `open_elsewhere` | OmniRoute sisestus on suletud, kuid teine hoiab pordi 443 avatuna              |
| `daemon` | `stopped`        | OmniRoute oli `tailscaled` alustanud ja see lõppes                             |
| `daemon` | `not_ours`       | OmniRoute ei käivitanud `tailscaled`, nii et see töötab edasi                  |
| `daemon` | `needs_password` | OmniRoute käivitas `tailscaled`, kuid vajab selle peatamiseks `sudoPassword` d |
| `daemon` | `unverified`     | Pole kindel, kas OmniRoute alustas `tailscaled`, või et see lõppes             |
| `daemon` | `kept_in_use`    | OmniRoute alustas `tailscaled`, kuid selle kaudu serveeritakse midagi muud     |

Windows puhul on Tailscale kogu masina teenus ja OmniRoute ei peata seda kunagi.

### REST lõpp-punktid

Tailscale pind on rikkalikum kui teistel taustaprogrammidel, kuna installimine, sisselogimine, deemon ja tunnel on erinevad probleemid.

| Lõpp-punkt                            | meetod | Eesmärk                                                                  |
| ------------------------------------- | ------ | ------------------------------------------------------------------------ |
| `/api/tunnels/tailscale`              | `GET`  | Tunneli koondolek (`phase`, `tunnelUrl`, `apiUrl` jne)                   |
| `/api/tunnels/tailscale/check`        | `GET`  | Madalama taseme kontroll: installitud? sisse loginud? deemon töötab?     |
| `/api/tunnels/tailscale/install`      | `POST` | Installige Tailscale (SSE-voogesitusega edenemissündmused) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Käivitage `tailscaled` saidil Linux/macOS                                |
| `/api/tunnels/tailscale/login`        | `POST` | Alustage sisselogimisvoogu; tagastab brauseris avamiseks `authUrl`       |
| `/api/tunnels/tailscale/enable`       | `POST` | Käivitage API pordi lehter                                               |
| `/api/tunnels/tailscale/disable`      | `POST` | Peatage lehter                                                           |

Kõik Tailscale lõpp-punktid nõuavad haldamise autentimist (vt `routeUtils.ts :: requireTailscaleAuth`).

Näidis lubamine:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Kui lehter pole administraatorikonsoolis lubatud, sisaldab vastus brauseris avamiseks `funnelNotEnabled: true` pluss `enableUrl`.

### Valikuline env vars

| Muutuv          | Eesmärk                          |
| --------------- | -------------------------------- |
| `TAILSCALE_BIN` | `tailscale` binaartee alistamine |

## Lõpp-punkti kokkuvõte

| Lõpp-punkt                            | meetod | Keha                                | Aut       |
| ------------------------------------- | ------ | ----------------------------------- | --------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | juhtimine |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | juhtimine |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | juhtimine |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | juhtimine |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | juhtimine |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | juhtimine |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | juhtimine |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | juhtimine |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | juhtimine |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | juhtimine |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | juhtimine |

Keskne `/api/settings/tunnels` lõpp-punkt — puudub, iga taustaprogramm on sõltumatu.

ngrok `POST` aktsepteerib `authToken` kehas ainult loopbackist või privaatsest LAN; kaughelistaja saab `403` ja lubab tunneli serveri `NGROK_AUTHTOKEN`.

## OAuthi tagasikutsega seotud kaalutlused

Kui avaldate OmniRoute’i tunneli kaudu, peavad juhtpaneel ja OAuthi vood
koostama tagasikutse URL-id **avaliku** hostinime, mitte `localhost`-i alusel. Vastasel juhul
suunab OAuthi pakkuja kasutaja tagasi URL-ile, millele tema serverid ligi ei pääse,
ja käepigistus nurjub.

Juhtpaneelil tehtavad muudatused ja seadete salvestamine ei nõua tunneli hostinime fikseerimist
muutujas `NEXT_PUBLIC_BASE_URL`. Autenditud juhtpaneel saadab sama päritoluga ebaturvalised
päringud koos seansiga seotud CSRF-loaga, seega saab ajutisi Cloudflare Quick Tunneli
hoste pärast sisselogimist endiselt tavapäraseks kasutajaliidese kaudu haldamiseks kasutada.

Määrake:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

ja taaskäivitage OmniRoute enne OAuthi käivitamist. Ajutiste Cloudflare Quick
Tunnelite URL muutub pärast iga taaskäivitust, seega eelistage tootmiskeskkonna OAuthi jaoks
reserveeritud domeeniga ngrokki või Tailscale Funnelit.

## Seisundikontroll ja seire

Juhtpaneel kuvab tunneli oleku jaotises **Seaded → Tunnelid**:

- Aktiivsed taustsüsteemid ja praegune `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Praegune avalik URL ja sellest tuletatud API URL (`<publicUrl>/v1`).
- Kohalik siht-URL, kuhu tunnel liikluse edastab.
- Viimane veateade, kui see on olemas.

Programmiliseks seireks küsitlege iga taustsüsteemi `GET`-lõpp-punkte. Rohkem kui ühe
taustsüsteemi samaaegne käitamine on lubatud; OmniRoute jälgib igaüht
eraldi.

## Veaotsing

### "Cloudflared binaarfaili ei leitud"

OmniRoute proovib esimesel kasutamisel automaatselt installida. Kui installimine on blokeeritud (piiratud võrk, GitHub juurdepääs puudub), laadige `cloudflared` käsitsi alla
<https://github.com/cloudflare/cloudflared/releases> ja seada
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: nõutav autentimine"

`phase: "needs_auth"` tähendab, et autentimist ei leitud. Seadistage `NGROK_AUTHTOKEN` parameetris `.env`, konfigureerige see armatuurlaua kaudu või edastage sellest masinast või selle kohalikust võrgust `authToken` lubatavas POST kehas.

### "tailscale: lehter pole lubatud"

Kui lubamisvastus sisaldab `funnelNotEnabled: true`, on lehter teie tagavõrgu jaoks keelatud. Avage tagastatud `enableUrl` (või administraatorikonsooli funktsioonileht) ja lülitage lehter sisse.

### "Port 443 kasutab juba teine Tailscale kirje"

Käivitage `tailscale serve status`, et näha, mis kasutab porti 443. Teisaldage see kirje teise porti või lülitage see välja, seejärel lubage lehter uuesti.

### Tunneli URL muutused katkestavad OAuth

Kasutage ngrok reserveeritud domeeniga või Tailscale Funnel (mõlemad stabiilsed sõlme kohta). Cloudflare kiirtunnelid on disainilt lühiajalised ja neid ei soovitata pikaajaliste OAuth tagasihelistamiste jaoks.

### Linux/macOS jaoks Tailscale jaoks luba keelatud

`tailscaled` vajab juurt. Sisestage `sudoPassword` asjakohasele POST lõpp-punktile või käivitage deemon ise (`sudo systemctl start tailscaled`).

## Vaata ka

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — väljaminev puhverserver (1proxy, SOCKS5, HTTP)
  väljuva liikluse jaoks.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — keskkonnamuutujate täielik loend, sealhulgas
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — tunnelduse alternatiivid stabiilseks
  avalikuks majutuseks.
- Lähtekood: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.

# Tunnels Guide (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Tiesos šaltinis:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute gali atskleisti savo vietinį serverį (`http://localhost:20128`) viešajam internetui per tris tunelinius pagrindinius įrenginius. Tai naudinga:

- OAuth atgaliniai skambučiai iš debesies paslaugų teikėjų (Antigravity, Gemini, Cursor), kuriems reikia viešai pasiekiamo peradresavimo URL.
- Bendrinkite savo vietinį egzempliorių su komandos draugais nenaudodami VM.
- Mobilusis, nuotolinis arba kelių tinklų testavimas.

Visos trys užpakalinės programos yra valdomos proceso metu — OmniRoute starts/stops pagrindinis dvejetainis failas arba SDK iš prietaisų skydelio arba REST API. Nereikia jokio atvirkštinio tarpinio serverio ar sistemos sąrankos.

## Trumpa realizacijų apžvalga

| Realizacija                 | Pastovumas                                                          | Kaina                            | Sąranka                                                            |
| --------------------------- | ------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------ |
| **Cloudflare Quick Tunnel** | Laikinas (URL keičiasi po kiekvieno paleidimo iš naujo)             | Nemokama                         | Nereikalinga — automatiškai įdiegia `cloudflared`                  |
| **ngrok**                   | Pastovus, kai sukonfigūruotas mokamas planas arba fiksuotas domenas | Nemokamas planas + mokami planai | Reikia ngrok paskyros ir autentifikavimo prieigos rakto            |
| **Tailscale Funnel**        | Pastovus kiekvienam jūsų tailnet mazgui                             | Nemokama asmeniniam naudojimui   | Reikia įdiegti Tailscale, prisijungti ir sukonfigūruoti Funnel ACL |

Realizacijos yra failuose `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` ir `src/lib/tailscaleTunnel.ts`. Visos trys grąžina vienodos
struktūros `status` objektą su laukais `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl` ir `lastError`, todėl valdymo skydelis gali jas pateikti vienodai.

## 1. Cloudflare tunelis (spartusis tunelis + vardinis tunelis)

`src/lib/cloudflaredTunnel.ts` paleidžia `cloudflared` kaip antrinį procesą. Jis palaiko
du režimus, pasirenkamus pagal tai, ar pateikta vardinio tunelio konfigūracija:

- **Spartusis tunelis (numatytasis).** Vykdo `cloudflared tunnel --url
http://localhost:<apiPort>` ir iš standartinės išvesties išgauna priskirtą `*.trycloudflare.com` URL.
  URL yra laikini ir keičiasi po kiekvieno paleidimo iš naujo.
- **Vardinis tunelis (pasirenkamas).** Kai `CLOUDFLARED_CONFIG` nurodo vietoje valdomą
  cloudflared `config.yml`, OmniRoute vykdo `cloudflared tunnel --no-autoupdate
--config <path> run`, todėl gaunate **pastovų vardinį pagrindinio kompiuterio adresą**. Konfigūracijoje
  pateikiami tunelio UUID, `credentials-file` ir `ingress` maršruto parinkimo duomenys, todėl
  `--url` neperduodamas ir Zero Trust valdymo skydelio prieigos raktas nereikalingas. `run` nuskaito
  prisijungimo duomenis iš konfigūracijoje pateikto absoliutaus `credentials-file` kelio — `cert.pem`
  nereikalingas (jis naudojamas tik tunelio gyvavimo ciklui valdyti).

Pagrindinės veikimo ypatybės:

- **Automatinis diegimas.** Naudojant pirmą kartą, OmniRoute atsisiunčia naujausią `cloudflared`
  dvejetainį failą iš oficialių GitHub leidimų (valdomas diegimas saugomas kataloge
  `DATA_DIR/cloudflared/`). Prieš vykdant patikrinama atsisiųsto ištekliaus SHA256 kontrolinė suma pagal
  leidimo manifestą.
- **Proceso priežiūra.** cloudflared PID ir nustatytas URL išsaugomi faile
  `quick-tunnel-state.json`, kad valdymo skydelis galėtų atkurti būseną po puslapio įkėlimo iš naujo.

### Vardinio tunelio sąranka (pastovus pagrindinio kompiuterio adresas)

1. Sukurkite vietoje valdomą tunelį naudodami cloudflared CLI (vieną kartą):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Sukurkite `~/.cloudflared/config.yml`, nukreipiantį jūsų pagrindinio kompiuterio adresą į vietinį
   OmniRoute API prievadą (numatytasis — 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Nurodykite OmniRoute konfigūracijos failą ir (iš naujo) paleiskite tunelį:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # neprivaloma — pakeičia OmniRoute pateikiamą pagrindinio kompiuterio adresą; kitu atveju jis nuskaitomas iš
   # pirmosios konfigūracijos ingress taisyklės:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Įjunkite tunelį taip pat, kaip spartųjį tunelį (per REST / valdymo skydelį / toliau pateiktą CLI).
   Vardinis tunelis nepateikia viešojo URL, kurį būtų galima išgauti, todėl pasirengimas nustatomas
   pagal cloudflared užregistruotą ryšį su kraštiniu serveriu, o `publicUrl`/`apiUrl` pateikiami
   pagal `CLOUDFLARED_HOSTNAME` (arba pirmąjį konfigūracijos ingress pagrindinio kompiuterio adresą).

### Įjungimas / išjungimas per REST

Galinis taškas naudoja turinį `{action: "enable" | "disable"}`, o ne atskirus
`start`/`stop` kelius. Būtinas valdymo autentifikavimas (administratoriaus sesija arba administratoriaus API raktas).

```bash
# Įjungti
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Būsena
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Išjungti
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Arba valdymo skydelyje: **Settings → Tunnels → Cloudflare**.

### Neprivalomi aplinkos kintamieji

| Kintamasis                                           | Paskirtis                                                                                                                                                                                                |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Nepaisyti numatytojo dvejetainio failo kelio. Jei nustatytas ir galiojantis, „OmniRoute“ jį naudoja užuot atsisiuntusi.                                                                                  |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transporto protokolas (numatytasis `http2`; taip pat `quic`, `auto`).                                                                                                                                    |
| `CLOUDFLARED_CONFIG`                                 | Kelias į vietoje valdomą „cloudflared“ failą `config.yml`. Kai nustatytas, „OmniRoute“ paleidžia **vardinį / nuolatinį** tunelį (`tunnel --config <path> run`), o ne spartųjį tunelį.                    |
| `CLOUDFLARED_HOSTNAME`                               | Nepaisyti vardinio tunelio nurodyto viešojo pagrindinio kompiuterio vardo (pvz., `ai.example.com`). Jei nenustatyta, jis nuskaitomas iš pirmojo `ingress` pagrindinio kompiuterio vardo konfigūracijoje. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` naudoja**`@ngrok/ngrok` SDK** (procese, be CLI subproceso). Vietinis modulis pirmą kartą paleidžiamas tingiai, todėl platformos be iš anksto sukurtų dvejetainių failų nesugadins programos paleidžiant.

### Būtinos sąlygos

1. Registruokitės adresu <https://ngrok.com>.
2. Nukopijuokite savo autentifikavimo kodą iš ngrok prietaisų skydelio.
3. Pateikite jį per:
   - `.env`: `NGROK_AUTHTOKEN=<token>` arba
   - Prietaisų skydelis:** Nustatymai → Tuneliai → ngrok** , arba
   - REST body (vieno kadro): `{"action":"enable","authToken":"<token>"}`, priimamas tik iš šio įrenginio arba jo vietinio tinklo (atgalinis arba privatus LAN, niekada per atvirkštinį tarpinį serverį). Nuotolinis prietaisų skydelis įgalina tunelį su serverio `NGROK_AUTHTOKEN`.

Jei nė vienas nesukonfigūruotas, būsena grąžinama `phase: "needs_auth"`.

### Įjungti / išjungti per REST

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

Atsakymas apima priskirtą `publicUrl` (pvz., `https://abcd-1234.ngrok-free.app`). Tinkinti domenai, regionai ir politikos taisyklės turi būti sukonfigūruoti ngrok prietaisų skydelyje. Pats — OmniRoute tik persiunčia vietinį tikslinį URL į SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` sutvarko sistemą `tailscale` CLI, kad atskleistų vietinį API prievadą per** Piltuvėlis** (Tailscale viešojo interneto išėjimas, skirtas aptarnauti). Jis palaiko visą gyvavimo ciklą: įdiegti, prisijungti, paleisti demoną, įjungti, išjungti.

Diegimas iškviečia `tailscale funnel --bg <port>` (fono režimą). Viešasis URL turi `https://<machine>.<tailnet>.ts.net/` formą.

### Būtinos sąlygos

1. Įdiekite Tailscale (arba leiskite OmniRoute tai padaryti — žr. `install` galinį tašką žemiau).
2. Prisijunkite (`tailscale login` arba per OmniRoute `login` galinį tašką).
3. Įgalinkite kanalą savo tailnet Tailscale administratoriaus pulte:
   <https://login.tailscale.com/admin/settings/features>.

Linux ir macOS demonui (`tailscaled`) valdyti reikia `sudo`. POST galiniai taškai priima pasirenkamą `sudoPassword` lauką, kuris skambučio metu persiunčiamas į OmniRoute slaptažodžio talpyklą MITM (`getCachedPassword` / `setCachedPassword`). Windows naudoja numatytąjį paslaugos diegimą `C:\Program Files\Tailscale\tailscale.exe`.

### Ką įjungti ir sustabdyti pakeitimus

OmniRoute valdo vieną įrašą Tailscale: `/` 443 prievade, nurodydamas savo API prievadą.

**Įgalinti** atidaro tą įrašą. Kai 443 prievadą jau naudoja kitas Tailscale įrašas arba kai dabartinių įrašų negalima nuskaityti, jis atsako `409` su priežastimi ir nieko nekeičia.

**Sustok** uždaro tą įrašą, tada dar kartą perskaito įrašus, kad patvirtintų. Jei to negalima patvirtinti, jis atsako `500`, tunelis lieka pažymėtas kaip įjungtas, o būseną galite patikrinti naudodami `tailscale funnel status`. Atsakymas turi dar du laukus:

| Laukas   | Vertė            | Reikšmė                                                                      |
| -------- | ---------------- | ---------------------------------------------------------------------------- |
| `funnel` | `closed`         | Piltuvėlis uždarytas                                                         |
| `funnel` | `closed_port`    | Piltuvėlis uždarytas, o kanalas dabar išjungtas visame 443 prievade          |
| `funnel` | `open_elsewhere` | OmniRoute įėjimas uždarytas, bet kitas palaiko 443 prievadą atidarytą        |
| `daemon` | `stopped`        | OmniRoute pradėjo `tailscaled` ir baigėsi                                    |
| `daemon` | `not_ours`       | OmniRoute nepaleido `tailscaled`, todėl jis veikia toliau                    |
| `daemon` | `needs_password` | OmniRoute pradėjo `tailscaled`, bet reikia `sudoPassword` kad tai sustabdytų |
| `daemon` | `unverified`     | Neaišku, ar OmniRoute pradėjo `tailscaled`, ar kad jis baigėsi               |
| `daemon` | `kept_in_use`    | OmniRoute pradėjo `tailscaled`, bet per jį patiekiamas kažkas kitas          |

Windows Tailscale yra visos mašinos paslauga ir OmniRoute niekada to nesustabdo.

### REST galiniai taškai

Tailscale paviršius yra turtingesnis nei kitų užpakalinių sistemų, nes diegimas, prisijungimas, demonas ir tunelis yra atskiri klausimai.

| Galutinis taškas                      | Metodas | Tikslas                                                                       |
| ------------------------------------- | ------- | ----------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`   | Bendra tunelio būsena (`phase`, `tunnelUrl`, `apiUrl` ir kt.)                 |
| `/api/tunnels/tailscale/check`        | `GET`   | Žemesnio lygio patikra: įdiegta? prisijungęs? veikia demonas?                 |
| `/api/tunnels/tailscale/install`      | `POST`  | Įdiekite Tailscale (SSE srautu perduodami eigos įvykiai) — Linux/macOS        |
| `/api/tunnels/tailscale/start-daemon` | `POST`  | Pradėkite `tailscaled` ant Linux/macOS                                        |
| `/api/tunnels/tailscale/login`        | `POST`  | Pradėkite prisijungimo eigą; grąžina `authUrl`, kad būtų atidaryta naršyklėje |
| `/api/tunnels/tailscale/enable`       | `POST`  | Paleiskite API prievado piltuvą                                               |
| `/api/tunnels/tailscale/disable`      | `POST`  | Sustabdykite kanalą                                                           |

Visiems Tailscale galiniams taškams reikalingas valdymo autentifikavimas (žr. `routeUtils.ts :: requireTailscaleAuth`).

Įgalinimo pavyzdys:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Jei kanalas neįjungtas administratoriaus konsolėje, atsakyme yra `funnelNotEnabled: true` ir `enableUrl`, kad būtų galima atidaryti naršyklėje.

### Neprivaloma env vars

| Kintamasis      | Tikslas                                 |
| --------------- | --------------------------------------- |
| `TAILSCALE_BIN` | Nepaisyti `tailscale` dvejetainio kelio |

## Galutinių taškų santrauka

| Galutinis taškas                      | Metodas | Kūnas                               | Aut      |
| ------------------------------------- | ------- | ----------------------------------- | -------- |
| `/api/tunnels/cloudflared`            | `GET`   | —                                   | valdymas |
| `/api/tunnels/cloudflared`            | `POST`  | `{action: "enable" \| "disable"}`   | valdymas |
| `/api/tunnels/ngrok`                  | `GET`   | —                                   | valdymas |
| `/api/tunnels/ngrok`                  | `POST`  | `{action, authToken?}`              | valdymas |
| `/api/tunnels/tailscale`              | `GET`   | —                                   | valdymas |
| `/api/tunnels/tailscale/check`        | `GET`   | —                                   | valdymas |
| `/api/tunnels/tailscale/install`      | `POST`  | `{sudoPassword?}` (SSE)             | valdymas |
| `/api/tunnels/tailscale/start-daemon` | `POST`  | `{sudoPassword?}`                   | valdymas |
| `/api/tunnels/tailscale/login`        | `POST`  | `{hostname?}`                       | valdymas |
| `/api/tunnels/tailscale/enable`       | `POST`  | `{sudoPassword?, hostname?, port?}` | valdymas |
| `/api/tunnels/tailscale/disable`      | `POST`  | `{sudoPassword?}`                   | valdymas |

Nėra centrinio `/api/settings/tunnels` galutinio taško — kiekviena užpakalinė programa yra nepriklausoma.

ngrok `POST` priima `authToken` korpuse tik iš kilpos arba privataus LAN; nuotoliniu būdu skambinantysis gauna `403` ir įjungia tunelį su serverio `NGROK_AUTHTOKEN`.

## OAuth atgalinio iškvietimo aspektai

Kai OmniRoute pasiekiamas per tunelį, valdymo skydelis ir OAuth srautai turi
sudaryti atgalinio iškvietimo URL pagal **viešąjį** pagrindinio kompiuterio vardą, o ne `localhost`. Priešingu atveju
OAuth teikėjas nukreipia naudotoją atgal į URL, kurio jo serveriai negali pasiekti,
todėl apsikeitimas nepavyksta.

Redaguojant valdymo skydelyje ir išsaugant nustatymus tunelio pagrindinio kompiuterio vardo
nereikia fiksuoti `NEXT_PUBLIC_BASE_URL`. Autentifikuotas valdymo skydelis siunčia tos pačios kilmės nesaugiąsias
užklausas su sesija susietu CSRF prieigos raktu, todėl laikinuosius Cloudflare Quick Tunnel
pagrindinio kompiuterio vardus vis tiek galima naudoti įprastam naudotojo sąsajos valdymui prisijungus.

Nustatykite:

```bash
NEXT_PUBLIC_BASE_URL=https://<jūsų-tunelio-pagrindinio-kompiuterio-vardas>
```

ir prieš pradėdami OAuth iš naujo paleiskite OmniRoute. Laikinųjų Cloudflare Quick
Tunnel tunelių URL pasikeičia po kiekvieno paleidimo iš naujo, todėl produkcinėje aplinkoje naudojant OAuth
pirmenybę teikite ngrok su rezervuotu domenu arba Tailscale Funnel.

## Veikimo būklė ir stebėjimas

Valdymo skydelyje tunelio būsena rodoma skiltyje **Nustatymai → Tuneliai**:

- Aktyvi posistemė (arba posistemės) ir dabartinė `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Dabartinis viešasis URL ir iš jo sudarytas API URL (`<publicUrl>/v1`).
- Vietinio paskirties taško URL, į kurį tunelis persiunčia srautą.
- Paskutinis klaidos pranešimas, jei toks yra.

Norėdami stebėti programiškai, periodiškai siųskite užklausas į kiekvienos posistemės `GET` galinius taškus. Vienu metu galima
vykdyti daugiau nei vieną posistemę; OmniRoute kiekvieną jų stebės
atskirai.

## Trikčių šalinimas

### "cloudflared dvejetainis nerastas"

OmniRoute bando automatiškai įdiegti pirmą kartą naudojant. Jei diegimas užblokuotas (apribotas tinklas, nėra GitHub prieigos), atsisiųskite `cloudflared` rankiniu būdu iš
<https://github.com/cloudflare/cloudflared/releases> ir nustatykite
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: reikalingas autentifikavimas"

`phase: "needs_auth"` reiškia, kad nerastas joks autentifikavimas. Nustatykite `NGROK_AUTHTOKEN` `.env`, sukonfigūruokite jį naudodami prietaisų skydelį arba iš šio įrenginio ar jo vietinio tinklo perduokite `authToken` į įgalinimo POST korpusą.

### "tailscale: piltuvas neįjungtas"

Kai į įgalinimo atsaką įtraukta `funnelNotEnabled: true`, kanalo kanalas yra išjungtas. Atidarykite grąžintą `enableUrl` (arba administratoriaus konsolės funkcijos puslapį) ir įjunkite kanalą.

### „Port 443 jau naudoja kitas Tailscale įrašas“

Paleiskite `tailscale serve status` kad pamatytumėte, kas naudoja 443 prievadą. Perkelkite tą įrašą į kitą prievadą arba išjunkite, tada vėl įgalinkite kanalą.

### Tunelis URL keičia pertrauką OAuth

Naudokite ngrok su rezervuotu domenu arba Tailscale Funnel (abu stabilūs kiekvienam mazgui). Cloudflare greitieji tuneliai yra trumpalaikio dizaino ir nerekomenduojami ilgalaikiams OAuth atšaukimams.

### Linux/macOS Tailscale leidimas atmestas

`tailscaled` reikia root. Pateikite `sudoPassword` į atitinkamą POST galinį tašką arba patys paleiskite demoną (`sudo systemctl start tailscaled`).

## Taip pat žr.

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — išeinantis tarpinis serveris (1proxy, SOCKS5, HTTP), skirtas
  išeinančiam srautui.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — visas aplinkos kintamųjų sąrašas, įskaitant
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — tunelių alternatyvos stabiliam
  viešajam prieglobai.
- Šaltinis: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.

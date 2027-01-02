# Tunnels Guide (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Tushen gaskiya:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute na iya bijirar da uwar garken gida (`http://localhost:20128`) zuwa intanet na jama'a ta hanyoyin baya uku. Wannan yana da amfani ga:

- sake kiran kiran OAuth daga masu samar da gajimare (Antigravity, Gemini, Cursor) waɗanda ke buƙatar jujjuyawar da za a iya kaiwa ga jama'a URL.
- Raba misali na gida tare da abokan aiki ba tare da tura VM.
- Gwajin wayar hannu, nesa, ko giciye.

Ana sarrafa duk abubuwan baya guda uku a cikin tsari — OmniRoute starts/stops binary na asali ko SDK daga dashboard ko REST API. Babu wakili na baya ko saitin tsarin da ake buƙata.

## Taƙaitaccen bayani kan backends

| Backend                     | Dorewa                                                          | Farashi                  | Saiti                                                 |
| --------------------------- | --------------------------------------------------------------- | ------------------------ | ----------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Na wucin gadi (URL yana canzawa duk lokacin sake farawa)        | Kyauta                   | Babu — yana shigar da `cloudflared` ta atomatik       |
| **ngrok**                   | Tsayayye muddin an saita shirin biyan kuɗi ko takamaiman domain | Matakin kyauta + na biya | Yana buƙatar asusun ngrok + authtoken                 |
| **Tailscale Funnel**        | Tsayayye ga kowane node a cikin tailnet ɗinka                   | Kyauta don amfanin kai   | Yana buƙatar shigar da Tailscale + login + Funnel ACL |

Implementations ɗin suna cikin `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, da `src/lib/tailscaleTunnel.ts`. Dukkan ukun suna mayar da
object ɗin `status` mai tsari iri ɗaya, wanda ke da fields na `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl`, da `lastError`, domin dashboard ya iya nuna su iri ɗaya.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` yana gudanar da `cloudflared` a matsayin child process. Yana goyon bayan
modes guda biyu, waɗanda ake zaɓa bisa ko an samar da named-tunnel config:

- **Quick tunnel (na asali).** Yana gudanar da `cloudflared tunnel --url
http://localhost:<apiPort>` sannan ya fitar da URL ɗin `*.trycloudflare.com` da aka ware
  daga stdout. URLs ɗin na wucin gadi ne kuma suna canzawa duk lokacin sake farawa.
- **Named tunnel (na zaɓi).** Lokacin da `CLOUDFLARED_CONFIG` yake nuna locally-managed
  cloudflared `config.yml`, OmniRoute yana gudanar da `cloudflared tunnel --no-autoupdate
--config <path> run`, wanda ke ba ka **hostname mai tsayayyen suna**. Config ɗin
  yana samar da tunnel UUID, `credentials-file`, da `ingress` routing, don haka ba a
  tura `--url` kuma ba a buƙatar token na Zero Trust dashboard. `run` yana karanta
  credentials daga cikakken path na `credentials-file` da ke cikin config — ba a buƙatar `cert.pem`
  (ana amfani da shi ne kawai don sarrafa lifecycle na tunnel).

Muhimman halaye:

- **Shigarwa ta atomatik.** A amfani na farko, OmniRoute yana sauke sabon binary na `cloudflared`
  daga releases na hukuma na GitHub (managed install yana ƙarƙashin
  `DATA_DIR/cloudflared/`). Ana tabbatar da SHA256 na asset ɗin da aka sauke ta hanyar kwatanta shi da
  release manifest kafin a gudanar da shi.
- **Kula da process.** Ana adana cloudflared PID da URL ɗin da aka gano a cikin
  `quick-tunnel-state.json` domin dashboard ya iya ci gaba da nuna status bayan reloads.

### Saitin named tunnel (hostname mai tsayayye)

1. Ƙirƙiri locally-managed tunnel da cloudflared CLI (sau ɗaya kawai):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Rubuta `~/.cloudflared/config.yml` da zai tura hostname ɗinka zuwa port na API na gida
   na OmniRoute (na asali 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Nuna wa OmniRoute config ɗin sannan ka (sake) fara tunnel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # na zaɓi — yana maye gurbin hostname da OmniRoute ke bayarwa; in ba haka ba ana karanta shi daga
   # ingress rule na farko na config:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Kunna tunnel kamar yadda ake kunna quick tunnel (REST / dashboard / CLI
   da ke ƙasa). Named tunnel ba ya fitar da public URL da za a tattara, don haka ana gano
   shirye-shiryensa daga edge connection da cloudflared ya yi rajista, sannan ana bayar da
   `publicUrl`/`apiUrl` daga `CLOUDFLARED_HOSTNAME` (ko ingress hostname na farko a config).

### Kunna / kashewa ta REST

Endpoint ɗin yana amfani da body na `{action: "enable" | "disable"}`, ba paths daban na
`start`/`stop` ba. Ana buƙatar management auth (admin session ko admin API key).

```bash
# Kunna
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Matsayi
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Kashe
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Ko ta dashboard: **Settings → Tunnels → Cloudflare**.

### Env vars na zaɓi

| Sauyi                                                | Manufa                                                                                                                                                                                              |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Maye gurbin hanyar fayil ɗin binary. Idan an saita ta kuma tana aiki, OmniRoute zai yi amfani da ita maimakon sauke wani.                                                                           |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Ka'idar sufuri (tsohuwa ita ce `http2`; akwai kuma `quic`, `auto`).                                                                                                                                 |
| `CLOUDFLARED_CONFIG`                                 | Hanyar zuwa `config.yml` na cloudflared da ake sarrafawa a cikin gida. Idan an saita, OmniRoute zai gudanar da rami **mai suna/dindindin** (`tunnel --config <path> run`) maimakon rami na gaggawa. |
| `CLOUDFLARED_HOSTNAME`                               | Yana maye gurbin sunan mai masaukin jama'a da rami mai suna yake bayarwa (misali `ai.example.com`). Idan ba a saita ba, za a karanta shi daga sunan mai masaukin `ingress` na farko a cikin saitin. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` yana amfani da**`@ngrok/ngrok` SDK** (a cikin tsari, babu tsarin aiki na CLI ). Ana shigo da ƙirar ɗan ƙasa a kasala a farkon farawa don haka dandamali ba tare da binaries da aka riga aka gina ba ba sa karya ƙa'idar a taya.

### Abubuwan da ake bukata

1. Yi rajista a <https://ngrok.com>.
2. Kwafi authtoken naku daga dashboard ɗin ngrok.
3. Bayar da shi ko dai ta hanyar:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ko
   - Dashboard:** Saitunan → Tunnels → ngrok** , ko
   - Jikin REST (harbi ɗaya): `{"action":"enable","authToken":"<token>"}`, karɓa kawai daga wannan na'ura ko cibiyar sadarwar gida (loopback ko LAN masu zaman kansu, ba ta hanyar wakili na baya ba). Dashboard mai nisa yana ba da damar rami tare da `NGROK_AUTHTOKEN` na uwar garken.

Idan ba a daidaita ba, matsayi zai dawo `phase: "needs_auth"`.

### Kunna / musaki ta hanyar REST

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

Amsar ta ƙunshi `publicUrl` da aka sanya (misali `https://abcd-1234.ngrok-free.app`). Dole ne a saita yankuna na al'ada, yankuna, da ka'idojin manufofi a cikin ngrok dashboard — OmniRoute kanta kawai tana tura URL na gida zuwa SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` tana tsara tsarin `tailscale` CLI don fallasa tashar API na gida ta hanyar** Funnel** (Tailscale's jama'a-internet egress don hidima). Yana goyan bayan cikakken tsarin rayuwa: shigarwa, shiga, fara daemon, kunnawa, musaki.

Aiwatar tana kiran `tailscale funnel --bg <port>` (yanayin bangon baya). URL na jama'a yana da siffar `https://<machine>.<tailnet>.ts.net/`.

### Abubuwan da ake bukata

1. Sanya Tailscale (ko bari OmniRoute yayi — duba `install` ƙarshen ƙasa).
2. Shiga (`tailscale login` ko ta wurin ƙarshen OmniRoute's `login` ).
3. Kunna Funnel don gidan yanar gizon ku a cikin na'ura mai sarrafa Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

A kan Linux da macOS daemon (`tailscaled`) yana buƙatar `sudo` don sarrafawa. Maƙallan ƙarshen POST suna karɓar filin `sudoPassword` na zaɓi wanda aka tura zuwa OmniRoute's MITM kalmar sirri cache (`getCachedPassword` / `setCachedPassword`) na tsawon lokacin kiran. Windows yana amfani da tsoho sabis na shigarwa a `C:\Program Files\Tailscale\tailscale.exe`.

### Me Kunna kuma Dakatar da canji

OmniRoute tana sarrafa shigarwa guda ɗaya a cikin Tailscale: `/` akan tashar jiragen ruwa 443, tana nuna tashar API ta kanta.

**Kunna** yana buɗe wannan shigar. Lokacin da tashar 443 ta riga ta yi amfani da wani shigarwar Tailscale, ko lokacin da abubuwan da ke cikin yanzu ba za a iya karantawa ba, yana amsa `409` tare da dalili kuma ba ya canza kome.

**Tsaya** yana rufe wannan shigarwar, sannan ya sake karanta abubuwan da aka shigar don tabbatar da shi. Idan ba za a iya tabbatar da hakan ba, yana amsa `500`, ramin yana tsayawa alama kamar yadda aka kunna, kuma zaku iya duba jihar tare da `tailscale funnel status`. Amsar tana da ƙarin fage biyu:

| Filin    | Daraja           | Ma'ana                                                                              |
| -------- | ---------------- | ----------------------------------------------------------------------------------- |
| `funnel` | `closed`         | An rufe Funnel                                                                      |
| `funnel` | `closed_port`    | An rufe Funnel, kuma Funnel yanzu yana kashe duka tashar jiragen ruwa 443           |
| `funnel` | `open_elsewhere` | An rufe shigar OmniRoute, amma wani yana buɗe tashar jiragen ruwa 443               |
| `daemon` | `stopped`        | OmniRoute ta fara `tailscaled`, kuma ta ƙare                                        |
| `daemon` | `not_ours`       | OmniRoute ba ta fara `tailscaled` ba, don haka ta ci gaba da gudu                   |
| `daemon` | `needs_password` | OmniRoute ya fara `tailscaled`, amma yana buƙatar `sudoPassword` don dakatar da shi |
| `daemon` | `unverified`     | Ba tabbas cewa OmniRoute ta fara `tailscaled`, ko kuma ta ƙare                      |
| `daemon` | `kept_in_use`    | OmniRoute ta fara `tailscaled`, amma ana yin hidimar wani abu ta wurinsa            |

A kan Windows, Tailscale sabis ne na injin gabaɗaya kuma OmniRoute baya tsayawa.

### REST karshen

Tailscale yana da filaye mai arziƙi fiye da sauran guraben baya saboda shigarwa, shiga, daemon, da rami sune damuwa daban-daban.

| Ƙarshen Ƙarshe                        | Hanya  | Manufar                                                                          |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Haɗaɗɗen matsayin rami (`phase`, `tunnelUrl`, `apiUrl`, da sauransu)             |
| `/api/tunnels/tailscale/check`        | `GET`  | Duban ƙananan matakin: an shigar? shiga? daemon gudu?                            |
| `/api/tunnels/tailscale/install`      | `POST` | Sanya Tailscale ( abubuwan ci gaba da SSE ke gudana) — Linux/macOS               |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Fara `tailscaled` akan Linux/macOS                                               |
| `/api/tunnels/tailscale/login`        | `POST` | Fara kwararar shiga; yana mayar da `authUrl` don buɗewa a cikin mashigar bincike |
| `/api/tunnels/tailscale/enable`       | `POST` | Fara Funnel don tashar API                                                       |
| `/api/tunnels/tailscale/disable`      | `POST` | Dakatar da Funnel                                                                |

Duk wuraren ƙarshen Tailscale suna buƙatar auth gudanarwa (duba `routeUtils.ts :: requireTailscaleAuth`).

Misalin kunnawa:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Idan Funnel ba a kunna a cikin na'ura mai ba da hanya tsakanin hanyoyin sadarwa, martanin ya haɗa da `funnelNotEnabled: true` da `enableUrl` don buɗewa a cikin mai bincike.

### Env vars na zaɓi

| Mai canzawa     | Manufar                            |
| --------------- | ---------------------------------- |
| `TAILSCALE_BIN` | Mayar da hanyar binary `tailscale` |

## Ƙarshen Ƙarshe

| Ƙarshen Ƙarshe                        | Hanya  | Jiki                                | Gaskiya   |
| ------------------------------------- | ------ | ----------------------------------- | --------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | gudanarwa |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | gudanarwa |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | gudanarwa |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | gudanarwa |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | gudanarwa |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | gudanarwa |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | gudanarwa |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | gudanarwa |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | gudanarwa |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | gudanarwa |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | gudanarwa |

Babu tsakiyar `/api/settings/tunnels` ƙarshen — kowane madaidaicin baya mai zaman kansa.

ngrok `POST` yana karɓar `authToken` a cikin jiki kawai daga madauki ko LAN na sirri; mai kira mai nisa yana samun `403` kuma yana ba da damar rami tare da `NGROK_AUTHTOKEN` na uwar garken.

## Abubuwan la'akari game da callback na OAuth

Lokacin da ka fitar da OmniRoute ta hanyar tunnel, dashboard da tsarin OAuth dole
su gina URLs na callback bisa sunan host na **jama'a**, ba `localhost` ba. In ba
haka ba, mai samar da OAuth zai mayar da mai amfani zuwa URL da sabobinsa ba za
su iya isa gare shi ba, kuma haɗin tantancewar zai gaza.

Gyare-gyaren dashboard da adana saituna ba sa buƙatar ɗaure sunan host na tunnel a
cikin `NEXT_PUBLIC_BASE_URL`. Dashboard da aka tantance yana aika buƙatun
same-origin marasa aminci tare da alamar CSRF da ke daure da zaman, saboda haka
har yanzu ana iya amfani da hosts na Cloudflare Quick Tunnel na wucin gadi don
gudanar da UI na yau da kullum bayan shiga.

Saita:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

sannan ka sake kunna OmniRoute kafin fara OAuth. Ga Cloudflare Quick Tunnels na
wucin gadi, URL yana canzawa bayan kowace sake kunnawa, saboda haka a fi son ngrok
mai domain da aka tanada ko Tailscale Funnel don amfani da OAuth a samarwa.

## Lafiya da sa ido

Dashboard yana nuna halin tunnel a ƙarƙashin **Settings → Tunnels**:

- Backend(s) masu aiki da `phase` na yanzu (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- URL na jama'a na yanzu da URL na API da aka samo (`<publicUrl>/v1`).
- URL na target na cikin gida da tunnel yake tura zirga-zirga zuwa gare shi.
- Saƙon kuskure na ƙarshe, idan akwai.

Don sa ido ta hanyar shirye-shirye, yi polling na endpoints na `GET` na kowane
backend. An yarda a tafiyar da backend fiye da ɗaya a lokaci guda; OmniRoute zai
bibiyi kowannensu da kansa.

## Shirya matsala

### "Ba a sami binary Cloudflared"

OmniRoute yayi ƙoƙarin shigarwa ta atomatik akan amfani da farko. Idan an katange shigarwar (Ƙuntataccen cibiyar sadarwa, babu damar GitHub ), zazzage `cloudflared` da hannu daga
<https://github.com/cloudflare/cloudflared/releases> and set
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: authtoken bukata"

`phase: "needs_auth"` yana nufin ba a sami mahimmin tabbaci ba. Saita `NGROK_AUTHTOKEN` a cikin `.env`, saita shi ta hanyar dashboard, ko, daga wannan injin ko cibiyar sadarwar gida, wuce `authToken` a cikin jikin POST mai kunnawa.

### "tailscale: mazurari ba a kunna"

Lokacin da kunna amsa ya haɗa da `funnelNotEnabled: true`, Funnel ba a kashe don tailnet ɗin ku. Bude `enableUrl` da aka dawo (ko shafin fasalin wasan bidiyo) kuma kunna Funnel.

### "An riga an fara amfani da tashar 443 ta wani shigarwar Tailscale "

Gudun `tailscale serve status` don ganin abin da ke amfani da tashar jiragen ruwa 443. Matsar da shigarwar zuwa wata tashar jiragen ruwa ko kashe ta, sannan kunna Funnel kuma.

### Tunnel URL yana canza karya OAuth

Yi amfani da ngrok tare da keɓaɓɓen yanki ko Tailscale Funnel (dukansu barga kowace kumburi). Tunnels na sauri Cloudflare suna da ƙima ta ƙira kuma ba a ba da shawarar don sake kiran OAuth na tsawon rai ba.

### An hana izini akan Linux/macOS don Tailscale

`tailscaled` na bukatar tushe. Bayar da `sudoPassword` zuwa ƙarshen POST mai dacewa, ko gudanar da daemon da kanku (`sudo systemctl start tailscaled`).

## Duba kuma

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — wakilin haɗin waje (1proxy, SOCKS5, HTTP) don
  zirga-zirgar bayanai masu fita.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — cikakken jerin sauye-sauyen muhalli, ciki har da
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — hanyoyin madadin tunneling don tsayayyen
  ɗaukar nauyi na jama'a.
- Tushe: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.

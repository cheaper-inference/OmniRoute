# Tunnels Guide (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Pinagmulan ng katotohanan:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

Maaaring ilantad OmniRoute ang lokal na server nito (`http://localhost:20128`) sa pampublikong internet sa pamamagitan ng tatlong tunnel backend. Ito ay kapaki-pakinabang para sa:

- OAuth callback mula sa mga cloud provider (Antigravity, Gemini, Cursor) na nangangailangan ng pampublikong pag-redirect URL.
- Ibinabahagi ang iyong lokal na instance sa mga kasamahan sa koponan nang hindi nagde-deploy ng VM.
- Pagsubok sa mobile, remote, o cross-network.

Ang lahat ng tatlong backend ay pinamamahalaan sa prosesong — OmniRoute starts/stops ang pinagbabatayan na binary o SDK mula sa dashboard o REST API. Walang kinakailangang reverse-proxy o systemd setup.

## Mabilisang paghahambing ng mga backend

| Backend                     | Pagpapanatili                                                        | Gastos                             | Pag-setup                                                             |
| --------------------------- | -------------------------------------------------------------------- | ---------------------------------- | --------------------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Pansamantala (nagbabago ang URL sa bawat pag-restart)                | Libre                              | Wala — awtomatikong ini-install ang `cloudflared`                     |
| **ngrok**                   | Stable habang naka-configure ang bayad na plano o nakapirming domain | Libreng tier + bayad               | Nangangailangan ng ngrok account + authtoken                          |
| **Tailscale Funnel**        | Stable sa bawat node sa loob ng iyong tailnet                        | Libre para sa personal na paggamit | Nangangailangan ng pag-install at pag-login sa Tailscale + Funnel ACL |

Matatagpuan ang mga implementation sa `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, at `src/lib/tailscaleTunnel.ts`. Nagbabalik ang lahat ng tatlo ng
magkakaparehong anyong `status` object na may mga field na `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl`, at `lastError`, upang maipakita ng dashboard ang mga ito nang pare-pareho.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

Pinapatakbo ng `src/lib/cloudflaredTunnel.ts` ang `cloudflared` bilang child process. Sinusuportahan nito ang
dalawang mode, na pinipili batay sa kung may ibinigay na named-tunnel config:

- **Quick tunnel (default).** Pinapatakbo ang `cloudflared tunnel --url
http://localhost:<apiPort>` at kinukuha mula sa stdout ang itinalagang `*.trycloudflare.com` URL.
  Pansamantala ang mga URL at nagbabago sa bawat pag-restart.
- **Named tunnel (opsyonal).** Kapag nakaturo ang `CLOUDFLARED_CONFIG` sa isang lokal na pinamamahalaang
  `config.yml` ng cloudflared, pinapatakbo ng OmniRoute ang `cloudflared tunnel --no-autoupdate
--config <path> run`, na nagbibigay sa iyo ng **stable at pinangalanang hostname**. Ang config
  ang nagbibigay ng tunnel UUID, `credentials-file`, at `ingress` routing, kaya walang ipinapasang
  `--url` at hindi kailangan ang token ng Zero Trust dashboard. Binabasa ng `run` ang
  mga credential mula sa absolute na `credentials-file` path ng config — hindi kailangan ang `cert.pem`
  (ginagamit lamang iyon para sa pamamahala ng lifecycle ng tunnel).

Mahahalagang gawi:

- **Awtomatikong pag-install.** Sa unang paggamit, dina-download ng OmniRoute ang pinakabagong `cloudflared`
  binary mula sa opisyal na GitHub releases (matatagpuan ang pinamamahalaang installation sa ilalim ng
  `DATA_DIR/cloudflared/`). Bine-verify ang SHA256 ng na-download na asset gamit ang
  release manifest bago ito patakbuhin.
- **Pangangasiwa sa proseso.** Ang cloudflared PID at natukoy na URL ay sine-save sa
  `quick-tunnel-state.json` upang maipagpatuloy ng dashboard ang status pagkatapos ng mga reload.

### Pag-setup ng named tunnel (stable na hostname)

1. Gumawa ng lokal na pinamamahalaang tunnel gamit ang cloudflared CLI (isang beses lamang):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Gumawa ng `~/.cloudflared/config.yml` na nagru-route ng iyong hostname sa lokal na
   API port ng OmniRoute (default na 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Ituro ang OmniRoute sa config at (muling) simulan ang tunnel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # opsyonal — ino-override ang hostname na iniuulat ng OmniRoute; kung hindi, babasahin ito mula sa
   # unang ingress rule ng config:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   I-enable ang tunnel sa parehong paraan tulad ng quick tunnel (REST / dashboard / CLI
   sa ibaba). Walang inilalabas na pampublikong URL ang named tunnel na maaaring kunin, kaya natutukoy
   ang pagiging handa mula sa nakarehistrong edge connection ng cloudflared, at iniuulat ang `publicUrl`/`apiUrl`
   mula sa `CLOUDFLARED_HOSTNAME` (o sa unang ingress hostname ng config).

### I-enable / i-disable sa pamamagitan ng REST

Gumagamit ang endpoint ng body na `{action: "enable" | "disable"}`, hindi ng magkahiwalay na
`start`/`stop` path. Kinakailangan ang management auth (admin session o admin API key).

```bash
# I-enable
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# I-disable
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

O sa pamamagitan ng dashboard: **Settings → Tunnels → Cloudflare**.

### Mga opsyonal na env var

| Variable                                             | Layunin                                                                                                                                                                                                         |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | I-override ang path ng binary. Kung nakatakda at valid, ito ang ginagamit ng OmniRoute sa halip na mag-download.                                                                                                |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transport protocol (default na `http2`; maaari rin ang `quic`, `auto`).                                                                                                                                         |
| `CLOUDFLARED_CONFIG`                                 | Path patungo sa lokal na pinamamahalaang cloudflared `config.yml`. Kapag nakatakda, nagpapatakbo ang OmniRoute ng **pinangalanan/permanenteng** tunnel (`tunnel --config <path> run`) sa halip na quick tunnel. |
| `CLOUDFLARED_HOSTNAME`                               | Ino-override ang iniulat na pampublikong hostname ng pinangalanang tunnel (hal. `ai.example.com`). Kapag hindi nakatakda, binabasa ito mula sa unang `ingress` hostname ng config.                              |

## 2. ngrok

ginagamit `src/lib/ngrokTunnel.ts` ang**`@ngrok/ngrok` SDK** (in-process, walang CLI subprocess). Ang native na module ay tamad na ini-import sa unang pagsisimula kaya ang mga platform na walang prebuilt binary ay hindi masira ang app sa boot.

### Mga kinakailangan

1. Mag-sign up sa <https://ngrok.com>.
2. Kopyahin ang iyong authtoken mula sa ngrok dashboard.
3. Ibigay ito alinman sa pamamagitan ng:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, o
   - Dashboard:** Mga setting → Tunnels → ngrok** , o
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, tinatanggap lang mula sa machine na ito o sa lokal na network nito (loopback o pribadong LAN, hindi kailanman sa pamamagitan ng reverse proxy). Ang isang malayuang dashboard ay nagbibigay-daan sa tunnel na may `NGROK_AUTHTOKEN` ng server.

Kung walang naka-configure, ibabalik ang status `phase: "needs_auth"`.

### Paganahin / huwag paganahin sa pamamagitan ng REST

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

Kasama sa tugon ang itinalagang `publicUrl` (hal. `https://abcd-1234.ngrok-free.app`). Dapat na i-configure ang mga custom na domain, rehiyon, at panuntunan ng patakaran sa ngrok dashboard — OmniRoute mismo ay nagpapasa lamang ng lokal na target URL sa SDK.

## 3. Tailscale Funnel

inaayos `src/lib/tailscaleTunnel.ts` ang system `tailscale` CLI upang ilantad ang lokal API port sa pamamagitan ng** funnel** ( public-internet egress ni Tailscale para sa paghahatid). Sinusuportahan nito ang buong lifecycle: i-install, pag-login, pagsisimula ng daemon, paganahin, huwag paganahin.

Ang pagpapatupad ay humihimok ng `tailscale funnel --bg <port>` (background mode). Ang pampublikong URL ay may hugis na `https://<machine>.<tailnet>.ts.net/`.

### Mga kinakailangan

1. I-install Tailscale (o hayaan OmniRoute na gawin ito — tingnan `install` endpoint sa ibaba).
2. Mag-sign in (`tailscale login` o sa pamamagitan ng OmniRoute na `login` endpoint).
3. Paganahin ang Funnel para sa iyong tailnet sa Tailscale admin console:
   <https://login.tailscale.com/admin/settings/features>.

Sa Linux at macOS ang daemon (`tailscaled`) ay nangangailangan ng `sudo` upang makontrol. Ang POST endpoints ay tumatanggap ng opsyonal `sudoPassword` field na ipinapasa sa OmniRoute password cache ng MITM (`getCachedPassword` / `setCachedPassword`) para sa tagal ng tawag. Ginagamit ng Windows ang default na pag-install ng serbisyo sa `C:\Program Files\Tailscale\tailscale.exe`.

### Ano ang Paganahin at Ihinto ang pagbabago

OmniRoute ay namamahala ng isang entry sa Tailscale: `/` sa port 443, na tumuturo sa sarili nitong API port.

**Paganahin** nagbubukas ng entry na iyon. Kapag ang port 443 ay ginagamit na ng isa pang Tailscale entry, o kapag ang kasalukuyang mga entry ay hindi mabasa, sinasagot nito `409` na may dahilan at walang pagbabago.

**Tumigil ka** isinasara ang entry na iyon, pagkatapos ay basahin muli ang mga entry upang kumpirmahin ito. Kung hindi iyon makumpirma, sinasagot nito `500`, ang tunnel ay mananatiling minarkahan bilang pinagana, at maaari mong suriin ang estado gamit ang `tailscale funnel status`. Ang sagot ay may dalawa pang field:

| Patlang  | Halaga           | Ibig sabihin                                                                             |
| -------- | ---------------- | ---------------------------------------------------------------------------------------- |
| `funnel` | `closed`         | Ang Funnel ay sarado                                                                     |
| `funnel` | `closed_port`    | Sarado ang Funnel, at naka-off na ngayon ang Funnel para sa buong port 443               |
| `funnel` | `open_elsewhere` | Ang entry ni OmniRoute ay sarado, ngunit isa pa ang nagpapanatiling bukas ang port 443   |
| `daemon` | `stopped`        | Sinimulan OmniRoute `tailscaled`, at natapos ito                                         |
| `daemon` | `not_ours`       | Hindi sinimulan OmniRoute `tailscaled`, kaya patuloy itong tumatakbo                     |
| `daemon` | `needs_password` | Sinimulan ng OmniRoute `tailscaled`, ngunit kailangan ng `sudoPassword` upang ihinto ito |
| `daemon` | `unverified`     | Hindi tiyak na nagsimula OmniRoute `tailscaled`, o natapos na ito                        |
| `daemon` | `kept_in_use`    | Sinimulan OmniRoute `tailscaled`, ngunit may iba pang inihahatid sa pamamagitan nito     |

Sa Windows, Tailscale ay isang serbisyo ng buong makina at hindi ito titigil OmniRoute.

### REST mga endpoint

Tailscale ay may mas magandang surface kaysa sa iba pang mga backend dahil magkahiwalay na alalahanin ang pag-install, pag-login, daemon, at tunnel.

| Endpoint                              | Pamamaraan | Layunin                                                                                |
| ------------------------------------- | ---------- | -------------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`      | Pinagsama-samang katayuan ng tunnel (`phase`, `tunnelUrl`, `apiUrl`, atbp.)            |
| `/api/tunnels/tailscale/check`        | `GET`      | Lower-level check: naka-install? naka-log in? tumatakbo ang demonyo?                   |
| `/api/tunnels/tailscale/install`      | `POST`     | I-install Tailscale (SSE-streamed na progress event) — Linux/macOS                     |
| `/api/tunnels/tailscale/start-daemon` | `POST`     | Simulan `tailscaled` sa Linux/macOS                                                    |
| `/api/tunnels/tailscale/login`        | `POST`     | Simulan ang daloy ng pag-login; ibinabalik ang `authUrl` upang buksan sa isang browser |
| `/api/tunnels/tailscale/enable`       | `POST`     | Simulan ang Funnel para sa API port                                                    |
| `/api/tunnels/tailscale/disable`      | `POST`     | Itigil ang Funnel                                                                      |

Lahat ng Tailscale endpoints ay nangangailangan ng management auth (tingnan ang `routeUtils.ts :: requireTailscaleAuth`).

Halimbawang paganahin:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Kung hindi naka-enable ang Funnel sa admin console, kasama sa tugon `funnelNotEnabled: true` at isang `enableUrl` na bubuksan sa isang browser.

### Opsyonal env vars

| Variable        | Layunin                                |
| --------------- | -------------------------------------- |
| `TAILSCALE_BIN` | I-override ang `tailscale` binary path |

## Buod ng endpoint

| Endpoint                              | Pamamaraan | Katawan                             | Awth       |
| ------------------------------------- | ---------- | ----------------------------------- | ---------- |
| `/api/tunnels/cloudflared`            | `GET`      | —                                   | pamamahala |
| `/api/tunnels/cloudflared`            | `POST`     | `{action: "enable" \| "disable"}`   | pamamahala |
| `/api/tunnels/ngrok`                  | `GET`      | —                                   | pamamahala |
| `/api/tunnels/ngrok`                  | `POST`     | `{action, authToken?}`              | pamamahala |
| `/api/tunnels/tailscale`              | `GET`      | —                                   | pamamahala |
| `/api/tunnels/tailscale/check`        | `GET`      | —                                   | pamamahala |
| `/api/tunnels/tailscale/install`      | `POST`     | `{sudoPassword?}` (SSE)             | pamamahala |
| `/api/tunnels/tailscale/start-daemon` | `POST`     | `{sudoPassword?}`                   | pamamahala |
| `/api/tunnels/tailscale/login`        | `POST`     | `{hostname?}`                       | pamamahala |
| `/api/tunnels/tailscale/enable`       | `POST`     | `{sudoPassword?, hostname?, port?}` | pamamahala |
| `/api/tunnels/tailscale/disable`      | `POST`     | `{sudoPassword?}`                   | pamamahala |

Walang gitnang `/api/settings/tunnels` endpoint — bawat backend ay independyente.

Ang ngrok `POST` ay tumatanggap ng isang `authToken` sa katawan mula lamang sa loopback o sa pribadong LAN; ang isang malayuang tumatawag ay nakakakuha ng `403` at pinapagana ang tunnel na may `NGROK_AUTHTOKEN` ng server.

## Mga pagsasaalang-alang para sa OAuth callback

Kapag inilalantad mo ang OmniRoute sa pamamagitan ng tunnel, dapat buuin ng
dashboard at mga daloy ng OAuth ang mga callback URL gamit ang **pampublikong**
hostname, hindi ang `localhost`. Kung hindi, ire-redirect ng OAuth provider ang
user pabalik sa isang URL na hindi maaabot ng mga server nito, at mabibigo ang
handshake.

Hindi kinakailangan sa mga pagbabago sa dashboard at pag-save ng mga setting na
italaga nang permanente ang tunnel hostname sa `NEXT_PUBLIC_BASE_URL`. Ang
authenticated na dashboard ay nagpapadala ng mga hindi ligtas na same-origin
request gamit ang CSRF token na nakatali sa session, kaya magagamit pa rin ang
mga pansamantalang host ng Cloudflare Quick Tunnel para sa karaniwang pamamahala
sa UI pagkatapos mag-log in.

Itakda ang:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

at i-restart ang OmniRoute bago simulan ang OAuth. Para sa mga pansamantalang
Cloudflare Quick Tunnel, nagbabago ang URL pagkatapos ng bawat pag-restart, kaya
mas mainam ang ngrok na may nakareserbang domain o Tailscale Funnel para sa
paggamit ng OAuth sa production.

## Kalusugan at pagsubaybay

Ipinapakita ng dashboard ang estado ng tunnel sa ilalim ng **Settings → Tunnels**:

- Mga aktibong backend at kasalukuyang `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Ang kasalukuyang pampublikong URL at ang hinangong API URL (`<publicUrl>/v1`).
- Ang lokal na target URL kung saan nagfo-forward ang tunnel.
- Ang huling mensahe ng error, kung mayroon.

Para sa programatikong pagsubaybay, regular na i-poll ang mga `GET` endpoint ng
bawat backend. Pinapayagan ang sabay-sabay na pagpapatakbo ng higit sa isang
backend; susubaybayan ng OmniRoute ang bawat isa nang hiwalay.

## Pag-troubleshoot

### "hindi nahanap ang cloudflared binary"

Sinusubukan ng OmniRoute na mag-auto-install sa unang paggamit. Kung ang pag-install ay naharang (pinaghihigpitang network, walang GitHub access), manu-manong i-download `cloudflared` mula sa
<https://github.com/cloudflare/cloudflared/releases> at itakda
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: kailangan ng authtoken"

Ang ibig sabihin ng `phase: "needs_auth"` ay walang nakitang authtoken. Itakda ang `NGROK_AUTHTOKEN` sa `.env`, i-configure ito sa pamamagitan ng dashboard, o, mula sa machine na ito o sa lokal na network nito, ipasa `authToken` sa enable POST body.

### "tailscale: hindi pinagana ang funnel"

Kapag ang sagot sa paganahin ay may kasamang `funnelNotEnabled: true`, hindi pinagana ang Funnel para sa iyong tailnet. Buksan ang ibinalik na `enableUrl` (o ang page ng feature ng admin console) at i-on ang Funnel.

### "Ginagamit na ng isa pang Tailscale entry ang Port 443"

Patakbuhin `tailscale serve status` upang makita kung ano ang gumagamit ng port 443. Ilipat ang entry na iyon sa isa pang port o i-off ito, pagkatapos ay paganahin muli ang Funnel.

### Tunnel URL pagbabago break OAuth

Gumamit ngrok na may nakareserbang domain o Tailscale Funnel (parehong stable per-node). Cloudflare Quick Tunnel ay panandalian ayon sa disenyo at hindi inirerekomenda para sa mga pangmatagalang OAuth callback.

### Tinanggihan ang pahintulot sa Linux/macOS para sa Tailscale

kailangan `tailscaled` ang ugat. Magbigay ng `sudoPassword` sa nauugnay na POST endpoint, o patakbuhin ang daemon mismo (`sudo systemctl start tailscaled`).

## Tingnan din

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — outbound proxy (1proxy, SOCKS5, HTTP) para sa
  trapikong palabas.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — kumpletong listahan ng mga env var kabilang ang
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — mga alternatibo sa tunneling para sa matatag na
  pampublikong pagho-host.
- Pinagmulan: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.

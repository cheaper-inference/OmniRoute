# Tunnels Guide (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Orisun otitọ:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute le ṣe afihan olupin agbegbe rẹ (`http://localhost:20128`) si intanẹẹti ti gbogbo eniyan nipasẹ awọn ẹhin eefin mẹta. Eyi wulo fun:

- OAuth callbacks lati awọn olupese awọsanma (Antigravity, Gemini, Cursor) ti o nilo URL àtúnjúwe ti o le de ọdọ ni gbangba.
- Pinpin apẹẹrẹ agbegbe rẹ pẹlu awọn ẹlẹgbẹ laisi gbigbe VM kan.
- Mobile, latọna jijin, tabi agbelebu-nẹtiwọki igbeyewo.

Gbogbo awọn ẹhin ẹhin mẹta ni a ṣakoso ni ilana — OmniRoute starts/stops alakomeji abẹlẹ tabi SDK lati dasibodu tabi REST API. Ko si aṣoju-pada tabi eto eto ti a beere.

## Àkópọ̀ àwọn ẹ̀yìn-ọ̀nà

| Ẹ̀yìn-ọ̀nà                    | Ìdúróṣinṣin                                                           | Iye owó                 | Ìṣètò                                           |
| --------------------------- | --------------------------------------------------------------------- | ----------------------- | ----------------------------------------------- |
| **Cloudflare Quick Tunnel** | Fún ìgbà díẹ̀ (URL máa ń yí padà ní gbogbo ìgbà tí a bá tún un bẹ̀rẹ̀)   | Ọ̀fẹ́                     | Kò sí — ó máa ń fi `cloudflared` sílẹ̀ fúnra rẹ̀  |
| **ngrok**                   | Ó dúró ṣinṣin nígbà tí a bá ṣètò ètò ìsanwó tàbí domain tí kò yí padà | Ìpele ọ̀fẹ́ + ìsanwó      | Ó nílò àkọọ́lẹ̀ ngrok + authtoken                 |
| **Tailscale Funnel**        | Ó dúró ṣinṣin fún node kọ̀ọ̀kan láàrín tailnet rẹ                       | Ọ̀fẹ́ fún lílò ti ara ẹni | Ó nílò fífi Tailscale sílẹ̀ + ìwọlé + Funnel ACL |

Àwọn ìmúṣẹ náà wà nínú `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, àti `src/lib/tailscaleTunnel.ts`. Gbogbo mẹ́tẹ̀ẹ̀ta ń dá ohun
`status` tí ìrísí rẹ̀ jọra padà, pẹ̀lú àwọn field `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl`, àti `lastError`, kí dashboard lè ṣàfihàn wọn ní ọ̀nà kan náà.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` ń ṣiṣẹ́ `cloudflared` gẹ́gẹ́ bí child process. Ó ṣe àtìlẹ́yìn
fún mode méjì, tí a yàn nípa bóyá a pèsè ìṣètò named-tunnel:

- **Quick tunnel (àìyípadà).** Ó ń ṣiṣẹ́ `cloudflared tunnel --url
http://localhost:<apiPort>` ó sì ń yọ URL `*.trycloudflare.com` tí a yàn
  jáde láti stdout. Àwọn URL náà jẹ́ ti ìgbà díẹ̀, wọ́n sì máa ń yí padà ní gbogbo ìgbà tí a bá tún un bẹ̀rẹ̀.
- **Named tunnel (yíyàn àfikún).** Nígbà tí `CLOUDFLARED_CONFIG` bá tọ́ka sí
  `config.yml` cloudflared tí a ń ṣàkóso ní agbègbè, OmniRoute máa ń ṣiṣẹ́ `cloudflared tunnel --no-autoupdate
--config <path> run`, èyí tó ń fún ọ ní **hostname aláìyípadà tí a dárúkọ**. Ìṣètò náà
  ń pèsè UUID tunnel, `credentials-file`, àti ìtọ́sọ́nà `ingress`, nítorí náà a kì í
  fi `--url` ránṣẹ́, bẹ́ẹ̀ ni kò nílò token dashboard Zero Trust. `run` máa ń ka
  credentials láti path `credentials-file` pípé inú ìṣètò náà — kò nílò `cert.pem`
  (èyí wúlò fún ìṣàkóso lifecycle tunnel nìkan).

Àwọn ìhùwàsí pàtàkì:

- **Fífì sílẹ̀ láìfọwọ́ṣe.** Ní ìlò àkọ́kọ́, OmniRoute máa ń gba binary `cloudflared`
  tuntun jù lọ láti àwọn release GitHub osìṣẹ́ (fífì sílẹ̀ tí a ṣàkóso wà lábẹ́
  `DATA_DIR/cloudflared/`). A máa ń ṣàyẹ̀wò SHA256 asset tí a gbà sílẹ̀ pẹ̀lú
  manifest release kí a tó ṣiṣẹ́ ẹ.
- **Àbójútó process.** A máa ń fi PID cloudflared àti URL tí a ti pinnu pamọ́ sínú
  `quick-tunnel-state.json` kí dashboard lè tún ipò náà padà lẹ́yìn reload.

### Ìṣètò named tunnel (hostname aláìyípadà)

1. Ṣẹ̀dá tunnel tí a ń ṣàkóso ní agbègbè pẹ̀lú cloudflared CLI (lẹ́ẹ̀kan ṣoṣo):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Kọ `~/.cloudflared/config.yml` kan tó ń darí hostname rẹ sí port API agbègbè
   OmniRoute (àìyípadà 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Tọ́ka OmniRoute sí ìṣètò náà, kí o sì (tún) bẹ̀rẹ̀ tunnel náà:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # àṣàyàn — èyí máa kọjá hostname tí OmniRoute ń jábọ̀; bí bẹ́ẹ̀ kọ́, a ó kà á láti
   # òfin ingress àkọ́kọ́ inú ìṣètò náà:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Mú tunnel náà ṣiṣẹ́ ní ọ̀nà kan náà bí quick tunnel (REST / dashboard / CLI
   nísàlẹ̀). Named tunnel kì í ṣe ìtẹ̀jáde URL gbogbogbo láti yọ jáde, nítorí náà a máa ń mọ̀
   pé ó ti ṣetán láti inú ìsopọ̀ edge tí cloudflared forúkọsílẹ̀, a sì máa ń jábọ̀
   `publicUrl`/`apiUrl` láti `CLOUDFLARED_HOSTNAME` (tàbí hostname ingress àkọ́kọ́ inú ìṣètò náà).

### Mú ṣiṣẹ́ / pa nípasẹ̀ REST

Endpoint náà ń lo body `{action: "enable" | "disable"}`, kì í ṣe path
`start`/`stop` ọ̀tọ̀ọ̀tọ̀. Ó nílò ìfàṣẹsí ìṣàkóso (session admin tàbí key API admin).

```bash
# Mú ṣiṣẹ́
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Ipò
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Pa
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Tàbí nípasẹ̀ dashboard: **Settings → Tunnels → Cloudflare**.

### Àwọn env var àṣàyàn

| Àyípadà                                              | Ìdí lílò                                                                                                                                                                                     |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Ṣàtúnkọ ọ̀nà fáìlì aláṣẹ méjì. Tí a bá ṣètò rẹ̀ tí ó sì fẹsẹ̀ múlẹ̀, OmniRoute yóò lò ó dípò gbígbàsílẹ̀.                                                                                         |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Ìlànà ìgbéwọlé (àiyípadà àkọ́kọ́ `http2`; pẹ̀lú `quic`, `auto`).                                                                                                                                |
| `CLOUDFLARED_CONFIG`                                 | Ọ̀nà sí cloudflared `config.yml` tí a ń ṣàkóso ní agbègbè. Nígbà tí a bá ṣètò rẹ̀, OmniRoute yóò ṣiṣẹ́ oju-ọ̀nà **tí a dárúkọ/tí ó dúró pẹ́** (`tunnel --config <path> run`) dípò oju-ọ̀nà kíákíá. |
| `CLOUDFLARED_HOSTNAME`                               | Ṣàtúnkọ orúkọ agbalejo gbogbogbò tí oju-ọ̀nà tí a dárúkọ ròyìn (fún àpẹẹrẹ, `ai.example.com`). Nígbà tí a kò bá ṣètò rẹ̀, a ó kà á láti orúkọ agbalejo `ingress` àkọ́kọ́ inú àtòjọ ìṣètò náà.    |

## 2. ngrok

`src/lib/ngrokTunnel.ts` nlo awọn**`@ngrok/ngrok` SDK** (ninu ilana, ko si CLI subprocess). Module abinibi ti gbe wọle ni ọlẹ ni ibẹrẹ akọkọ nitorina awọn iru ẹrọ laisi awọn alakomeji ti a ti kọ tẹlẹ ko ba ohun elo naa jẹ ni bata.

### Awọn ibeere pataki

1. Forukọsilẹ ni <https://ngrok.com>.
2. Da authtoken rẹ lati dasibodu ngrok.
3. Pese boya nipasẹ:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, tabi
   - Dasibodu:** Eto → Tunnels → ngrok** , tabi
   - REST body (ọkan-shot): `{"action":"enable","authToken":"<token>"}`, gba nikan lati ẹrọ yi tabi nẹtiwọki agbegbe (loopback tabi ikọkọ LAN, ko nipasẹ kan yiyipada aṣoju). Dasibodu latọna jijin jẹ ki oju eefin ṣiṣẹ pẹlu `NGROK_AUTHTOKEN` olupin naa.

Ti ko ba tunto, ipo yoo pada `phase: "needs_auth"`.

### Mu ṣiṣẹ / mu ṣiṣẹ nipasẹ REST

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

Idahun naa pẹlu `publicUrl` ti a yàn (fun apẹẹrẹ `https://abcd-1234.ngrok-free.app`). Awọn ibugbe aṣa, awọn agbegbe, ati awọn ofin eto imulo gbọdọ wa ni tunto ni ngrok dashboard — OmniRoute funrararẹ nikan dari URL ibi-afẹde agbegbe si SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orchestrates eto `tailscale` CLI lati ṣe afihan ibudo API agbegbe nipasẹ** Funnel** (Tailscale's gbangba-ayelujara egress fun sìn). O ṣe atilẹyin igbesi aye kikun: fi sori ẹrọ, buwolu wọle, bẹrẹ daemon, mu ṣiṣẹ, mu ṣiṣẹ.

Imuse n pe `tailscale funnel --bg <port>` (ipo abẹlẹ). URL ti gbogbo eniyan ni apẹrẹ `https://<machine>.<tailnet>.ts.net/`.

### Awọn ibeere pataki

1. Fi Tailscale sori ẹrọ (tabi jẹ ki OmniRoute ṣe — wo aaye ipari `install` ni isalẹ).
2. Wọle (`tailscale login` tabi nipasẹ aaye ipari OmniRoute's `login` ).
3. Mu Funnel ṣiṣẹ fun tailnet rẹ ninu console abojuto Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

Lori Linux ati macOS daemon (`tailscaled`) nilo `sudo` lati ṣakoso. Awọn aaye ipari POST gba aaye `sudoPassword` yiyan eyiti o firanṣẹ si kaṣe ọrọ igbaniwọle OmniRoute's MITM (`getCachedPassword` / `setCachedPassword`) fun iye akoko ipe naa. Windows nlo iṣẹ aiyipada fifi sori ẹrọ ni `C:\Program Files\Tailscale\tailscale.exe`.

### Ohun ti Jeki ati Duro iyipada

OmniRoute ṣakoso titẹ sii kan ni Tailscale: `/` lori ibudo 443, n tọka si ibudo API tirẹ.

**Mu ṣiṣẹ** ṣi titẹsi yẹn. Nigbati ibudo 443 ti wa ni lilo nipasẹ titẹ sii Tailscale miiran, tabi nigbati awọn titẹ sii lọwọlọwọ ko le ka, o dahun `409` pẹlu idi ko yipada ohunkohun.

**Duro** tilekun titẹsi yẹn, lẹhinna ka awọn titẹ sii lẹẹkansi lati jẹrisi rẹ. Ti iyẹn ko ba le jẹrisi, o dahun `500`, oju eefin naa duro ni aami bi o ti ṣiṣẹ, ati pe o le ṣayẹwo ipo naa pẹlu `tailscale funnel status`. Idahun si ni awọn aaye meji diẹ sii:

| Aaye     | Iye              | Itumo                                                                    |
| -------- | ---------------- | ------------------------------------------------------------------------ |
| `funnel` | `closed`         | Funnel ti wa ni pipade                                                   |
| `funnel` | `closed_port`    | Funnel ti wa ni pipade, ati Funnel ti wa ni pipa fun gbogbo ibudo 443    |
| `funnel` | `open_elsewhere` | titẹsi OmniRoute ti wa ni pipade, ṣugbọn miiran jẹ ki ibudo 443 ṣii      |
| `daemon` | `stopped`        | OmniRoute ti bẹrẹ `tailscaled`, o si pari                                |
| `daemon` | `not_ours`       | OmniRoute ko bẹrẹ `tailscaled`, nitorinaa o tẹsiwaju                     |
| `daemon` | `needs_password` | OmniRoute bere `tailscaled`, sugbon nilo `sudoPassword` lati da o        |
| `daemon` | `unverified`     | Ko daju pe OmniRoute bẹrẹ `tailscaled`, tabi pe o pari                   |
| `daemon` | `kept_in_use`    | OmniRoute bere `tailscaled`, sugbon nkan miran ti wa ni yoo wa nipasẹ rẹ |

Lori Windows, Tailscale jẹ iṣẹ ti gbogbo ẹrọ ati pe OmniRoute ko da duro.

### REST opin

Tailscale ni aaye ti o ni oro sii ju awọn ẹhin ẹhin miiran nitori fifi sori ẹrọ, iwọle, daemon, ati oju eefin jẹ awọn ifiyesi lọtọ.

| Opin ipari                            | Ọna    | Idi                                                                  |
| ------------------------------------- | ------ | -------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Ipo eefin ti kojọpọ (`phase`, `tunnelUrl`, `apiUrl`, ati bẹbẹ lọ)    |
| `/api/tunnels/tailscale/check`        | `GET`  | Ayẹwo ipele-kekere: fi sori ẹrọ? buwolu wọle? daemon nṣiṣẹ?          |
| `/api/tunnels/tailscale/install`      | `POST` | Fi Tailscale sori ẹrọ (awọn iṣẹlẹ ilọsiwaju ṣiṣan SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Bẹrẹ `tailscaled` lori Linux/macOS                                   |
| `/api/tunnels/tailscale/login`        | `POST` | Bẹrẹ sisan wiwọle; da `authUrl` pada lati ṣii ni ẹrọ aṣawakiri kan   |
| `/api/tunnels/tailscale/enable`       | `POST` | Bẹrẹ Funnel fun ibudo API                                            |
| `/api/tunnels/tailscale/disable`      | `POST` | Duro Funnel naa                                                      |

Gbogbo awọn aaye ipari Tailscale nilo auth iṣakoso (wo `routeUtils.ts :: requireTailscaleAuth`).

Apẹẹrẹ ṣiṣẹ:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Ti Funnel ko ba ṣiṣẹ ni console alabojuto, idahun pẹlu `funnelNotEnabled: true` pẹlu `enableUrl` kan lati ṣii ni ẹrọ aṣawakiri kan.

### Iyan env vars

| Ayípadà         | Idi                                 |
| --------------- | ----------------------------------- |
| `TAILSCALE_BIN` | Yipada si ọna alakomeji `tailscale` |

## Ipari ipari

| Opin ipari                            | Ọna    | Ara                                 | Òótọ́    |
| ------------------------------------- | ------ | ----------------------------------- | ------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | isakoso |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | isakoso |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | isakoso |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | isakoso |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | isakoso |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | isakoso |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | isakoso |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | isakoso |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | isakoso |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | isakoso |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | isakoso |

Ko si aringbungbun `/api/settings/tunnels` opin — kọọkan backend ni ominira.

ngrok `POST` gba `authToken` kan ninu ara nikan lati loopback tabi LAN ikọkọ; olupe latọna jijin gba `403` ati ki o mu oju eefin ṣiṣẹ pẹlu `NGROK_AUTHTOKEN` olupin naa.

## Àwọn ohun tó yẹ ká gbé yẹ̀ wò fún callback OAuth

Nígbà tí o bá ṣí OmniRoute síta nípasẹ̀ tunnel, dashboard àti àwọn ìṣàn OAuth gbọ́dọ̀
kọ àwọn URL callback ní lílo hostname **gbangba**, kì í ṣe `localhost`. Bí bẹ́ẹ̀ kọ́,
olùpèsè OAuth yóò darí aṣàmúlò padà sí URL tí àwọn server rẹ̀ kò lè dé,
ìfọwọ́sowọ́pọ̀ náà yóò sì kùnà.

Àwọn àtúnṣe dashboard àti fífi àwọn ààtò pamọ́ kò nílò fífi hostname tunnel náà dúró ṣinṣin nínú
`NEXT_PUBLIC_BASE_URL`. Dashboard tí a ti fìdí ìdánimọ̀ rẹ̀ múlẹ̀ ń fi àwọn ìbéèrè same-origin tí kò ní ààbò
ránṣẹ́ pẹ̀lú token CSRF tí a so mọ́ session, nítorí náà àwọn olùgbàlejò Cloudflare Quick Tunnel
tí ń yí padà ṣì lè jẹ́ lílò fún ìṣàkóso UI déédé lẹ́yìn tí a bá wọlé.

Ṣètò:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

kí o sì tún OmniRoute bẹ̀rẹ̀ kí o tó bẹ̀rẹ̀ OAuth. Fún Cloudflare Quick
Tunnels tí ń yí padà, URL náà máa ń yí padà lẹ́yìn gbogbo ìtún-bẹ̀rẹ̀, nítorí náà yan ngrok pẹ̀lú domain
tí a ti fi pamọ́ tàbí Tailscale Funnel fún lílo OAuth ní production.

## Ìlera àti àbójútó

Dashboard náà ń ṣàfihàn ipò tunnel lábẹ́ **Settings → Tunnels**:

- Backend tó ń ṣiṣẹ́ àti `phase` lọ́wọ́lọ́wọ́ (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- URL gbangba lọ́wọ́lọ́wọ́ àti URL API tí a ṣe jáde láti inú rẹ̀ (`<publicUrl>/v1`).
- URL ibi-afẹ́ local tí tunnel náà ń darí ìbáraẹnisọ̀rọ̀ sí.
- Ìfiránṣẹ́ àṣìṣe tó ṣẹ̀ṣẹ̀ kẹ́yìn, bí ó bá wà.

Fún àbójútó pẹ̀lú ètò, máa poll àwọn endpoint `GET` fún backend kọ̀ọ̀kan. Ṣíṣe backend ju
ọ̀kan lọ ní àkókò kan náà jẹ́ ìfàyègbà; OmniRoute yóò tọpinpin ọ̀kọ̀ọ̀kan
lọ́tọ̀.

## Laasigbotitusita

### "A ko ri alakomeji awọsanma"

OmniRoute igbiyanju lati fi sori ẹrọ laifọwọyi ni lilo akọkọ. Ti fifi sori ẹrọ ba dina (nẹtiwọọki ihamọ, ko si iwọle si GitHub ), ṣe igbasilẹ `cloudflared` pẹlu ọwọ lati
<https://github.com/cloudflare/cloudflared/releases> ati ṣeto
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: authtoken nilo"

`phase: "needs_auth"` tumo si wipe ko si authtoken ti a ri. Ṣeto `NGROK_AUTHTOKEN` ni `.env`, tunto rẹ nipasẹ dasibodu, tabi, lati ẹrọ yii tabi nẹtiwọọki agbegbe, kọja `authToken` ninu ara POST ṣiṣẹ.

### "tailscale: funnel ko ṣiṣẹ"

Nigbati idahun mu ṣiṣẹ pẹlu `funnelNotEnabled: true`, Funnel jẹ alaabo fun tailnet rẹ. Ṣii `enableUrl` ti o pada (tabi oju-iwe ẹya console abojuto) ki o si yi Funnel tan.

### "Port 443 ti wa ni lilo tẹlẹ nipasẹ titẹ sii Tailscale miiran"

Ṣiṣe `tailscale serve status` lati wo ohun ti o nlo ibudo 443. Gbe iwọle naa lọ si ibudo miiran tabi pa a, lẹhinna mu Funnel ṣiṣẹ lẹẹkansi.

### Eefin URL ayipada Bireki OAuth

Lo ngrok pẹlu aaye ti o wa ni ipamọ tabi Tailscale Funnel (mejeeji iduroṣinṣin fun-ipade). Awọn Tunnel iyara Cloudflare jẹ ephemeral nipasẹ apẹrẹ ati pe ko ṣe iṣeduro fun awọn igbehin ipe OAuth gigun.

### Ti kọ igbanilaaye lori Linux/macOS fun Tailscale

`tailscaled` nilo root. Pese `sudoPassword` si aaye ipari POST ti o yẹ, tabi ṣiṣe daemon funrararẹ (`sudo systemctl start tailscaled`).

## Wo pẹ̀lú

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — aṣojú àbájáde (1proxy, SOCKS5, HTTP) fún
  ìrìn àjò dátà àbájáde.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — àkójọ kíkún ti àwọn àyípadà àyíká, pẹ̀lú
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — àwọn ọ̀nà mìíràn dípò tunneling fún
  ìgbàlejò gbogbo ènìyàn tó dúró ṣinṣin.
- Orísun: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
